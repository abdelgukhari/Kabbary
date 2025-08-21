"use client"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useWishlist } from "@/contexts/wishlist-context"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import { useCart } from "@/contexts/cart-context"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"

export default function WishlistPage() {
  const { wishlistItems, loading, removeFromWishlistHandler } = useWishlist()
  const { user } = useCustomerAuth()
  const { addToCart } = useCart()

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Sign In to View Your Wishlist</h1>
          <p className="text-muted-foreground mb-6">Create an account to save your favorite products</p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link href="/auth/customer/login">Sign In</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/customer/signup">Create Account</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading your wishlist...</p>
        </div>
      </div>
    )
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-6">Start adding products you love to your wishlist</p>
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
        <p className="text-muted-foreground">
          {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""} saved
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlistItems.map((item) => {
          const product = item.product
          if (!product) return null

          return (
            <Card key={item.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="relative aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={product.images?.[0] || "/placeholder.svg?height=300&width=300"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                    onClick={() => removeFromWishlistHandler(product.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <Link href={`/product/${product.id}`} className="block">
                    <h3 className="font-semibold hover:text-primary transition-colors">{product.name}</h3>
                  </Link>

                  <p className="text-2xl font-bold">${product.price}</p>

                  {product.stock > 0 ? (
                    <p className="text-sm text-green-600">In Stock ({product.stock} available)</p>
                  ) : (
                    <p className="text-sm text-destructive">Out of Stock</p>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1" onClick={() => addToCart(product, 1)} disabled={product.stock === 0}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href={`/product/${product.id}`}>View</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
