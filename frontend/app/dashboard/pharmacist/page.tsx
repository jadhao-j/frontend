"use client"

import { useState, useEffect } from "react"
import { ClipboardList, CheckCircle2, XCircle, ShieldAlert, AlertTriangle, Search, AlertCircle, Ban } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { fetchWithAuth } from "@/lib/api"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function PharmacistDashboard() {
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const fetchOrders = async () => {
    setIsLoading(true)
    try {
      const res = await fetchWithAuth("/orders/pending")
      if (res.ok) {
        const data = await res.json()
        setOrders(data)
      } else {
        throw new Error("Failed to fetch pending orders")
      }
    } catch (err) {
      console.error(err)
      // Mock data with fraud detection
      setOrders([
        {
          order_id: "ORD-2091",
          medicine: "Amoxicillin",
          quantity: 2,
          customer_name: "John Doe",
          prescription_required: true,
          safety_level: "High",
          status: "awaiting_pharmacist",
          fraud_risk_level: "low",
          fraud_flags: []
        },
        {
          order_id: "ORD-2092",
          medicine: "Lisinopril",
          quantity: 1,
          customer_name: "Alice Smith",
          prescription_required: true,
          safety_level: "Medium",
          status: "awaiting_pharmacist",
          fraud_risk_level: "medium",
          fraud_flags: ["Multiple orders in 24h"]
        },
        {
          order_id: "ORD-2093",
          medicine: "Oxycodone",
          quantity: 5,
          customer_name: "Bob Johnson",
          prescription_required: true,
          safety_level: "High",
          status: "awaiting_pharmacist",
          fraud_risk_level: "high",
          fraud_flags: ["High-risk substance", "Unusual quantity", "Multiple pharmacy attempts"]
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleDecision = async (orderId: string, decision: "approved" | "rejected") => {
    setIsProcessing(true)
    try {
      const res = await fetchWithAuth("/orders/pharmacist-decision", {
        method: "POST",
        body: JSON.stringify({
          order_id: orderId,
          decision
        })
      })
      if (res.ok) {
        setOrders(orders.filter(o => o.order_id !== orderId))
        setSelectedOrder(null)
      } else {
        throw new Error("Failed to submit decision")
      }
    } catch (err) {
      console.error(err)
      // Mock flow
      setOrders(orders.filter(o => o.order_id !== orderId))
      setSelectedOrder(null)
    } finally {
      setIsProcessing(false)
    }
  }

  const filteredOrders = orders.filter(
    (o) =>
      o.order_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.medicine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getSafetyBadge = (level: string) => {
    switch (level?.toLowerCase()) {
      case "high":
        return <Badge variant="destructive" className="gap-1"><ShieldAlert className="w-3 h-3" /> High</Badge>
      case "medium":
        return <Badge className="bg-warning/20 text-warning-foreground hover:bg-warning/30 gap-1"><AlertTriangle className="w-3 h-3" /> Medium</Badge>
      default:
        return <Badge className="bg-success/20 text-success hover:bg-success/30 gap-1"><CheckCircle2 className="w-3 h-3" /> Low</Badge>
    }
  }

  const getFraudBadge = (level: string) => {
    switch (level?.toLowerCase()) {
      case "high":
        return <Badge variant="destructive" className="gap-1 animate-pulse"><Ban className="w-3 h-3" /> High Risk</Badge>
      case "medium":
        return <Badge className="bg-warning/20 text-warning-foreground hover:bg-warning/30 gap-1 border-warning"><AlertCircle className="w-3 h-3" /> Medium Risk</Badge>
      case "low":
        return <Badge variant="outline" className="gap-1 text-success border-success/30"><CheckCircle2 className="w-3 h-3" /> Low Risk</Badge>
      default:
        return null
    }
  }

  return (
    <>
      <AppHeader title="Pharmacist Dashboard" subtitle="Review and approve pending prescriptions" />
      <div className="flex flex-col gap-8 p-8 w-full max-w-7xl mx-auto animate-fade-in">

        <Card className="border-border/60">
          <CardHeader className="pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-primary" />
                Pending Orders Review
              </CardTitle>
              <CardDescription>Orders requiring pharmacist validation and safety check.</CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="py-8 text-center text-muted-foreground">Loading pending orders...</div>
            ) : filteredOrders.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center justify-center gap-2">
                <CheckCircle2 className="w-12 h-12 text-success/50" />
                <h3 className="text-lg font-medium">All caught up!</h3>
                <p className="text-muted-foreground">There are no pending orders to review right now.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Medicine</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Rx Req.</TableHead>
                      <TableHead>Safety Level</TableHead>
                      <TableHead>Fraud Risk</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => {
                      const hasHighFraudRisk = order.fraud_risk_level === "high"
                      
                      return (
                        <TableRow key={order.order_id} className={hasHighFraudRisk ? "bg-destructive/5 border-l-4 border-l-destructive" : ""}>
                          <TableCell className="font-medium">{order.order_id}</TableCell>
                          <TableCell>{order.customer_name}</TableCell>
                          <TableCell className="capitalize">{order.medicine}</TableCell>
                          <TableCell>{order.quantity}</TableCell>
                          <TableCell>
                            {order.prescription_required ? (
                              <Badge variant="outline" className="text-warning-foreground border-warning/30 bg-warning/10">Yes</Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground">No</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {getSafetyBadge(order.safety_level)}
                          </TableCell>
                          <TableCell>
                            {getFraudBadge(order.fraud_risk_level)}
                          </TableCell>
                          <TableCell className="text-right space-x-2">
                            {hasHighFraudRisk ? (
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <AlertCircle className="w-4 h-4 mr-1" /> Review
                              </Button>
                            ) : (
                              <>
                                <Button
                                  variant="default"
                                  size="sm"
                                  className="bg-success text-success-foreground hover:bg-success/90"
                                  onClick={() => handleDecision(order.order_id, "approved")}
                                >
                                  <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                                </Button>
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handleDecision(order.order_id, "rejected")}
                                >
                                  <XCircle className="w-4 h-4 mr-1" /> Reject
                                </Button>
                              </>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

      </div>
      
      {/* Fraud Review Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <Ban className="h-5 w-5" />
              High Fraud Risk Detected
            </DialogTitle>
            <DialogDescription>
              Order {selectedOrder?.order_id} requires manual review before approval
            </DialogDescription>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-4">
              {/* Order Details */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-semibold">{selectedOrder.customer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Medicine</p>
                  <p className="font-semibold capitalize">{selectedOrder.medicine}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Quantity</p>
                  <p className="font-semibold">{selectedOrder.quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Safety Level</p>
                  <div className="mt-1">{getSafetyBadge(selectedOrder.safety_level)}</div>
                </div>
              </div>

              {/* Fraud Flags */}
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Fraud Detection Alerts</AlertTitle>
                <AlertDescription>
                  <ul className="mt-2 space-y-1 list-disc list-inside">
                    {selectedOrder.fraud_flags?.map((flag: string, idx: number) => (
                      <li key={idx} className="text-sm">{flag}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>

              {/* Recommendations */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  Recommended Actions
                </h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Verify customer identity and prescription validity</li>
                  <li>• Check patient medical history for contraindications</li>
                  <li>• Contact prescribing physician if necessary</li>
                  <li>• Document decision reasoning in system</li>
                </ul>
              </div>
            </div>
          )}

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setSelectedOrder(null)}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleDecision(selectedOrder?.order_id, "rejected")}
              disabled={isProcessing}
            >
              <XCircle className="w-4 h-4 mr-1" />
              Reject Order
            </Button>
            <Button
              variant="default"
              className="bg-success hover:bg-success/90"
              onClick={() => handleDecision(selectedOrder?.order_id, "approved")}
              disabled={isProcessing}
            >
              <CheckCircle2 className="w-4 h-4 mr-1" />
              {isProcessing ? "Processing..." : "Approve Anyway"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
