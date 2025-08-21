"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getProducts } from "@/lib/api"

interface Product {
  id: number
  name: string
  price: string
  primary_image: string | null
  is_in_stock: boolean
  slug: string
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const productsData = await getProducts()
      const products = Array.isArray(productsData) ? productsData : productsData.results || []

      setAllProducts(products)
      setFeaturedProducts(products.slice(0, 4))
    } catch (error) {
      console.error("Error fetching products:", error)
      setFeaturedProducts([])
      setAllProducts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Featured Products Section */}
      <section id="featured" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Featured Collection</h2>
              <p className="text-muted-foreground">
                Handpicked timepieces that represent the pinnacle of watchmaking excellence
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="hidden md:block bg-transparent">
                View All Products
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading featured products...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No products available yet.</p>
              <p className="text-sm text-muted-foreground">Check back soon for our latest collection!</p>
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link href="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* All Products Section */}
      {allProducts.length > 4 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Collection</h2>
              <p className="text-muted-foreground">Explore our complete range of luxury timepieces</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allProducts.slice(4, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/products">
                <Button variant="outline">View All Products</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Trust Indicators */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Authentic Guarantee</h3>
              <p className="text-muted-foreground">
                Every watch comes with a certificate of authenticity from our trusted suppliers
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Free Delivery</h3>
              <p className="text-muted-foreground">
                Complimentary insured shipping on all orders with cash on delivery option
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">24/7 Support</h3>
              <p className="text-muted-foreground">
                WhatsApp and email consultation available around the clock for your convenience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D9%82%20%283%29.png-jQw8n8AiaNAd0wg7x7u3zOhFo0S3JA.jpeg"
                  alt="Kabbary Logo"
                  className="w-8 h-8 object-contain"
                />
                <span className="font-bold text-xl">Kabbary</span>
              </div>
              <p className="text-background/80 text-sm md:text-base">
                Your trusted destination for luxury timepieces and exceptional service.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <Link
                  href="/about"
                  className="block text-background/80 hover:text-background cursor-pointer text-sm md:text-base transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="block text-background/80 hover:text-background cursor-pointer text-sm md:text-base transition-colors"
                >
                  Contact
                </Link>
                <Link
                  href="/shipping"
                  className="block text-background/80 hover:text-background cursor-pointer text-sm md:text-base transition-colors"
                >
                  Shipping
                </Link>
                <Link
                  href="/returns"
                  className="block text-background/80 hover:text-background cursor-pointer text-sm md:text-base transition-colors"
                >
                  Returns
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Contact Info</h4>
              <div className="space-y-2">
                <p className="text-background/80 text-sm md:text-base">+201029699335</p>
                <p className="text-background/80 text-sm md:text-base">info@kabbary.com</p>
                <p className="text-background/80 text-sm md:text-base">Online Store Only</p>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
            <p className="text-background/60 text-sm">© 2024 Kabbary. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
