"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, Users, ShoppingBag, Package, TrendingUp, AlertCircle, Clock, CheckCircle2, ArrowRight, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import RequireAuth from "@/lib/RequireAuth"
import Link from "next/link"

function SimpleLineChart() {
  // Fake data points
  const points = [0, 20, 12, 30, 25, 40, 35]
  const width = 240
  const height = 80
  const stepX = width / (points.length - 1)
  const maxY = Math.max(...points) || 1
  const path = points
    .map((y, i) => `${i === 0 ? 'M' : 'L'} ${i * stepX} ${height - (y / maxY) * height}`)
    .join(' ')
  return (
    <svg width={width} height={height} className="text-red-500">
      <path d={path} stroke="currentColor" fill="none" strokeWidth="2" />
    </svg>
  )
}

const recentOrders = [
  { id: "ORD0001", customer: "Aye Chan", date: "2025-01-05", status: "Paid", total: "$45.90" },
  { id: "ORD0002", customer: "Min Ko", date: "2025-01-06", status: "Paid", total: "$28.50" },
  { id: "ORD0003", customer: "Su Wai", date: "2025-01-07", status: "Paid", total: "$62.00" },
  { id: "ORD0004", customer: "Zaw Linn", date: "2025-01-08", status: "Paid", total: "$18.50" },
]

const topProducts = [
  { name: "Cotton Scarf (Textiles)", sales: 120, revenue: "$1,740.00" },
  { name: "Glazed Mug (Ceramics)", sales: 200, revenue: "$1,780.00" },
  { name: "Teak Spoon Set (Woodcraft)", sales: 150, revenue: "$1,800.00" },
  { name: "Herbal Soap (Soaps)", sales: 300, revenue: "$1,050.00" },
]

const pendingApprovals = [
  { type: "Product", name: "Bamboo Basket (Baskets)", supplier: "BambooPro", date: "2 hours ago" },
  { type: "Supplier", name: "WeaveLab Onboarding", supplier: "WeaveLab", date: "5 hours ago" },
  { type: "Product", name: "Origami Lamp (Home)", supplier: "CraftPrint", date: "1 day ago" },
]

export default function AdminDashboard() {
  return (
    <RequireAuth>
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="container mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <div className="flex gap-2">
              <Link href="/admin/products">
                <Button variant="outline">Manage Products</Button>
              </Link>
              <Link href="/admin/order">
                <Button variant="outline">View Orders</Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$439.80</div>
                <p className="text-xs text-muted-foreground">(sample total from 10 orders)</p>
                <div className="mt-3"><SimpleLineChart /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+10</div>
                <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-500">Growing</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+10</div>
                <p className="text-xs text-muted-foreground">+19% from last month</p>
                <div className="flex items-center mt-2">
                  <Clock className="h-3 w-3 text-orange-500 mr-1" />
                  <span className="text-xs text-orange-500">8 pending</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">10</div>
                <p className="text-xs text-muted-foreground">+2 since last hour</p>
                <div className="flex items-center mt-2">
                  <AlertCircle className="h-3 w-3 text-yellow-500 mr-1" />
                  <span className="text-xs text-yellow-500">3 need review</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Recent Orders */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest customer orders requiring attention</CardDescription>
                  </div>
                  <Link href="/admin/order">
                    <Button variant="ghost" size="sm">
                      View All <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>
                          <Badge variant={order.status === 'Fulfilled' ? 'secondary' : order.status === 'Pending' ? 'outline' : 'default'}>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{order.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Pending Approvals</CardTitle>
                    <CardDescription>Items awaiting your review</CardDescription>
                  </div>
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingApprovals.map((item, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <Badge variant="outline" className="text-xs">{item.type}</Badge>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">by {item.supplier}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-2">View All Approvals</Button>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Top Selling Products */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Top Selling Products</CardTitle>
                    <CardDescription>Best performers this month</CardDescription>
                  </div>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Sales</TableHead>
                      <TableHead>Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProducts.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Eye className="h-3 w-3 text-muted-foreground mr-1" />
                            {product.sales}
                          </div>
                        </TableCell>
                        <TableCell>{product.revenue}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Frequently used admin tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/admin/products">
                  <Button variant="outline" className="w-full justify-start">
                    <Package className="h-4 w-4 mr-2" />
                    Manage All Products
                  </Button>
                </Link>
                <Link href="/admin/order">
                  <Button variant="outline" className="w-full justify-start">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Process Orders
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Users
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Review Approvals
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RequireAuth>
  )
}
