import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPriceSimple } from "@/lib/currency"

interface Product {
  id: string
  name: string
  price: number
  description?: string
  stock: number
  images: string[]
  created_at?: string
  updated_at?: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const slug = product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  return (
    <Link href={`/product/${slug}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 bg-card border-border overflow-hidden">
        <div className="aspect-square relative overflow-hidden">
          <Image
            src={product.images[0] || `/placeholder.svg?height=300&width=300&query=luxury watch`}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="secondary" className="bg-destructive text-destructive-foreground">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            {product.description && <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>}
            <p className="text-lg font-bold text-primary">{formatPriceSimple(product.price)}</p>
            <p className="text-xs text-muted-foreground">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
