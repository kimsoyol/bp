"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, ShoppingBag, Package, TrendingUp, AlertTriangle, Clock, CheckCircle2, ArrowRight, Eye, Box, TrendingDown, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import RequireAuth from "@/lib/RequireAuth"
import Link from "next/link"

function SimpleLineChart() {
  const points = [5, 10, 8, 15, 13, 18, 20]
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
  { id: "ORD0005", product: "Silver Bracelet", date: "2025-01-09", status: "Paid", total: "$80.00", quantity: 2 },
  { id: "ORD0006", product: "Teak Spoon Set", date: "2025-01-10", status: "Paid", total: "$24.00", quantity: 2 },
  { id: "ORD0007", product: "Herbal Soap", date: "2025-01-11", status: "Paid", total: "$17.50", quantity: 5 },
  { id: "ORD0008", product: "Bamboo Basket", date: "2025-01-12", status: "Paid", total: "$32.00", quantity: 2 },
]

const lowStockProducts = [
  { name: "Origami Lamp", stock: 4, threshold: 10, status: "Low" },
  { name: "Watercolor Print", stock: 8, threshold: 15, status: "Low" },
  { name: "Leather Wallet", stock: 0, threshold: 10, status: "Out of Stock" },
]

const topProducts = [
  { name: "Cotton Scarf", sales: 120, revenue: "$1,740.00", rating: 4.8 },
  { name: "Glazed Mug", sales: 200, revenue: "$1,780.00", rating: 4.7 },
  { name: "Teak Spoon Set", sales: 150, revenue: "$1,800.00", rating: 4.9 },
]

const performanceMetrics = [
  { label: "Conversion Rate", value: "3.2%", change: "+0.5%", trend: "up" },
  { label: "Average Order Value", value: "$43.98", change: "+$3.20", trend: "up" },
  { label: "Product Views", value: "2,458", change: "+312", trend: "up" },
]

export default function SellerDashboard() {
  return (
    <RequireAuth>
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="container mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Supplier Dashboard</h1>
            <div className="flex gap-2">
              <Link href="/supplier/products">
                <Button variant="outline">Manage Products</Button>
              </Link>
              <Link href="/supplier/order">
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
                <div className="text-2xl font-bold">$12,842.23</div>
                <p className="text-xs text-muted-foreground">+15.2% from last month</p>
                <div className="mt-3"><SimpleLineChart /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Your Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">10</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
                <div className="flex items-center mt-2">
                  <Clock className="h-3 w-3 text-orange-500 mr-1" />
                  <span className="text-xs text-orange-500">2 pending</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Your Products</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">10</div>
                <p className="text-xs text-muted-foreground">+1 since yesterday</p>
                <div className="flex items-center mt-2">
                  <AlertTriangle className="h-3 w-3 text-red-500 mr-1" />
                  <span className="text-xs text-red-500">3 low stock</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.7</div>
                <p className="text-xs text-muted-foreground">Based on 234 reviews</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-500">+0.2 this month</span>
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
                    <CardDescription>Latest orders for your products</CardDescription>
                  </div>
                  <Link href="/supplier/order">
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
                      <TableHead>Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.product}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>
                          <Badge variant={order.status === 'Shipped' ? 'secondary' : order.status === 'Pending' ? 'outline' : 'default'}>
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

            {/* Low Stock Alerts */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Low Stock Alerts</CardTitle>
                    <CardDescription>Products needing restock</CardDescription>
                  </div>
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {lowStockProducts.map((product, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <Badge variant={product.status === 'Out of Stock' ? 'destructive' : 'outline'} className="text-xs">
                        {product.status}
                      </Badge>
                      <span className="text-xs font-bold text-red-600">{product.stock} left</span>
                    </div>
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground">Threshold: {product.threshold}</p>
                  </div>
                ))}
                <Link href="/supplier/products">
                  <Button variant="outline" className="w-full mt-2">
                    Manage Inventory
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Top Selling Products */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Top Selling Products</CardTitle>
                    <CardDescription>Your best performers</CardDescription>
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
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{product.name}</span>
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                              {product.rating}
                            </div>
                          </div>
                        </TableCell>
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

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key indicators this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {performanceMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{metric.label}</p>
                      <p className="text-2xl font-bold mt-1">{metric.value}</p>
                    </div>
                    <div className="flex items-center">
                      {metric.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span className={`text-xs ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Frequently used tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/supplier/products/create-product">
                  <Button variant="outline" className="w-full justify-start">
                    <Package className="h-4 w-4 mr-2" />
                    Add New Product
                  </Button>
                </Link>
                <Link href="/supplier/products">
                  <Button variant="outline" className="w-full justify-start">
                    <Box className="h-4 w-4 mr-2" />
                    Manage Products
                  </Button>
                </Link>
                <Link href="/supplier/order">
                  <Button variant="outline" className="w-full justify-start">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Process Orders
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RequireAuth>
  )
}
