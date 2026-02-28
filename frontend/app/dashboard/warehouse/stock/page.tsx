"use client"

import { useState } from "react"
import {
  Package,
  Search,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Edit3,
  BarChart3,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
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
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { convertToINR, formatINR, formatINRCompact } from "@/lib/currency"

type StockStatus = "healthy" | "low" | "critical" | "overstock"

interface StockItem {
  sku: string
  name: string
  category: string
  stock: number
  capacity: number
  reorderPoint: number
  unitPrice: number
  supplier: string
  lastRestocked: string
  status: StockStatus
  trend: "up" | "down" | "stable"
}

const initialStock: StockItem[] = [
  { sku: "MED-001", name: "Paracetamol 500mg", category: "Analgesic", stock: 2400, capacity: 3000, reorderPoint: 500, unitPrice: 3.00, supplier: "PharmaCorp India", lastRestocked: "Feb 25, 2026", status: "healthy", trend: "stable" },
  { sku: "MED-012", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 180, capacity: 2000, reorderPoint: 300, unitPrice: 12.00, supplier: "MedLife Labs", lastRestocked: "Feb 10, 2026", status: "critical", trend: "down" },
  { sku: "MED-023", name: "Ibuprofen 400mg", category: "NSAID", stock: 850, capacity: 2500, reorderPoint: 400, unitPrice: 5.00, supplier: "GenericMeds Co", lastRestocked: "Feb 20, 2026", status: "low", trend: "down" },
  { sku: "MED-034", name: "Cetirizine 10mg", category: "Antihistamine", stock: 1900, capacity: 2000, reorderPoint: 300, unitPrice: 1.50, supplier: "AllerFree Inc", lastRestocked: "Feb 22, 2026", status: "healthy", trend: "up" },
  { sku: "MED-045", name: "Metformin 500mg", category: "Antidiabetic", stock: 320, capacity: 1500, reorderPoint: 250, unitPrice: 3.00, supplier: "DiabCare Pharma", lastRestocked: "Feb 15, 2026", status: "low", trend: "down" },
  { sku: "MED-056", name: "Omeprazole 20mg", category: "PPI", stock: 90, capacity: 1000, reorderPoint: 150, unitPrice: 4.00, supplier: "GastroMed Ltd", lastRestocked: "Jan 30, 2026", status: "critical", trend: "down" },
  { sku: "MED-067", name: "Atorvastatin 20mg", category: "Statin", stock: 1650, capacity: 1500, reorderPoint: 200, unitPrice: 9.00, supplier: "HeartCare Pharma", lastRestocked: "Feb 26, 2026", status: "overstock", trend: "up" },
  { sku: "MED-078", name: "Amlodipine 5mg", category: "Antihypertensive", stock: 920, capacity: 1200, reorderPoint: 200, unitPrice: 2.50, supplier: "CardioMed India", lastRestocked: "Feb 18, 2026", status: "healthy", trend: "stable" },
  { sku: "MED-089", name: "Aspirin 75mg", category: "Antiplatelet", stock: 3200, capacity: 3000, reorderPoint: 400, unitPrice: 2.00, supplier: "PharmaCorp India", lastRestocked: "Feb 24, 2026", status: "overstock", trend: "up" },
]

const statusConfig: Record<StockStatus, { label: string; className: string }> = {
  healthy: { label: "Healthy", className: "bg-success/10 text-success border-success/20" },
  low: { label: "Low Stock", className: "bg-warning/10 text-warning-foreground border-warning/20" },
  critical: { label: "Critical", className: "bg-destructive/10 text-destructive border-destructive/20" },
  overstock: { label: "Overstock", className: "bg-primary/10 text-primary border-primary/20" },
}

export default function StockManagement() {
  const [stock, setStock] = useState(initialStock)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<StockStatus | "all">("all")
  const [adjustItem, setAdjustItem] = useState<StockItem | null>(null)
  const [adjustQty, setAdjustQty] = useState(0)

  const filtered = stock.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterStatus === "all" || item.status === filterStatus
    return matchSearch && matchFilter
  })

  const handleAdjust = () => {
    if (!adjustItem) return
    setStock((prev) => prev.map((item) => {
      if (item.sku !== adjustItem.sku) return item
      const newStock = Math.max(0, item.stock + adjustQty)
      let newStatus: StockStatus = "healthy"
      if (newStock <= item.reorderPoint * 0.5) newStatus = "critical"
      else if (newStock <= item.reorderPoint) newStatus = "low"
      else if (newStock > item.capacity) newStatus = "overstock"
      return { ...item, stock: newStock, status: newStatus }
    }))
    setAdjustItem(null)
    setAdjustQty(0)
  }

  const totalValue = stock.reduce((sum, item) => sum + item.stock * item.unitPrice, 0)

  return (
    <>
      <AppHeader title="Stock Management" subtitle="Inventory control and stock adjustments" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10"><Package className="h-5 w-5 text-primary" /></div>
              <div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{stock.length}</span><span className="text-xs text-muted-foreground">Total SKUs</span></div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10"><AlertTriangle className="h-5 w-5 text-destructive" /></div>
              <div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{stock.filter((s) => s.status === "critical").length}</span><span className="text-xs text-muted-foreground">Critical</span></div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10"><AlertTriangle className="h-5 w-5 text-warning" /></div>
              <div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{stock.filter((s) => s.status === "low").length}</span><span className="text-xs text-muted-foreground">Low Stock</span></div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10"><BarChart3 className="h-5 w-5 text-success" /></div>
              <div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{formatINRCompact(totalValue)}</span><span className="text-xs text-muted-foreground">Stock Value</span></div>
            </CardContent>
          </Card>
        </section>

        {/* Filter + Search */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["all", "critical", "low", "healthy", "overstock"] as const).map((s) => (
              <Button key={s} variant={filterStatus === s ? "default" : "outline"} size="sm" className="h-8 rounded-full px-3 text-xs font-medium capitalize" onClick={() => setFilterStatus(s)}>{s}</Button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name or SKU..." className="h-9 w-full rounded-lg pl-9 text-sm sm:w-72" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </section>

        {/* Stock Table */}
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">SKU</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Medication</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stock Level</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Trend</TableHead>
                  <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => {
                  const pct = Math.min(100, Math.round((item.stock / item.capacity) * 100))
                  const config = statusConfig[item.status]
                  return (
                    <TableRow key={item.sku} className="group transition-colors hover:bg-muted/30">
                      <TableCell className="pl-6 font-mono text-xs font-semibold text-foreground">{item.sku}</TableCell>
                      <TableCell>
                        <div className="flex flex-col"><span className="text-sm font-medium text-foreground">{item.name}</span><span className="text-xs text-muted-foreground">{item.supplier}</span></div>
                      </TableCell>
                      <TableCell><Badge variant="outline" className="text-[10px]">{item.category}</Badge></TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1.5 min-w-[140px]">
                          <Progress value={pct} className={cn("h-1.5", item.status === "critical" && "[&>div]:bg-destructive", item.status === "low" && "[&>div]:bg-warning", item.status === "overstock" && "[&>div]:bg-primary")} />
                          <span className="text-xs text-muted-foreground">{item.stock.toLocaleString()} / {item.capacity.toLocaleString()}</span>
                        </div>
                      </TableCell>
                      <TableCell><Badge variant="secondary" className={cn("text-[10px] font-semibold", config.className)}>{config.label}</Badge></TableCell>
                      <TableCell>
                        <div className={cn("flex items-center gap-1 text-xs font-medium", item.trend === "up" ? "text-success" : item.trend === "down" ? "text-destructive" : "text-muted-foreground")}>
                          {item.trend === "up" && <TrendingUp className="h-3 w-3" />}
                          {item.trend === "down" && <TrendingDown className="h-3 w-3" />}
                          {item.trend === "stable" && <span className="text-muted-foreground">--</span>}
                          {item.trend !== "stable" && item.trend}
                        </div>
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => { setAdjustItem(item); setAdjustQty(0) }}>
                          <Edit3 className="h-3.5 w-3.5" /> Adjust
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Adjust Dialog */}
      <Dialog open={!!adjustItem} onOpenChange={() => setAdjustItem(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-foreground">Adjust Stock</DialogTitle>
            <DialogDescription>{adjustItem?.name} ({adjustItem?.sku})</DialogDescription>
          </DialogHeader>
          {adjustItem && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex items-center justify-between rounded-lg border border-border/60 p-3">
                <span className="text-sm text-muted-foreground">Current Stock</span>
                <span className="text-lg font-bold text-foreground">{adjustItem.stock.toLocaleString()}</span>
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-sm">Adjustment Quantity</Label>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => setAdjustQty((q) => q - 50)}><Minus className="h-4 w-4" /></Button>
                  <Input type="number" value={adjustQty} onChange={(e) => setAdjustQty(Number(e.target.value))} className="h-9 text-center" />
                  <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => setAdjustQty((q) => q + 50)}><Plus className="h-4 w-4" /></Button>
                </div>
                <span className="text-xs text-muted-foreground">New stock: {Math.max(0, adjustItem.stock + adjustQty).toLocaleString()}</span>
              </div>
              <Button onClick={handleAdjust}>Apply Adjustment</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
