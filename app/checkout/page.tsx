"use client"

import { useState } from "react"
import { useCart } from "@/lib/cartProvider"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postal: "",
  })

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const orderId = `ORD${Math.floor(100000 + Math.random() * 900000)}`
    try {
      const order = {
        id: orderId,
        items,
        subtotal,
        statusHistory: [
          { status: 'Order Placed', at: new Date().toISOString() },
          { status: 'Processing', at: null },
          { status: 'Shipped', at: null },
          { status: 'Delivered', at: null },
        ],
        shipping: form,
      }
      localStorage.setItem(`order:${orderId}`, JSON.stringify(order))
    } catch {}
    clearCart()
    router.push(`/orders/${orderId}`)
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Checkout</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4" onSubmit={placeOrder}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input id="address" required value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="postal">Postal Code</Label>
                  <Input id="postal" required value={form.postal} onChange={e => setForm({ ...form, postal: e.target.value })} />
                </div>
              </div>
              <Button type="submit" className="mt-2" disabled={items.length === 0}>Place Order</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.title} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold pt-2 border-t mt-2">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-muted-foreground">Shipping calculated at next step</span>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}


