"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getProduct, updateProduct, deleteProduct, createProduct } from "@/lib/api"

interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock: number
  images: string[]
  created_at?: string
  updated_at?: string
}

export default function EditProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const isNew = params.id === "new"

  useEffect(() => {
    fetchProduct()
  }, [])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      if (isNew) {
        setProduct({
          id: "",
          name: "",
          description: "",
          price: 0,
          stock: 0,
          images: [""],
        })
      } else {
        const data = await getProduct(params.id)
        if (data) {
          setProduct(data)
        } else {
          console.error("Product not found")
        }
      }
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!product) return

    try {
      setSaving(true)
      console.log("[v0] Saving product:", product)

      if (isNew) {
        await createProduct(product)
        alert("Product created successfully!")
      } else {
        await updateProduct(product.id, product)
        alert("Product updated successfully!")
      }
      router.push("/admin/products")
    } catch (error) {
      console.error("Error saving product:", error)
      alert("Error saving product. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!product) return

    if (confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        await deleteProduct(product.id)
        alert("Product deleted successfully!")
        router.push("/admin/products")
      } catch (error) {
        console.error("Error deleting product:", error)
        alert("Error deleting product. Please try again.")
      }
    }
  }

  const handleImageChange = (index: number, value: string) => {
    if (!product) return
    const newImages = [...product.images]
    newImages[index] = value
    setProduct({ ...product, images: newImages })
  }

  const addImage = () => {
    if (!product) return
    setProduct({ ...product, images: [...product.images, ""] })
  }

  const removeImage = (index: number) => {
    if (!product) return
    const newImages = product.images.filter((_, i) => i !== index)
    setProduct({ ...product, images: newImages })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Loading product...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Product not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/admin/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{isNew ? "Create Product" : "Edit Product"}</h1>
              <p className="text-muted-foreground">
                {isNew ? "Add a new product to your store" : "Update product information"}
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            {!isNew && (
              <Button onClick={handleDelete} variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            )}
            <Button onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : isNew ? "Create Product" : "Save Changes"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  value={product.name}
                  onChange={(e) => setProduct({ ...product, name: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="price">Price (EGP)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: Number.parseFloat(e.target.value) || 0 })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={product.stock}
                  onChange={(e) => setProduct({ ...product, stock: Number.parseInt(e.target.value) || 0 })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={product.description || ""}
                  onChange={(e) => setProduct({ ...product, description: e.target.value })}
                  className="bg-background border-border"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Product Images</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {product.images.map((image, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={image}
                    onChange={(e) => handleImageChange(index, e.target.value)}
                    placeholder="Image URL"
                    className="bg-background border-border"
                  />
                  <Button type="button" variant="outline" size="sm" onClick={() => removeImage(index)}>
                    Remove
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addImage}>
                Add Image
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
