"use client"

import { useState } from "react"
import { AlertTriangle, AlertOctagon, Info, CheckCircle2, Server, Shield, Database, Wifi, X, Bell } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Severity = "critical" | "warning" | "info"
interface Alert { id: string; severity: Severity; title: string; message: string; time: string; acknowledged: boolean; source: string }

const initialAlerts: Alert[] = [
  { id: "sa1", severity: "critical", title: "Database Connection Pool Exhausted", message: "Primary database connection pool at 95% capacity. Read replicas are being used for overflow. Consider scaling up the database instance or optimizing queries.", time: "5 min ago", acknowledged: false, source: "Database" },
  { id: "sa2", severity: "critical", title: "Failed Login Attempts Spike", message: "48 failed login attempts detected from IP range 103.24.xx.xx in the last hour. Potential brute force attack. IP range has been temporarily blocked.", time: "20 min ago", acknowledged: false, source: "Security" },
  { id: "sa3", severity: "warning", title: "SSL Certificate Expiring", message: "SSL certificate for api.pharmagenie.io expires in 14 days. Auto-renewal is configured but please verify DNS records are correct.", time: "2h ago", acknowledged: false, source: "Infrastructure" },
  { id: "sa4", severity: "warning", title: "High Memory Usage on Worker Nodes", message: "Worker nodes cluster-wk-03 and cluster-wk-04 are at 82% memory utilization. Consider scaling horizontally if load continues to increase.", time: "4h ago", acknowledged: true, source: "Infrastructure" },
  { id: "sa5", severity: "info", title: "Backup Completed Successfully", message: "Full database backup completed at 03:00 AM IST. Backup size: 12.4 GB. Stored in cold storage tier S3. Retention: 90 days.", time: "8h ago", acknowledged: true, source: "Database" },
  { id: "sa6", severity: "info", title: "CDN Cache Purged", message: "Global CDN cache was purged for static assets after the frontend deployment v2.14.3. All edge nodes refreshed within 5 minutes.", time: "12h ago", acknowledged: true, source: "Infrastructure" },
  { id: "sa7", severity: "warning", title: "API Rate Limit Threshold", message: "External API partner 'MedSupply Co' is at 85% of their daily rate limit (8,500/10,000 requests). Notify partner if trend continues.", time: "1d ago", acknowledged: true, source: "API" },
  { id: "sa8", severity: "info", title: "New Admin User Created", message: "User Vikram Joshi (USR-004) was granted admin privileges by super admin. All admin actions are being audited.", time: "2d ago", acknowledged: true, source: "Security" },
]

const severityConfig: Record<Severity, { icon: typeof AlertTriangle; color: string; bg: string; border: string }> = {
  critical: { icon: AlertOctagon, color: "text-destructive", bg: "bg-destructive/10", border: "border-l-destructive" },
  warning: { icon: AlertTriangle, color: "text-warning-foreground", bg: "bg-warning/10", border: "border-l-warning" },
  info: { icon: Info, color: "text-primary", bg: "bg-primary/10", border: "border-l-primary" },
}

const sourceIcons: Record<string, typeof Server> = { Database, Security: Shield, Infrastructure: Server, API: Wifi }

export default function SystemAlerts() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [filter, setFilter] = useState<Severity | "all">("all")
  const acknowledge = (id: string) => setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
  const dismiss = (id: string) => setAlerts((prev) => prev.filter((a) => a.id !== id))
  const filtered = alerts.filter((a) => filter === "all" || a.severity === filter)

  return (
    <>
      <AppHeader title="System Alerts" subtitle={`${alerts.filter((a) => !a.acknowledged).length} unacknowledged alerts`} />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {([{ s: "critical" as const, icon: AlertOctagon, bg: "bg-destructive/10", c: "text-destructive" }, { s: "warning" as const, icon: AlertTriangle, bg: "bg-warning/10", c: "text-warning" }, { s: "info" as const, icon: Info, bg: "bg-primary/10", c: "text-primary" }]).map(({ s, icon: Icon, bg, c }) => (
            <Card key={s} className="border-border/60"><CardContent className="flex items-center gap-3 p-4"><div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", bg)}><Icon className={cn("h-5 w-5", c)} /></div><div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.severity === s).length}</span><span className="text-xs capitalize text-muted-foreground">{s}</span></div></CardContent></Card>
          ))}
          <Card className="border-border/60"><CardContent className="flex items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10"><CheckCircle2 className="h-5 w-5 text-success" /></div><div className="flex flex-col"><span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.acknowledged).length}</span><span className="text-xs text-muted-foreground">Resolved</span></div></CardContent></Card>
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
            const SourceIcon = sourceIcons[alert.source] || Bell
            return (
              <Card key={alert.id} className={cn("border-l-2 border-border/60 transition-all duration-200 hover:shadow-md", config.border, !alert.acknowledged && "bg-card")}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.bg)}><Icon className={cn("h-5 w-5", config.color)} /></div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={cn("text-sm font-semibold text-foreground", !alert.acknowledged && "font-bold")}>{alert.title}</span>
                        <Badge variant="outline" className="gap-1 text-[10px]"><SourceIcon className="h-2.5 w-2.5" />{alert.source}</Badge>
                      </div>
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
