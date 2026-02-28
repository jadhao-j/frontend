"use client"

import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Warehouse, Package, Truck, Search } from "lucide-react"

const warehouses = [
  { id: "WH-2048", name: "PharmaGenie Central", location: "Whitefield, Bengaluru", status: "online" },
  { id: "WH-2049", name: "South Depot", location: "HSR Layout, Bengaluru", status: "maintenance" },
]

export default function AdminWarehouseManagement() {
  return (
    <>
      <AppHeader title="Warehouse Management" subtitle="Overview of warehouse operations and health" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-border/60">
            <CardHeader className="pb-3"><div className="flex items-center gap-2"><Warehouse className="h-4 w-4 text-primary" /><CardTitle className="text-base font-bold text-foreground">Warehouses</CardTitle></div></CardHeader>
            <CardContent className="p-4"><div className="text-sm text-muted-foreground">Total locations: {warehouses.length}</div></CardContent>
          </Card>
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Dispatches</CardTitle></CardHeader>
            <CardContent className="p-4"><div className="text-sm text-muted-foreground">Active dispatches: 12</div></CardContent>
          </Card>
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Alerts</CardTitle></CardHeader>
            <CardContent className="p-4"><Badge variant="secondary">2 critical</Badge></CardContent>
          </Card>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Warehouse Directory</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input className="h-9 w-64 rounded-lg border bg-transparent px-9 text-sm" placeholder="Search by name or id..." />
            </div>
          </div>

          <Card className="border-border/60">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</TableHead>
                    <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {warehouses.map((w) => (
                    <TableRow key={w.id} className="group transition-colors hover:bg-muted/30">
                      <TableCell className="pl-6 font-mono text-xs font-semibold text-foreground">{w.id}</TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{w.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{w.location}</TableCell>
                      <TableCell className="pr-6 text-right">
                        <Badge variant="secondary" className={w.status === "online" ? "bg-success/10 text-success" : "bg-warning/10 text-warning-foreground"}>{w.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  )
}
