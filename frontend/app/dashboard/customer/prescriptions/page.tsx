"use client"

import { useState } from "react"
import {
  Pill,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw,
  Calendar,
  User,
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

type RxStatus = "active" | "pending" | "expired" | "refill-needed"

interface Prescription {
  id: string
  medication: string
  dosage: string
  doctor: string
  prescribedDate: string
  expiryDate: string
  refillsLeft: number
  status: RxStatus
  instructions: string
}

const prescriptions: Prescription[] = [
  { id: "RX-4521", medication: "Metformin", dosage: "500mg twice daily", doctor: "Dr. Priya Sharma", prescribedDate: "Jan 15, 2026", expiryDate: "Jul 15, 2026", refillsLeft: 3, status: "active", instructions: "Take with meals. Do not skip doses. Monitor blood sugar regularly." },
  { id: "RX-4518", medication: "Lisinopril", dosage: "10mg once daily", doctor: "Dr. Rahul Gupta", prescribedDate: "Dec 10, 2025", expiryDate: "Jun 10, 2026", refillsLeft: 1, status: "refill-needed", instructions: "Take in the morning. Avoid potassium supplements. Monitor blood pressure." },
  { id: "RX-4510", medication: "Amoxicillin", dosage: "250mg three times daily", doctor: "Dr. Ananya Khan", prescribedDate: "Feb 20, 2026", expiryDate: "Mar 05, 2026", refillsLeft: 0, status: "pending", instructions: "Complete the full course. Take at evenly spaced intervals. Take with water." },
  { id: "RX-4505", medication: "Atorvastatin", dosage: "20mg once daily", doctor: "Dr. Vikram Rao", prescribedDate: "Nov 05, 2025", expiryDate: "May 05, 2026", refillsLeft: 5, status: "active", instructions: "Take in the evening. Avoid grapefruit juice. Regular liver function tests." },
  { id: "RX-4498", medication: "Cetirizine", dosage: "10mg once daily", doctor: "Dr. Sneha Patel", prescribedDate: "Aug 01, 2025", expiryDate: "Feb 01, 2026", refillsLeft: 0, status: "expired", instructions: "Take at bedtime. May cause drowsiness. Avoid alcohol." },
  { id: "RX-4490", medication: "Omeprazole", dosage: "20mg before breakfast", doctor: "Dr. Arjun Iyer", prescribedDate: "Jan 20, 2026", expiryDate: "Jul 20, 2026", refillsLeft: 4, status: "active", instructions: "Take 30 minutes before food. Do not crush or chew. Review after 8 weeks." },
]

const statusConfig: Record<RxStatus, { label: string; className: string; icon: typeof Pill }> = {
  active: { label: "Active", className: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  pending: { label: "Pending", className: "bg-warning/10 text-warning-foreground border-warning/20", icon: Clock },
  expired: { label: "Expired", className: "bg-muted text-muted-foreground border-border", icon: AlertTriangle },
  "refill-needed": { label: "Refill Needed", className: "bg-primary/10 text-primary border-primary/20", icon: RefreshCw },
}

export default function UserPrescriptions() {
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<RxStatus | "all">("all")
  const [selectedRx, setSelectedRx] = useState<Prescription | null>(null)

  const filtered = prescriptions.filter((rx) => {
    const matchSearch = rx.medication.toLowerCase().includes(search.toLowerCase()) || rx.doctor.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterStatus === "all" || rx.status === filterStatus
    return matchSearch && matchFilter
  })

  const statuses: { key: RxStatus | "all"; label: string; count: number }[] = [
    { key: "all", label: "All", count: prescriptions.length },
    { key: "active", label: "Active", count: prescriptions.filter((r) => r.status === "active").length },
    { key: "pending", label: "Pending", count: prescriptions.filter((r) => r.status === "pending").length },
    { key: "refill-needed", label: "Refill", count: prescriptions.filter((r) => r.status === "refill-needed").length },
    { key: "expired", label: "Expired", count: prescriptions.filter((r) => r.status === "expired").length },
  ]

  return (
    <>
      <AppHeader title="My Prescriptions" subtitle="View and manage your prescriptions" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary Cards */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{prescriptions.filter((r) => r.status === "active").length}</span>
                <span className="text-xs text-muted-foreground">Active</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{prescriptions.filter((r) => r.status === "pending").length}</span>
                <span className="text-xs text-muted-foreground">Pending</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <RefreshCw className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{prescriptions.filter((r) => r.status === "refill-needed").length}</span>
                <span className="text-xs text-muted-foreground">Refill Needed</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <AlertTriangle className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{prescriptions.filter((r) => r.status === "expired").length}</span>
                <span className="text-xs text-muted-foreground">Expired</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Filter + Search */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {statuses.map((s) => (
              <Button
                key={s.key}
                variant={filterStatus === s.key ? "default" : "outline"}
                size="sm"
                className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-200"
                onClick={() => setFilterStatus(s.key)}
              >
                {s.label}
                <Badge variant="secondary" className={cn("ml-0.5 h-4 min-w-4 rounded-full px-1 text-[10px]", filterStatus === s.key ? "bg-primary-foreground/20 text-primary-foreground" : "")}>
                  {s.count}
                </Badge>
              </Button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search medication or doctor..."
              className="h-9 w-full rounded-lg pl-9 text-sm sm:w-72"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        {/* Prescriptions Table */}
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rx ID</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Medication</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Doctor</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Prescribed</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Refills</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((rx) => {
                  const config = statusConfig[rx.status]
                  return (
                    <TableRow key={rx.id} className="group transition-colors hover:bg-muted/30">
                      <TableCell className="pl-6 font-mono text-xs font-semibold text-foreground">{rx.id}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-foreground">{rx.medication}</span>
                          <span className="text-xs text-muted-foreground">{rx.dosage}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{rx.doctor}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{rx.prescribedDate}</TableCell>
                      <TableCell>
                        <span className={cn("text-sm font-semibold", rx.refillsLeft <= 1 ? "text-destructive" : "text-foreground")}>{rx.refillsLeft}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={cn("text-[11px] font-semibold", config.className)}>{config.label}</Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground" onClick={() => setSelectedRx(rx)}>
                            <Eye className="h-3.5 w-3.5" /> View
                          </Button>
                          {rx.status === "refill-needed" && (
                            <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10 hover:text-primary">
                              <RefreshCw className="h-3.5 w-3.5" /> Refill
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">No prescriptions found matching your criteria.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedRx} onOpenChange={() => setSelectedRx(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Pill className="h-5 w-5 text-primary" />
              {selectedRx?.medication}
            </DialogTitle>
            <DialogDescription>{selectedRx?.dosage}</DialogDescription>
          </DialogHeader>
          {selectedRx && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Prescribed by</span>
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{selectedRx.doctor}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Rx ID</span>
                  <span className="font-mono text-sm font-semibold text-foreground">{selectedRx.id}</span>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Prescribed</span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{selectedRx.prescribedDate}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Expires</span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{selectedRx.expiryDate}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 p-3">
                <span className="text-[11px] font-medium uppercase text-muted-foreground">Instructions</span>
                <p className="text-sm leading-relaxed text-foreground">{selectedRx.instructions}</p>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className={cn("text-xs font-semibold", statusConfig[selectedRx.status].className)}>
                  {statusConfig[selectedRx.status].label}
                </Badge>
                <span className="text-xs text-muted-foreground">{selectedRx.refillsLeft} refills remaining</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
