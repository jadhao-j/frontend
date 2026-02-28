"use client"

import { useState } from "react"
import {
  AlertTriangle,
  Bell,
  Shield,
  Pill,
  Clock,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  Info,
  X,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type AlertSeverity = "critical" | "warning" | "info"
type AlertCategory = "interaction" | "expiry" | "recall" | "compliance" | "system"

interface Alert {
  id: string
  severity: AlertSeverity
  category: AlertCategory
  title: string
  message: string
  time: string
  acknowledged: boolean
}

const initialAlerts: Alert[] = [
  { id: "a1", severity: "critical", category: "interaction", title: "Drug Interaction Detected", message: "Warfarin and Aspirin co-prescribed for patient Priya Singh (RX-7839). High bleeding risk. Immediate pharmacist review required.", time: "5 min ago", acknowledged: false },
  { id: "a2", severity: "critical", category: "recall", title: "Medication Recall Notice", message: "Batch MFG-2025-1142 of Omeprazole 20mg has been recalled by the manufacturer due to elevated NDMA levels. Check current stock.", time: "30 min ago", acknowledged: false },
  { id: "a3", severity: "warning", category: "expiry", title: "Medications Nearing Expiry", message: "12 units of Cetirizine 10mg (Batch B-4421) expire within 30 days. Consider priority dispensing or return to warehouse.", time: "2h ago", acknowledged: false },
  { id: "a4", severity: "warning", category: "compliance", title: "Controlled Substance Log Overdue", message: "Monthly controlled substance audit report is due in 2 days. Ensure all Schedule II-V medications are reconciled.", time: "4h ago", acknowledged: false },
  { id: "a5", severity: "info", category: "system", title: "New Drug Formulary Update", message: "The hospital formulary has been updated. 3 new generics added, 2 brand-name medications removed. Review changes.", time: "6h ago", acknowledged: true },
  { id: "a6", severity: "info", category: "compliance", title: "Training Reminder", message: "Annual pharmacovigilance refresher training is due by March 15, 2026. Complete the module in the training portal.", time: "1d ago", acknowledged: true },
  { id: "a7", severity: "warning", category: "interaction", title: "Duplicate Therapy Alert", message: "Patient Sneha Reddy has active prescriptions for two antihistamines. Verify with prescribing physician.", time: "1d ago", acknowledged: true },
]

const severityConfig: Record<AlertSeverity, { icon: typeof AlertTriangle; color: string; bg: string; border: string }> = {
  critical: { icon: AlertOctagon, color: "text-destructive", bg: "bg-destructive/10", border: "border-l-destructive" },
  warning: { icon: AlertTriangle, color: "text-warning-foreground", bg: "bg-warning/10", border: "border-l-warning" },
  info: { icon: Info, color: "text-primary", bg: "bg-primary/10", border: "border-l-primary" },
}

export default function PharmacistAlerts() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [filter, setFilter] = useState<AlertSeverity | "all">("all")

  const acknowledge = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
  }

  const dismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }

  const filtered = alerts.filter((a) => filter === "all" || a.severity === filter)
  const unacknowledged = alerts.filter((a) => !a.acknowledged).length

  return (
    <>
      <AppHeader title="Alerts" subtitle={`${unacknowledged} unacknowledged alerts`} />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertOctagon className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.severity === "critical").length}</span>
                <span className="text-xs text-muted-foreground">Critical</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <AlertTriangle className="h-5 w-5 text-warning" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.severity === "warning").length}</span>
                <span className="text-xs text-muted-foreground">Warnings</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Info className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.severity === "info").length}</span>
                <span className="text-xs text-muted-foreground">Information</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{alerts.filter((a) => a.acknowledged).length}</span>
                <span className="text-xs text-muted-foreground">Acknowledged</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Filter */}
        <div className="flex gap-2">
          {(["all", "critical", "warning", "info"] as const).map((s) => (
            <Button
              key={s}
              variant={filter === s ? "default" : "outline"}
              size="sm"
              className="h-8 rounded-full px-3 text-xs font-medium capitalize transition-all duration-200"
              onClick={() => setFilter(s)}
            >
              {s}
            </Button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="flex flex-col gap-3">
          {filtered.map((alert) => {
            const config = severityConfig[alert.severity]
            const Icon = config.icon
            return (
              <Card key={alert.id} className={cn("border-l-2 border-border/60 transition-all duration-200 hover:shadow-md", config.border, !alert.acknowledged && "bg-card")}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.bg)}>
                    <Icon className={cn("h-5 w-5", config.color)} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={cn("text-sm font-semibold text-foreground", !alert.acknowledged && "font-bold")}>{alert.title}</span>
                        <Badge variant="secondary" className="text-[10px] capitalize">{alert.category}</Badge>
                      </div>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{alert.message}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      {!alert.acknowledged && (
                        <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => acknowledge(alert.id)}>
                          <CheckCircle2 className="h-3 w-3" /> Acknowledge
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => dismiss(alert.id)}>
                        <X className="h-3 w-3" /> Dismiss
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
          {filtered.length === 0 && (
            <Card className="border-border/60">
              <CardContent className="flex flex-col items-center gap-3 py-16">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle2 className="h-7 w-7 text-success" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">No alerts in this category</span>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
