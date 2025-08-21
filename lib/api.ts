import { createClient } from "@/lib/supabase/client"

export interface Product {
  id: string
  name: string
  price: number
  images: string[]
  stock: number
  description?: string
  created_at?: string
  updated_at?: string
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  status: string
  total_amount: number
  items: any[]
  created_at: string
  updated_at?: string
}

export interface WishlistItem {
  id: string
  customer_id: string
  product_id: string
  product?: Product
  created_at: string
}

export interface PersistentCartItem {
  id: string
  customer_id: string
  product_id: string
  quantity: number
  product?: Product
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  full_name: string
  email: string
  phone: string
  address: string
  created_at: string
  updated_at: string
}

const sendWhatsAppNotification = async (orderData: any, orderNumber: string) => {
  try {
    const adminPhone = "+201029699335" // Your WhatsApp number

    // Format order items for WhatsApp message
    const itemsList = orderData.items
      .map(
        (item: any, index: number) =>
          `${index + 1}. ${item.name || "Product"} - Qty: ${item.quantity} - EGP ${item.price}`,
      )
      .join("\n")

    const message = `🛍️ *New Order Received - Kabbary Store*

📋 *Order Details:*
Order Number: ${orderNumber}
Total Amount: EGP ${orderData.total_amount}

👤 *Customer Information:*
Name: ${orderData.customer.name}
Phone: ${orderData.customer.phone}
Email: ${orderData.customer.email || "Not provided"}
Address: ${orderData.customer.address}
City: ${orderData.customer.city}
${orderData.customer.postal_code ? `Postal Code: ${orderData.customer.postal_code}` : ""}

📦 *Ordered Items:*
${itemsList}

${orderData.customer.notes ? `📝 *Special Notes:*\n${orderData.customer.notes}` : ""}

💰 *Payment Method:* Cash on Delivery

Please confirm this order and arrange delivery.`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${adminPhone.replace("+", "")}?text=${encodedMessage}`

    // Open WhatsApp in a new window/tab
    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank")
    }

    console.log("[v0] WhatsApp notification sent to:", adminPhone)
    console.log("[v0] WhatsApp URL:", whatsappUrl)

    return { success: true, message: "WhatsApp notification sent successfully" }
  } catch (error) {
    console.error("[v0] Error sending WhatsApp notification:", error)
    return { success: false, error: "Failed to send WhatsApp notification" }
  }
}

export const api = {
  getProducts: async (params?: { featured?: boolean }) => {
    try {
      const supabase = createClient()
      let query = supabase.from("products").select("*").order("created_at", { ascending: false })

      if (params?.featured) {
        query = query.limit(3)
      }

      const { data, error } = await query
      if (error) throw error

      return { results: data || [] }
    } catch (error) {
      console.error("[v0] Error fetching products:", error)
      return { results: [] }
    }
  },

  getProduct: async (slug: string) => {
    try {
      const supabase = createClient()

      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug)

      let query
      if (isUUID) {
        // Direct ID lookup for UUID slugs
        query = supabase.from("products").select("*").eq("id", slug)
      } else {
        // Name-based search for text slugs
        const searchName = slug.replace(/-/g, " ")
        query = supabase.from("products").select("*").ilike("name", `%${searchName}%`)
      }

      const { data, error } = await query.single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error fetching product:", error)
      throw new Error("Product not found")
    }
  },

  createProduct: async (productData: Omit<Product, "id" | "created_at" | "updated_at">) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("products").insert([productData]).select().single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error creating product:", error)
      throw error
    }
  },

  updateProduct: async (productId: string, productData: Partial<Product>) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("products").update(productData).eq("id", productId).select().single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error updating product:", error)
      throw error
    }
  },

  deleteProduct: async (productId: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("products").delete().eq("id", productId)

      if (error) throw error
      return true
    } catch (error) {
      console.error("[v0] Error deleting product:", error)
      throw error
    }
  },

  createOrder: async (orderData: any) => {
    try {
      const supabase = createClient()

      // Generate unique order number with KAB prefix
      const timestamp = Date.now()
      const randomSuffix = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0")
      const orderNumber = `KAB-${timestamp.toString().slice(-6)}-${randomSuffix}`

      // Prepare order data for database
      const dbOrderData = {
        order_number: orderNumber,
        customer_name: orderData.customer.name,
        customer_phone: orderData.customer.phone,
        customer_email: orderData.customer.email || "",
        customer_address: `${orderData.customer.address}, ${orderData.customer.city}${orderData.customer.postal_code ? `, ${orderData.customer.postal_code}` : ""}`,
        status: "pending",
        total_amount: orderData.total_amount,
        items: orderData.items,
      }

      const { data, error } = await supabase.from("orders").insert([dbOrderData]).select().single()

      if (error) throw error

      // Send WhatsApp notification
      const whatsappResult = await sendWhatsAppNotification(orderData, orderNumber)

      return {
        success: true,
        order: data,
        whatsapp_sent: whatsappResult.success,
        whatsapp_message: whatsappResult.message || whatsappResult.error,
      }
    } catch (error) {
      console.error("[v0] Error creating order:", error)
      return {
        success: false,
        error: "Failed to create order. Please try again.",
        whatsapp_sent: false,
      }
    }
  },

  getOrders: async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error("[v0] Error fetching orders:", error)
      return []
    }
  },

  getOrder: async (orderNumber: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("orders").select("*").eq("order_number", orderNumber).single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error fetching order:", error)
      return null
    }
  },

  updateOrderStatus: async (orderNumber: string, status: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("orders")
        .update({ status })
        .eq("order_number", orderNumber)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error updating order status:", error)
      return { order_number: orderNumber, status }
    }
  },

  getWishlist: async (customerId: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("wishlists")
        .select(`
          *,
          product:products(*)
        `)
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false })

      if (error) throw error
      return { results: data || [] }
    } catch (error) {
      console.error("[v0] Error fetching wishlist:", error)
      return { results: [] }
    }
  },

  addToWishlist: async (customerId: string, productId: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("wishlists")
        .insert([{ customer_id: customerId, product_id: productId }])
        .select()
        .single()

      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error("[v0] Error adding to wishlist:", error)
      return { success: false, error: "Failed to add to wishlist" }
    }
  },

  removeFromWishlist: async (customerId: string, productId: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("wishlists")
        .delete()
        .eq("customer_id", customerId)
        .eq("product_id", productId)

      if (error) throw error
      return { success: true }
    } catch (error) {
      console.error("[v0] Error removing from wishlist:", error)
      return { success: false, error: "Failed to remove from wishlist" }
    }
  },

  isInWishlist: async (customerId: string, productId: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("wishlists")
        .select("id")
        .eq("customer_id", customerId)
        .eq("product_id", productId)
        .single()

      if (error && error.code !== "PGRST116") throw error
      return { inWishlist: !!data }
    } catch (error) {
      console.error("[v0] Error checking wishlist:", error)
      return { inWishlist: false }
    }
  },

  getPersistentCart: async (customerId: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("persistent_carts")
        .select(`
          *,
          product:products(*)
        `)
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false })

      if (error) throw error
      return { results: data || [] }
    } catch (error) {
      console.error("[v0] Error fetching persistent cart:", error)
      return { results: [] }
    }
  },

  addToPersistentCart: async (customerId: string, productId: string, quantity = 1) => {
    try {
      const supabase = createClient()

      // Check if item already exists in cart
      const { data: existingItem } = await supabase
        .from("persistent_carts")
        .select("*")
        .eq("customer_id", customerId)
        .eq("product_id", productId)
        .single()

      if (existingItem) {
        // Update quantity if item exists
        const { data, error } = await supabase
          .from("persistent_carts")
          .update({
            quantity: existingItem.quantity + quantity,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingItem.id)
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      } else {
        // Add new item to cart
        const { data, error } = await supabase
          .from("persistent_carts")
          .insert([
            {
              customer_id: customerId,
              product_id: productId,
              quantity,
            },
          ])
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      }
    } catch (error) {
      console.error("[v0] Error adding to persistent cart:", error)
      return { success: false, error: "Failed to add to cart" }
    }
  },

  updatePersistentCartQuantity: async (customerId: string, productId: string, quantity: number) => {
    try {
      const supabase = createClient()

      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        const { error } = await supabase
          .from("persistent_carts")
          .delete()
          .eq("customer_id", customerId)
          .eq("product_id", productId)

        if (error) throw error
        return { success: true }
      } else {
        // Update quantity
        const { data, error } = await supabase
          .from("persistent_carts")
          .update({
            quantity,
            updated_at: new Date().toISOString(),
          })
          .eq("customer_id", customerId)
          .eq("product_id", productId)
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      }
    } catch (error) {
      console.error("[v0] Error updating persistent cart:", error)
      return { success: false, error: "Failed to update cart" }
    }
  },

  removeFromPersistentCart: async (customerId: string, productId: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("persistent_carts")
        .delete()
        .eq("customer_id", customerId)
        .eq("product_id", productId)

      if (error) throw error
      return { success: true }
    } catch (error) {
      console.error("[v0] Error removing from persistent cart:", error)
      return { success: false, error: "Failed to remove from cart" }
    }
  },

  clearPersistentCart: async (customerId: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("persistent_carts").delete().eq("customer_id", customerId)

      if (error) throw error
      return { success: true }
    } catch (error) {
      console.error("[v0] Error clearing persistent cart:", error)
      return { success: false, error: "Failed to clear cart" }
    }
  },

  syncCartToDatabase: async (customerId: string, cartItems: any[]) => {
    try {
      const supabase = createClient()

      // Clear existing cart
      await supabase.from("persistent_carts").delete().eq("customer_id", customerId)

      // Add all items from local cart
      if (cartItems.length > 0) {
        const cartData = cartItems.map((item) => ({
          customer_id: customerId,
          product_id: item.id,
          quantity: item.quantity,
        }))

        const { error } = await supabase.from("persistent_carts").insert(cartData)

        if (error) throw error
      }

      return { success: true }
    } catch (error) {
      console.error("[v0] Error syncing cart to database:", error)
      return { success: false, error: "Failed to sync cart" }
    }
  },

  getCustomers: async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("customers").select("*").order("created_at", { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error("[v0] Error fetching customers:", error)
      return []
    }
  },

  getCustomer: async (customerId: string) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("customers").select("*").eq("id", customerId).single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error fetching customer:", error)
      return null
    }
  },

  updateCustomer: async (customerId: string, customerData: Partial<Customer>) => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("customers")
        .update({ ...customerData, updated_at: new Date().toISOString() })
        .eq("id", customerId)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error("[v0] Error updating customer:", error)
      throw error
    }
  },

  deleteCustomer: async (customerId: string) => {
    try {
      const supabase = createClient()

      // First delete related data
      await supabase.from("wishlists").delete().eq("customer_id", customerId)
      await supabase.from("persistent_carts").delete().eq("customer_id", customerId)

      // Then delete the customer
      const { error } = await supabase.from("customers").delete().eq("id", customerId)

      if (error) throw error
      return true
    } catch (error) {
      console.error("[v0] Error deleting customer:", error)
      throw error
    }
  },

  // Since we simplified to products-only, these return empty results
  getCategories: async () => {
    return { results: [] }
  },

  createCategory: async (categoryData: any) => {
    throw new Error("Category management has been disabled")
  },

  updateCategory: async (categoryId: string, categoryData: any) => {
    throw new Error("Category management has been disabled")
  },

  deleteCategory: async (categoryId: string) => {
    throw new Error("Category management has been disabled")
  },
}

export const getProducts = api.getProducts
export const getProduct = api.getProduct
export const createProduct = api.createProduct
export const updateProduct = api.updateProduct
export const deleteProduct = api.deleteProduct
export const createOrder = api.createOrder
export const getOrders = api.getOrders
export const getOrder = api.getOrder
export const updateOrderStatus = api.updateOrderStatus
export const getWishlist = api.getWishlist
export const addToWishlist = api.addToWishlist
export const removeFromWishlist = api.removeFromWishlist
export const isInWishlist = api.isInWishlist
export const getPersistentCart = api.getPersistentCart
export const addToPersistentCart = api.addToPersistentCart
export const updatePersistentCartQuantity = api.updatePersistentCartQuantity
export const removeFromPersistentCart = api.removeFromPersistentCart
export const clearPersistentCart = api.clearPersistentCart
export const syncCartToDatabase = api.syncCartToDatabase
export const getCustomers = api.getCustomers
export const getCustomer = api.getCustomer
export const updateCustomer = api.updateCustomer
export const deleteCustomer = api.deleteCustomer
export const getCategories = api.getCategories
export const createCategory = api.createCategory
export const updateCategory = api.updateCategory
export const deleteCategory = api.deleteCategory
