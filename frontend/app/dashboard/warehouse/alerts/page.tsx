"use client"

import { useState } from "react"
import { AlertTriangle, AlertOctagon, Info, CheckCircle2, Package, Thermometer, Truck, X } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Severity = "critical" | "warning" | "info"

interface Alert { id: string; severity: Severity; title: string; message: string; time: string; acknowledged: boolean; category: string }

const initialAlerts: Alert[] = [
  { id: "wa1", severity: "critical", title: "Cold Chain Breach Detected", message: "Temperature in Storage Unit B exceeded 8C for 15 minutes. Insulin and vaccine stocks may be affected. Immediate inspection required.", time: "10 min ago", acknowledged: false, category: "Temperature" },
  { id: "wa2", severity: "critical", title: "Critical Stock: Amoxicillin 250mg", message: "Stock level at 180 units, well below reorder point of 300. Immediate reorder recommended to avoid stockout.", time: "1h ago", acknowledged: false, category: "Stock" },
  { id: "wa3", severity: "warning", title: "Dispatch Delay: DSP-403", message: "Shipment to Wellness Store, Koramangala is running 2 hours behind schedule due to traffic conditions.", time: "2h ago", acknowledged: false, category: "Dispatch" },
  { id: "wa4", severity: "warning", title: "Batch Expiry Warning", message: "Batch B-4421 of Cetirizine 10mg (12 units) expires in 28 days. Prioritize for next dispatches.", time: "4h ago", acknowledged: true, category: "Expiry" },
  { id: "wa5", severity: "info", title: "New Shipment Received", message: "Incoming shipment from PharmaCorp India received. 15 SKUs, 8,400 total units. Awaiting quality inspection.", time: "6h ago", acknowledged: true, category: "Receiving" },
  { id: "wa6", severity: "info", title: "Warehouse Maintenance Scheduled", message: "Routine HVAC maintenance scheduled for March 3, 2026. Storage units C and D will have limited access.", time: "1d ago", acknowledged: true, category: "System" },
]

const severityConfig: Record<Severity, { icon: typeof AlertTriangle; color: string; bg: string; border: string }> = {
  critical: { icon: AlertOctagon, color: "text-destructive", bg: "bg-destructive/10", border: "border-l-destructive" },
  warning: { icon: AlertTriangle, color: "text-warning-foreground", bg: "bg-warning/10", border: "border-l-warning" },
  info: { icon: Info, color: "text-primary", bg: "bg-primary/10", border: "border-l-primary" },
}

export default function WarehouseAlerts() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [filter, setFilter] = useState<Severity | "all">("all")
  const acknowledge = (id: string) => setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
  const dismiss = (id: string) => setAlerts((prev) => prev.filter((a) => a.id !== id))
  const filtered = alerts.filter((a) => filter === "all" || a.severity === filter)

  return (
    <>
      <AppHeader title="Warehouse Alerts" subtitle={`${alerts.filter((a) => !a.acknowledged).length} unacknowledged alerts`} />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {([{ s: "critical" as const, icon: AlertOctagon, bg: "bg-destructive/10", c: "text-destructive" }, { s: "warning" as const, icon: AlertTriangle, bg: "bg-warning/10", c: "text-warning" }, { s: "info" as const, icon: Info, bg: "bg-primary/10", c: "text-primary" }] as const).map(({ s, icon: Icon, bg, c }) => (
            <Card key={s} className="border-border/60"><CardContent className="flex items-center gap-3 p-4"><div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", bg)}><Icon className={cn("h-5 w-5", c)} /></div><div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.severity === s).length}</span><span className="text-xs capitalize text-muted-foreground">{s}</span></div></CardContent></Card>
          ))}
          <Card className="border-border/60"><CardContent className="flex items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10"><CheckCircle2 className="h-5 w-5 text-success" /></div><div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.acknowledged).length}</span><span className="text-xs text-muted-foreground">Acknowledged</span></div></CardContent></Card>
        </section>

        <div className="flex gap-2">
          {(["all", "critical", "warning", "info"] as const).map((s) => (
            <Button key={s} variant={filter === s ? "default" : "outline"} size="sm" className="h-8 rounded-full px-3 text-xs font-medium capitalize" onClick={() => setFilter(s)}>{s}</Button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((alert) => {
            const config = severityConfig[alert.severity]
            const Icon = config.icon
            return (
              <Card key={alert.id} className={cn("border-l-2 border-border/60 transition-all duration-200 hover:shadow-md", config.border, !alert.acknowledged && "bg-card")}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.bg)}><Icon className={cn("h-5 w-5", config.color)} /></div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2"><span className={cn("text-sm font-semibold text-foreground", !alert.acknowledged && "font-bold")}>{alert.title}</span><Badge variant="secondary" className="text-[10px]">{alert.category}</Badge></div>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{alert.message}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      {!alert.acknowledged && <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => acknowledge(alert.id)}><CheckCircle2 className="h-3 w-3" /> Acknowledge</Button>}
                      <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => dismiss(alert.id)}><X className="h-3 w-3" /> Dismiss</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}
