"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/lib/cartProvider"
import React from "react"

const products = [
  {
    id: 1,
    title: "Premium Notebooks",
    description: "Handcrafted notebooks with premium paper",
    price: 24.99,
    emoji: "📝",
    rating: 4.8,
    reviews: 124
  },
  {
    id: 2,
    title: "Artisan Pens",
    description: "Elegant writing instruments for every occasion",
    price: 18.99,
    emoji: "✏️",
    rating: 4.9,
    reviews: 89
  },
  {
    id: 3,
    title: "Planners & Journals",
    description: "Organize your life with style",
    price: 32.99,
    emoji: "📋",
    rating: 4.7,
    reviews: 156
  },
  {
    id: 4,
    title: "Art Supplies",
    description: "High-quality materials for creative minds",
    price: 15.99,
    emoji: "🎨",
    rating: 4.6,
    reviews: 203
  }
]

export default function Products() {
  const { addItem } = useCart()
  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 font-serif mb-4">
            Featured Burmese Crafts
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Curated textiles, ceramics, woodcraft and jewelry from Myanmar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="w-full h-48 bg-slate-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-slate-100 transition-colors">
                  <span className="text-6xl">{product.emoji}</span>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
                </div>
                <CardTitle className="text-xl font-semibold text-slate-800">
                  {product.title}
                </CardTitle>
                <CardDescription className="text-slate-600">
                  {product.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">
                    ${product.price}
                  </span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    In Stock
                  </Badge>
                </div>
              </CardContent>
              
              <CardFooter className="pt-0">
                <Button className="w-full" onClick={() => addItem({ id: product.id, title: product.title, price: product.price }, 1)}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
