"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import {
  getPersistentCart,
  addToPersistentCart,
  updatePersistentCartQuantity,
  removeFromPersistentCart,
  clearPersistentCart,
  syncCartToDatabase,
} from "@/lib/api"
import type { Product } from "@/lib/api"

export interface CartItem {
  id: string
  name: string
  price: number
  images: string[]
  quantity: number
  stock: number
}

interface CartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  loading: boolean
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] }
  | { type: "SET_LOADING"; payload: boolean }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity } = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      console.log("[v0] Adding item to cart:", { product: product.name, quantity, existingItem: !!existingItem })

      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
        const newState = calculateTotals({ ...state, items: updatedItems })
        console.log("[v0] Updated existing item, new cart state:", {
          totalItems: newState.totalItems,
          itemCount: newState.items.length,
        })
        return newState
      } else {
        const newItem: CartItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          images: product.images,
          quantity,
          stock: product.stock,
        }
        const newState = calculateTotals({ ...state, items: [...state.items, newItem] })
        console.log("[v0] Added new item, new cart state:", {
          totalItems: newState.totalItems,
          itemCount: newState.items.length,
        })
        return newState
      }
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter((item) => item.id !== action.payload)
      return calculateTotals({ ...state, items: updatedItems })
    }

    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        const updatedItems = state.items.filter((item) => item.id !== action.payload.id)
        return calculateTotals({ ...state, items: updatedItems })
      }

      const updatedItems = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
      )
      return calculateTotals({ ...state, items: updatedItems })
    }

    case "CLEAR_CART":
      return { ...state, items: [], totalItems: 0, totalPrice: 0 }

    case "LOAD_CART":
      console.log("[v0] Loading cart with items:", action.payload.length)
      return calculateTotals({ ...state, items: action.payload })

    case "SET_LOADING":
      return { ...state, loading: action.payload }

    default:
      return state
  }
}

const calculateTotals = (state: CartState): CartState => {
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return { ...state, totalItems, totalPrice }
}

interface CartContextType extends CartState {
  addToCart: (product: Product, quantity?: number) => Promise<void>
  removeFromCart: (id: string) => Promise<void>
  updateQuantity: (id: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    totalItems: 0,
    totalPrice: 0,
    loading: false,
  })

  const { user, customer } = useCustomerAuth()

  useEffect(() => {
    const loadCart = async () => {
      console.log("[v0] Loading cart for user:", { hasUser: !!user, hasCustomer: !!customer })
      dispatch({ type: "SET_LOADING", payload: true })

      if (user && customer) {
        // Load from database for authenticated users
        try {
          const { results } = await getPersistentCart(user.id)
          console.log("[v0] Loaded persistent cart results:", results.length)
          const cartItems: CartItem[] = results
            .filter((item) => item.product)
            .map((item) => ({
              id: item.product!.id,
              name: item.product!.name,
              price: item.product!.price,
              images: item.product!.images,
              quantity: item.quantity,
              stock: item.product!.stock,
            }))

          console.log("[v0] Processed cart items:", cartItems.length)
          dispatch({ type: "LOAD_CART", payload: cartItems })
        } catch (error) {
          console.error("[v0] Error loading persistent cart:", error)
        }
      } else {
        // Load from localStorage for non-authenticated users
        const savedCart = localStorage.getItem("kabbary-cart")
        console.log("[v0] Loading from localStorage:", { hasSavedCart: !!savedCart })
        if (savedCart) {
          try {
            const cartItems = JSON.parse(savedCart)
            console.log("[v0] Parsed localStorage cart items:", cartItems.length)
            dispatch({ type: "LOAD_CART", payload: cartItems })
          } catch (error) {
            console.error("[v0] Error loading cart from localStorage:", error)
          }
        }
      }

      dispatch({ type: "SET_LOADING", payload: false })
    }

    loadCart()
  }, [user, customer])

  useEffect(() => {
    const syncCartOnLogin = async () => {
      if (user && customer && state.items.length > 0) {
        // Check if this is a fresh login by comparing localStorage
        const savedCart = localStorage.getItem("kabbary-cart")
        if (savedCart) {
          try {
            const localCartItems = JSON.parse(savedCart)
            if (localCartItems.length > 0) {
              await syncCartToDatabase(user.id, localCartItems)
              // Clear localStorage after syncing
              localStorage.removeItem("kabbary-cart")
              // Reload cart from database
              const { results } = await getPersistentCart(user.id)
              const cartItems: CartItem[] = results
                .filter((item) => item.product)
                .map((item) => ({
                  id: item.product!.id,
                  name: item.product!.name,
                  price: item.product!.price,
                  images: item.product!.images,
                  quantity: item.quantity,
                  stock: item.product!.stock,
                }))

              dispatch({ type: "LOAD_CART", payload: cartItems })
            }
          } catch (error) {
            console.error("[v0] Error syncing cart on login:", error)
          }
        }
      }
    }

    syncCartOnLogin()
  }, [user, customer])

  useEffect(() => {
    if (!user) {
      localStorage.setItem("kabbary-cart", JSON.stringify(state.items))
    }
  }, [state.items, user])

  const addToCart = async (product: Product, quantity = 1) => {
    console.log("[v0] addToCart called:", { productName: product.name, quantity, hasUser: !!user })

    if (user) {
      // Add to database for authenticated users
      try {
        await addToPersistentCart(user.id, product.id, quantity)
        dispatch({ type: "ADD_ITEM", payload: { product, quantity } })
        console.log("[v0] Added to persistent cart successfully")
      } catch (error) {
        console.error("[v0] Error adding to persistent cart:", error)
      }
    } else {
      // Add to local state for non-authenticated users
      console.log("[v0] Adding to local cart (no user)")
      dispatch({ type: "ADD_ITEM", payload: { product, quantity } })
    }
  }

  const removeFromCart = async (id: string) => {
    if (user) {
      // Remove from database for authenticated users
      try {
        await removeFromPersistentCart(user.id, id)
        dispatch({ type: "REMOVE_ITEM", payload: id })
      } catch (error) {
        console.error("[v0] Error removing from persistent cart:", error)
      }
    } else {
      // Remove from local state for non-authenticated users
      dispatch({ type: "REMOVE_ITEM", payload: id })
    }
  }

  const updateQuantity = async (id: string, quantity: number) => {
    if (user) {
      // Update in database for authenticated users
      try {
        await updatePersistentCartQuantity(user.id, id, quantity)
        dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
      } catch (error) {
        console.error("[v0] Error updating persistent cart:", error)
      }
    } else {
      // Update local state for non-authenticated users
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
    }
  }

  const clearCart = async () => {
    if (user) {
      // Clear database for authenticated users
      try {
        await clearPersistentCart(user.id)
        dispatch({ type: "CLEAR_CART" })
      } catch (error) {
        console.error("[v0] Error clearing persistent cart:", error)
      }
    } else {
      // Clear local state for non-authenticated users
      dispatch({ type: "CLEAR_CART" })
    }
  }

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
