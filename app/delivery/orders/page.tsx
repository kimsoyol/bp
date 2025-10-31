
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const deliveries = [
  { id: "DLV001", address: "221B Paper St", status: "Out for delivery", eta: "Today 3:30 PM" },
  { id: "DLV002", address: "742 Evergreen Terrace", status: "Dispatched", eta: "Tomorrow 10:00 AM" },
]

export default function DeliveryOrders() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="container mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Orders</CardTitle>
            <CardDescription>Track current delivery jobs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>ETA</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deliveries.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium">{d.id}</TableCell>
                    <TableCell>{d.address}</TableCell>
                    <TableCell><Badge>{d.status}</Badge></TableCell>
                    <TableCell>{d.eta}</TableCell>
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
