"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, Heart, Share2, ShoppingCart, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { getProduct } from "@/lib/api"
import type { Product } from "@/lib/api"
import { formatPriceSimple } from "@/lib/currency"

export default function ProductPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { addToWishlistHandler, removeFromWishlistHandler, isInWishlistHandler } = useWishlist()
  const { user } = useCustomerAuth()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const foundProduct = await getProduct(params.slug)
        setProduct(foundProduct)
      } catch (error) {
        console.error("[v0] Error fetching product:", error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.slug])

  const handleWishlistToggle = async () => {
    if (!product) return

    if (!user) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to add items to your wishlist.",
        variant: "destructive",
      })
      return
    }

    const isCurrentlyInWishlist = isInWishlistHandler(product.id)

    if (isCurrentlyInWishlist) {
      await removeFromWishlistHandler(product.id)
    } else {
      await addToWishlistHandler(product.id)
    }
  }

  const handleShare = async () => {
    if (!product) return

    try {
      await navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Link copied",
        description: "Product link has been copied to your clipboard!",
      })
    } catch (error) {
      console.error("Error copying to clipboard:", error)
      try {
        const textArea = document.createElement("textarea")
        textArea.value = window.location.href
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        toast({
          title: "Link copied",
          description: "Product link has been copied to your clipboard!",
        })
      } catch (fallbackError) {
        toast({
          title: "Share failed",
          description: "Unable to copy link. Please copy the URL manually from your browser.",
          variant: "destructive",
        })
      }
    }
  }

  const handleAddToCart = async () => {
    if (!product) return

    await addToCart(product, quantity)

    toast({
      title: "Added to cart!",
      description: `${quantity} ${product.name} added to your cart.`,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Product Not Found</h1>
            <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const isInWishlist = user ? isInWishlistHandler(product.id) : false

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square relative overflow-hidden rounded-lg border border-border">
              <Image
                src={product.images[selectedImage] || "/placeholder.svg?height=500&width=500&query=luxury watch"}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square relative overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4 md:space-y-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-4">{formatPriceSimple(product.price)}</p>
              {product.description && (
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{product.description}</p>
              )}
            </div>

            <Separator />

            {/* Stock Information */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Availability</h3>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Stock</p>
                <p className="font-medium text-foreground">
                  {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
                </p>
              </div>
            </div>

            <Separator />

            {/* Purchase Options */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <label className="text-sm font-medium text-foreground">Quantity:</label>
                <div className="flex items-center border border-border rounded-md w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-sm md:text-base"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-border text-sm md:text-base">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-sm md:text-base"
                    disabled={product.stock <= 0}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:gap-3">
                <Button
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </Button>
                <div className="flex space-x-3 sm:space-x-0 sm:flex-col lg:flex-row lg:space-x-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className={`flex-1 bg-transparent ${isInWishlist ? "text-red-500 border-red-500" : ""}`}
                    onClick={handleWishlistToggle}
                  >
                    <Heart className={`w-5 h-5 mr-2 ${isInWishlist ? "fill-red-500" : ""}`} />
                    <span className="hidden sm:inline">{isInWishlist ? "In Wishlist" : "Wishlist"}</span>
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1 bg-transparent" onClick={handleShare}>
                    <Share2 className="w-5 h-5 mr-2" />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                </div>
              </div>

              <Card className="bg-muted/50 border-border">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">Cash on Delivery Available</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm mt-2">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">Free Insured Shipping</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
