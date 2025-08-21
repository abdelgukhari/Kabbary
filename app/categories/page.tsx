"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getProducts } from "@/lib/api"

interface Product {
  id: number
  name: string
  brand: string
  price: string
  category_name: string
  primary_image: string | null
  is_in_stock: boolean
  slug: string
}

interface Category {
  name: string
  description: string
  count: number
  image: string
  products: Product[]
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const data = await getProducts()

      // Group products by category
      const productsByCategory =
        data.results?.reduce((acc: any, product: Product) => {
          if (!acc[product.category_name]) {
            acc[product.category_name] = []
          }
          acc[product.category_name].push(product)
          return acc
        }, {}) || {}

      // Create category objects with descriptions
      const categoryDescriptions = {
        Luxury: "Exquisite timepieces crafted with the finest materials and precision engineering",
        Sport: "High-performance watches designed for active lifestyles and athletic pursuits",
        Dive: "Water-resistant timepieces built for underwater exploration and marine adventures",
        Dress: "Elegant timepieces perfect for formal occasions and sophisticated style",
      }

      const categoriesData = Object.keys(productsByCategory).map((categoryName) => ({
        name: categoryName,
        description:
          categoryDescriptions[categoryName as keyof typeof categoryDescriptions] ||
          "Premium timepieces for discerning collectors",
        count: productsByCategory[categoryName].length,
        image: `${categoryName.toLowerCase()} watches collection`,
        products: productsByCategory[categoryName].slice(0, 4), // Show first 4 products
      }))

      setCategories(categoriesData)
    } catch (error) {
      console.error("Error fetching categories:", error)
      const fallbackCategories = [
        {
          name: "Luxury",
          description: "Exquisite timepieces crafted with the finest materials and precision engineering",
          count: 8,
          image: "luxury watches collection",
          products: [],
        },
        {
          name: "Sport",
          description: "High-performance watches designed for active lifestyles and athletic pursuits",
          count: 6,
          image: "sport watches collection",
          products: [],
        },
        {
          name: "Dive",
          description: "Water-resistant timepieces built for underwater exploration and marine adventures",
          count: 4,
          image: "dive watches collection",
          products: [],
        },
        {
          name: "Dress",
          description: "Elegant timepieces perfect for formal occasions and sophisticated style",
          count: 5,
          image: "dress watches collection",
          products: [],
        },
      ]
      setCategories(fallbackCategories)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Watch Categories</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Discover our curated collection of timepieces, organized by style and purpose to help you find the perfect
            watch
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading categories...</p>
            </div>
          ) : (
            <div className="space-y-16">
              {categories.map((category, index) => (
                <div
                  key={category.name}
                  className={`${index % 2 === 1 ? "bg-muted/20 -mx-4 px-4 py-12 rounded-lg" : ""}`}
                >
                  <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-3xl font-bold text-foreground">{category.name}</h2>
                        <Badge variant="secondary" className="text-sm">
                          {category.count} watches
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-lg mb-6">{category.description}</p>
                      <Button className="bg-primary hover:bg-primary/90">View All {category.name} Watches</Button>
                    </div>
                    <div className="w-full lg:w-96 h-64 relative rounded-lg overflow-hidden">
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url('/placeholder-knfgg.png')`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Featured Products from Category */}
                  {category.products.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-6">Featured {category.name} Watches</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {category.products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
