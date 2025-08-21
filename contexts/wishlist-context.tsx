"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import { addToWishlist, removeFromWishlist, getWishlist } from "@/lib/api"
import type { WishlistItem } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

interface WishlistContextType {
  wishlistItems: WishlistItem[]
  loading: boolean
  addToWishlistHandler: (productId: string) => Promise<void>
  removeFromWishlistHandler: (productId: string) => Promise<void>
  isInWishlistHandler: (productId: string) => boolean
  refreshWishlist: () => Promise<void>
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(false)
  const { user, customer } = useCustomerAuth()
  const { toast } = useToast()

  const refreshWishlist = async () => {
    if (!user || !customer) {
      setWishlistItems([])
      return
    }

    setLoading(true)
    try {
      const { results } = await getWishlist(user.id)
      setWishlistItems(results)
    } catch (error) {
      console.error("[v0] Error refreshing wishlist:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshWishlist()
  }, [user, customer])

  const addToWishlistHandler = async (productId: string) => {
    if (!user) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to add items to your wishlist.",
        variant: "destructive",
      })
      return
    }

    try {
      const { success } = await addToWishlist(user.id, productId)
      if (success) {
        await refreshWishlist()
        toast({
          title: "Added to Wishlist",
          description: "Item has been added to your wishlist.",
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to add item to wishlist.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to wishlist.",
        variant: "destructive",
      })
    }
  }

  const removeFromWishlistHandler = async (productId: string) => {
    if (!user) return

    try {
      const { success } = await removeFromWishlist(user.id, productId)
      if (success) {
        await refreshWishlist()
        toast({
          title: "Removed from Wishlist",
          description: "Item has been removed from your wishlist.",
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to remove item from wishlist.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item from wishlist.",
        variant: "destructive",
      })
    }
  }

  const isInWishlistHandler = (productId: string) => {
    return wishlistItems.some((item) => item.product_id === productId)
  }

  const value = {
    wishlistItems,
    loading,
    addToWishlistHandler,
    removeFromWishlistHandler,
    isInWishlistHandler,
    refreshWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
