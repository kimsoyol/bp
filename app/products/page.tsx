"use client"


import { Card, CardContent, CardHeader, CardDescription, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Star, Search } from "lucide-react"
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
    reviews: 124,
    inStock: true
  },
  {
    id: 2,
    title: "Artisan Pens",
    description: "Elegant writing instruments for every occasion",
    price: 18.99,
    emoji: "✏️",
    rating: 4.9,
    reviews: 89,
    inStock: true
  },
  {
    id: 3,
    title: "Planners & Journals",
    description: "Organize your life with style",
    price: 32.99,
    emoji: "📋",
    rating: 4.7,
    reviews: 156,
    inStock: true
  },
  {
    id: 4,
    title: "Art Supplies",
    description: "High-quality materials for creative minds",
    price: 15.99,
    emoji: "🎨",
    rating: 4.6,
    reviews: 203,
    inStock: true
  },
  {
    id: 5,
    title: "Limited Edition Washi Tape",
    description: "Exclusive designs, limited to 200 rolls.",
    price: 9.99,
    emoji: "🟣",
    rating: 4.8,
    reviews: 60,
    inStock: false
  },
  {
    id: 6,
    title: "Eco Sketchbooks",
    description: "Sustainable paper, perfect for artists.",
    price: 27.99,
    emoji: "📒",
    rating: 4.5,
    reviews: 78,
    inStock: true
  },
  {
    id: 7,
    title: "Creative Marker Set",
    description: "Alcohol markers, 24 colors for illustration and journaling.",
    price: 21.99,
    emoji: "🖍️",
    rating: 4.9,
    reviews: 115,
    inStock: true
  },
  {
    id: 8,
    title: "Calligraphy Starter Kit",
    description: "Everything you need to start beautiful lettering.",
    price: 17.99,
    emoji: "✒️",
    rating: 4.8,
    reviews: 94,
    inStock: true
  },
    {
    id: 9,
    title: "Premium Notebooks",
    description: "Handcrafted notebooks with premium paper",
    price: 24.99,
    emoji: "📝",
    rating: 4.8,
    reviews: 124,
    inStock: true
  },
  {
    id: 10,
    title: "Artisan Pens",
    description: "Elegant writing instruments for every occasion",
    price: 18.99,
    emoji: "✏️",
    rating: 4.9,
    reviews: 89,
    inStock: true
  },
  {
    id: 11,
    title: "Planners & Journals",
    description: "Organize your life with style",
    price: 32.99,
    emoji: "📋",
    rating: 4.7,
    reviews: 156,
    inStock: false
  },
  {
    id: 12,
    title: "Art Supplies",
    description: "High-quality materials for creative minds",
    price: 15.99,
    emoji: "🎨",
    rating: 4.6,
    reviews: 203,
    inStock: true
  },
]

export default function ProductListingPage() {
  const { addItem } = useCart()
  return (
    <main className="min-h-screen bg-white">
      {/* Catalog intro & (future) search/filter */}
      <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20 mb-10">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-serif font-bold text-slate-800 mb-4">Shop Burmese Crafts</h1>
          <p className="text-slate-600 text-xl max-w-2xl mb-4">
            Textiles, ceramics, woodcraft, jewelry, paper art and more from Myanmar.
          </p>
          <div className="max-w-md flex gap-2">
            <input type="text" className="w-full border border-slate-300 p-2 rounded outline-none" placeholder="Search products (coming soon)" disabled />
            <Button variant="outline" size="icon" disabled>
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
      {/* Product Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="w-full h-48 bg-slate-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-slate-100 transition-colors">
                    <span className="text-6xl">{product.emoji}</span>
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-800 group-hover:text-primary transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 mb-2">
                    {product.description}
                  </CardDescription>
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                    <span className="text-sm text-slate-400">({product.reviews} reviews)</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-bold text-primary">${product.price}</span>
                    {product.inStock ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">In Stock</Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-slate-200 text-slate-600">Sold Out</Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white" disabled={!product.inStock} onClick={() => addItem({ id: product.id, title: product.title, price: product.price }, 1)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
