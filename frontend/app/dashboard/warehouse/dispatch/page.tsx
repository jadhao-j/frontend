"use client"

import { useState } from "react"
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  ArrowRight,
  Search,
  Eye,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type DispatchStatus = "preparing" | "packed" | "in-transit" | "delivered" | "returned"

interface DispatchOrder {
  id: string
  destination: string
  address: string
  items: { name: string; qty: number }[]
  totalItems: number
  status: DispatchStatus
  createdAt: string
  eta: string
  driver?: string
  trackingId?: string
}

const initialOrders: DispatchOrder[] = [
  { id: "DSP-405", destination: "Apollo Pharmacy, Sector 14", address: "Plot 42, Sector 14, Gurgaon, HR", items: [{ name: "Paracetamol 500mg", qty: 200 }, { name: "Amoxicillin 250mg", qty: 100 }, { name: "Cetirizine 10mg", qty: 150 }], totalItems: 450, status: "preparing", createdAt: "Today, 11:00 AM", eta: "Today, 4:00 PM", driver: "Pending" },
  { id: "DSP-404", destination: "MedPlus, MG Road", address: "Shop 12, MG Road, Bengaluru, KA", items: [{ name: "Metformin 500mg", qty: 300 }, { name: "Ibuprofen 400mg", qty: 200 }], totalItems: 500, status: "packed", createdAt: "Today, 09:30 AM", eta: "Today, 2:30 PM", driver: "Ravi Kumar" },
  { id: "DSP-403", destination: "Wellness Store, Koramangala", address: "4th Block, Koramangala, Bengaluru, KA", items: [{ name: "Atorvastatin 20mg", qty: 150 }, { name: "Aspirin 75mg", qty: 500 }, { name: "Omeprazole 20mg", qty: 80 }], totalItems: 730, status: "in-transit", createdAt: "Today, 07:00 AM", eta: "Today, 12:00 PM", driver: "Suresh Babu", trackingId: "TRK-2026-4403" },
  { id: "DSP-402", destination: "HealthHub, Whitefield", address: "ITPL Main Road, Whitefield, Bengaluru, KA", items: [{ name: "Amlodipine 5mg", qty: 100 }], totalItems: 100, status: "in-transit", createdAt: "Yesterday", eta: "Today, 11:00 AM", driver: "Vijay Reddy", trackingId: "TRK-2026-4402" },
  { id: "DSP-401", destination: "PharmEasy Depot, HSR", address: "HSR Layout, Sector 2, Bengaluru, KA", items: [{ name: "Paracetamol 500mg", qty: 400 }, { name: "Cetirizine 10mg", qty: 200 }], totalItems: 600, status: "delivered", createdAt: "Yesterday", eta: "Delivered", driver: "Ravi Kumar", trackingId: "TRK-2026-4401" },
  { id: "DSP-400", destination: "City Pharmacy, Indiranagar", address: "12th Main, Indiranagar, Bengaluru, KA", items: [{ name: "Omeprazole 20mg", qty: 50 }], totalItems: 50, status: "returned", createdAt: "2 days ago", eta: "Returned", driver: "Suresh Babu", trackingId: "TRK-2026-4400" },
]

const statusConfig: Record<DispatchStatus, { label: string; className: string; icon: typeof Truck }> = {
  preparing: { label: "Preparing", className: "bg-muted text-muted-foreground", icon: Clock },
  packed: { label: "Packed", className: "bg-warning/10 text-warning-foreground border-warning/20", icon: Package },
  "in-transit": { label: "In Transit", className: "bg-primary/10 text-primary border-primary/20", icon: Truck },
  delivered: { label: "Delivered", className: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  returned: { label: "Returned", className: "bg-destructive/10 text-destructive border-destructive/20", icon: ArrowRight },
}

export default function DispatchQueue() {
  const [orders, setOrders] = useState(initialOrders)
  const [search, setSearch] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<DispatchOrder | null>(null)

  const advanceStatus = (id: string) => {
    const flow: DispatchStatus[] = ["preparing", "packed", "in-transit", "delivered"]
    setOrders((prev) => prev.map((o) => {
      if (o.id !== id) return o
      const idx = flow.indexOf(o.status)
      if (idx < 0 || idx >= flow.length - 1) return o
      return { ...o, status: flow[idx + 1] }
    }))
  }

  const filtered = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) || o.destination.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <AppHeader title="Dispatch Queue" subtitle="Track and manage outgoing shipments" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {(["preparing", "packed", "in-transit", "delivered", "returned"] as const).map((status) => {
            const config = statusConfig[status]
            const Icon = config.icon
            return (
              <Card key={status} className="border-border/60">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", config.className.split(" ")[0])}>
                    <Icon className={cn("h-5 w-5", config.className.split(" ")[1])} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-foreground">{orders.filter((o) => o.status === status).length}</span>
                    <span className="text-xs text-muted-foreground">{config.label}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </section>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by dispatch ID or destination..." className="h-9 w-full rounded-lg pl-9 text-sm sm:w-96" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Table */}
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Dispatch ID</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Destination</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Items</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">ETA</TableHead>
                  <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => {
                  const config = statusConfig[order.status]
                  return (
                    <TableRow key={order.id} className="group transition-colors hover:bg-muted/30">
                      <TableCell className="pl-6 font-mono text-xs font-semibold text-foreground">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-muted-foreground" /><span className="text-sm text-foreground">{order.destination}</span></div>
                      </TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{order.totalItems}</TableCell>
                      <TableCell><Badge variant="secondary" className={cn("text-[10px] font-semibold", config.className)}>{config.label}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{order.eta}</TableCell>
                      <TableCell className="pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground" onClick={() => setSelectedOrder(order)}>
                            <Eye className="h-3.5 w-3.5" /> Detail
                          </Button>
                          {(order.status === "preparing" || order.status === "packed" || order.status === "in-transit") && order.status !== "delivered" && (
                            <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => advanceStatus(order.id)}>
                              <ArrowRight className="h-3.5 w-3.5" /> Advance
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground"><Truck className="h-5 w-5 text-primary" /> {selectedOrder?.id}</DialogTitle>
            <DialogDescription>{selectedOrder?.destination}</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3"><span className="text-[11px] font-medium uppercase text-muted-foreground">Address</span><span className="text-sm text-foreground">{selectedOrder.address}</span></div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3"><span className="text-[11px] font-medium uppercase text-muted-foreground">Driver</span><span className="text-sm font-medium text-foreground">{selectedOrder.driver}</span></div>
              </div>
              {selectedOrder.trackingId && (
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3"><span className="text-[11px] font-medium uppercase text-muted-foreground">Tracking ID</span><span className="font-mono text-sm font-semibold text-primary">{selectedOrder.trackingId}</span></div>
              )}
              <div className="flex flex-col gap-2 rounded-lg border border-border/60 p-3">
                <span className="text-[11px] font-medium uppercase text-muted-foreground">Items ({selectedOrder.totalItems} units)</span>
                {selectedOrder.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm"><span className="text-foreground">{item.name}</span><span className="font-medium text-muted-foreground">x{item.qty}</span></div>
                ))}
              </div>
              <Badge variant="secondary" className={cn("w-fit text-xs font-semibold", statusConfig[selectedOrder.status].className)}>{statusConfig[selectedOrder.status].label}</Badge>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
