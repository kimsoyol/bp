"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Order = {
  id: string
  items: { id: number; title: string; price: number; quantity: number }[]
  subtotal: number
  statusHistory: { status: string; at: string | null }[]
  shipping: { name: string; email: string; address: string; city: string; postal: string }
}

export default function OrderTrackingPage() {
  const params = useParams<{ orderId: string }>()
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const id = params?.orderId
    if (!id) return
    try {
      const raw = localStorage.getItem(`order:${id}`)
      if (raw) setOrder(JSON.parse(raw))
    } catch {}
  }, [params])

  if (!order) {
    return (
      <main className="min-h-screen bg-slate-50 py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">Order not found</h1>
          <p className="text-slate-600">Check your order ID and try again.</p>
        </div>
      </main>
    )
  }

  const steps = order.statusHistory

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order #{order.id}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {steps.map((s, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                    <div className="flex items-center gap-3">
                      <Badge variant={s.at ? 'default' : 'outline'}>{s.status}</Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{s.at ? new Date(s.at).toLocaleString() : 'Pending'}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Items</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map(i => (
                    <TableRow key={i.id}>
                      <TableCell className="font-medium">{i.title}</TableCell>
                      <TableCell>{i.quantity}</TableCell>
                      <TableCell>${i.price.toFixed(2)}</TableCell>
                      <TableCell>${(i.price * i.quantity).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shipping</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div><span className="font-medium">Name:</span> {order.shipping.name}</div>
            <div><span className="font-medium">Email:</span> {order.shipping.email}</div>
            <div><span className="font-medium">Address:</span> {order.shipping.address}</div>
            <div><span className="font-medium">City:</span> {order.shipping.city}</div>
            <div><span className="font-medium">Postal:</span> {order.shipping.postal}</div>
            <div className="pt-2 border-t font-semibold">Subtotal: ${order.subtotal.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}


