
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const orders = [
  { id: "ORD001", customer: "John Doe", date: "2024-10-28", status: "Fulfilled", total: "$120.50" },
  { id: "ORD002", customer: "Jane Smith", date: "2024-10-28", status: "Pending", total: "$45.00" },
  { id: "ORD003", customer: "Mike Johnson", date: "2024-10-27", status: "Fulfilled", total: "$89.90" },
]

export default function AdminOrders() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="container mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Manage Orders</CardTitle>
            <CardDescription>View and process customer orders.</CardDescription>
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
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell><Badge variant={order.status === 'Fulfilled' ? 'secondary' : 'default'}>{order.status}</Badge></TableCell>
                    <TableCell>{order.total}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
