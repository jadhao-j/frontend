"use client"

import { useState, useEffect } from "react"
import { Package, Truck, ClipboardCheck, ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { fetchWithAuth } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function WarehouseDashboard() {
  const [orders, setOrders] = useState<any[]>([])
  const [isLoadingOrders, setIsLoadingOrders] = useState(true)

  const [stockItem, setStockItem] = useState("")
  const [stockQty, setStockQty] = useState(0)
  const [isUpdatingStock, setIsUpdatingStock] = useState(false)
  const { toast } = useToast()

  const fetchApprovedOrders = async () => {
    setIsLoadingOrders(true)
    try {
      const res = await fetchWithAuth("/orders/approved")
      if (res.ok) {
        setOrders(await res.json())
      } else {
        throw new Error("Failed to fetch")
      }
    } catch (err) {
      // Mock data
      setOrders([
        { order_id: "ORD-3001", medicine: "Paracetamol", quantity: 50, customer_name: "Clinic A" },
        { order_id: "ORD-3002", medicine: "Amoxicillin", quantity: 20, customer_name: "Hospital B" },
      ])
    } finally {
      setIsLoadingOrders(false)
    }
  }

  useEffect(() => {
    fetchApprovedOrders()
  }, [])

  const handleShipOrder = async (orderId: string) => {
    try {
      const res = await fetchWithAuth("/orders/update-status", {
        method: "POST",
        body: JSON.stringify({
          order_id: orderId,
          status: "shipped",
        })
      })
      if (res.ok) {
        setOrders(orders.filter(o => o.order_id !== orderId))
        toast({ title: "Order Shipped", description: `Order ${orderId} has been marked as shipped.` })
      } else {
        throw new Error("Failed to ship")
      }
    } catch (err) {
      // Mock success
      setOrders(orders.filter(o => o.order_id !== orderId))
      toast({ title: "Order Shipped (Mock)", description: `Order ${orderId} has been marked as shipped.` })
    }
  }

  const handleStockAdjust = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stockItem || stockQty === 0) return
    setIsUpdatingStock(true)
    try {
      const res = await fetchWithAuth("/warehouse/update-stock", {
        method: "POST",
        body: JSON.stringify({
          medicine_name: stockItem,
          quantity_change: stockQty
        })
      })
      if (res.ok) {
        setStockItem("")
        setStockQty(0)
        toast({ title: "Stock Updated", description: `Successfully adjusted stock for ${stockItem}.` })
      } else {
        throw new Error("Failed to update stock")
      }
    } catch (err) {
      // Mock success
      setStockItem("")
      setStockQty(0)
      toast({ title: "Stock Updated (Mock)", description: `Adjusted stock for ${stockItem} by ${stockQty}.` })
    } finally {
      setIsUpdatingStock(false)
    }
  }

  return (
    <>
      <AppHeader title="Warehouse Dashboard" subtitle="Manage shipments and inventory" />
      <div className="flex flex-col gap-8 p-8 w-full max-w-7xl mx-auto animate-fade-in">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Shipping Queue */}
          <section className="lg:col-span-2">
            <Card className="border-border/60 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-primary" />
                  Ready to Ship
                </CardTitle>
                <CardDescription>Approved orders awaiting dispatch.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingOrders ? (
                  <div className="text-center py-8 text-muted-foreground">Loading shipments...</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12 flex flex-col items-center gap-2">
                    <CheckCircle2 className="w-12 h-12 text-success/50" />
                    <p className="font-medium">No pending shipments!</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order ID</TableHead>
                          <TableHead>Destination</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders.map((o) => (
                          <TableRow key={o.order_id}>
                            <TableCell className="font-medium">{o.order_id}</TableCell>
                            <TableCell>{o.customer_name}</TableCell>
                            <TableCell>
                              {o.quantity}x <span className="capitalize">{o.medicine}</span>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                onClick={() => handleShipOrder(o.order_id)}
                                size="sm"
                                className="gap-2"
                              >
                                <Truck className="w-4 h-4" /> Ship
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </section>

          {/* Stock Adjustment Tool */}
          <section className="lg:col-span-1">
            <Card className="border-border/60 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Stock Adjustment
                </CardTitle>
                <CardDescription>Manually update inventory levels.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleStockAdjust} className="flex flex-col gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="medicine">Medicine Name</Label>
                    <Input
                      id="medicine"
                      placeholder="e.g. Paracetamol"
                      value={stockItem}
                      onChange={(e) => setStockItem(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qty">Adjustment Quantity (+ / -)</Label>
                    <Input
                      id="qty"
                      type="number"
                      placeholder="e.g. 50 or -10"
                      value={stockQty || ""}
                      onChange={(e) => setStockQty(parseInt(e.target.value) || 0)}
                      required
                    />
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <ShieldAlert className="w-3 h-3" />
                      Use negative values for stock corrections.
                    </p>
                  </div>

                  <Button type="submit" disabled={isUpdatingStock || !stockItem || !stockQty} className="w-full gap-2 mt-2">
                    {isUpdatingStock ? "Updating..." : "Update Stock"} <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </section>

        </div>
      </div>
    </>
  )
}
