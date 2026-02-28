"use client"

import { useState } from "react"
import {
  Pill,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Eye,
  FileText,
  User,
  Calendar,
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

type RxStatus = "pending" | "approved" | "rejected" | "flagged" | "dispensed"

interface Prescription {
  id: string
  patient: string
  age: number
  medication: string
  dosage: string
  doctor: string
  date: string
  status: RxStatus
  notes: string
  interactions: string[]
}

const allPrescriptions: Prescription[] = [
  { id: "RX-7841", patient: "Ananya Patel", age: 34, medication: "Amoxicillin 500mg", dosage: "3x daily for 7 days", doctor: "Dr. Sharma", date: "Today, 10:30 AM", status: "pending", notes: "Patient reports mild throat infection. No known allergies.", interactions: [] },
  { id: "RX-7840", patient: "Rahul Verma", age: 52, medication: "Metformin 850mg", dosage: "2x daily with meals", doctor: "Dr. Gupta", date: "Today, 09:15 AM", status: "pending", notes: "Type 2 diabetes management. Current HbA1c: 7.2%.", interactions: ["Alcohol may increase risk of lactic acidosis"] },
  { id: "RX-7839", patient: "Priya Singh", age: 45, medication: "Atorvastatin 20mg", dosage: "1x daily at bedtime", doctor: "Dr. Khan", date: "Today, 08:45 AM", status: "approved", notes: "Cholesterol management. LDL target: <100 mg/dL.", interactions: ["Grapefruit juice interaction"] },
  { id: "RX-7838", patient: "Vikram Joshi", age: 61, medication: "Lisinopril 10mg", dosage: "1x daily morning", doctor: "Dr. Rao", date: "Yesterday", status: "dispensed", notes: "Hypertension management. BP target: <130/80.", interactions: ["NSAIDs may reduce efficacy"] },
  { id: "RX-7837", patient: "Sneha Reddy", age: 28, medication: "Cetirizine 10mg", dosage: "1x daily at bedtime", doctor: "Dr. Patel", date: "Yesterday", status: "flagged", notes: "Seasonal allergies. Patient taking multiple antihistamines.", interactions: ["Concurrent use with other antihistamines detected"] },
  { id: "RX-7836", patient: "Arjun Mehta", age: 39, medication: "Omeprazole 20mg", dosage: "1x daily before breakfast", doctor: "Dr. Iyer", date: "Yesterday", status: "rejected", notes: "GERD management. Patient has been on PPIs for >1 year.", interactions: ["Long-term PPI use concerns"] },
  { id: "RX-7835", patient: "Kavya Nair", age: 55, medication: "Amlodipine 5mg", dosage: "1x daily", doctor: "Dr. Das", date: "2 days ago", status: "dispensed", notes: "Hypertension. Well-controlled on current dose.", interactions: [] },
  { id: "RX-7834", patient: "Suresh Kumar", age: 67, medication: "Aspirin 75mg", dosage: "1x daily after lunch", doctor: "Dr. Sharma", date: "2 days ago", status: "approved", notes: "Cardiac prophylaxis. History of MI.", interactions: ["Monitor with concurrent Lisinopril"] },
]

const statusConfig: Record<RxStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning/10 text-warning-foreground border-warning/20" },
  approved: { label: "Approved", className: "bg-success/10 text-success border-success/20" },
  rejected: { label: "Rejected", className: "bg-destructive/10 text-destructive border-destructive/20" },
  flagged: { label: "Flagged", className: "bg-primary/10 text-primary border-primary/20" },
  dispensed: { label: "Dispensed", className: "bg-accent/10 text-accent border-accent/20" },
}

export default function PharmacistPrescriptions() {
  const [data, setData] = useState(allPrescriptions)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<RxStatus | "all">("all")
  const [selectedRx, setSelectedRx] = useState<Prescription | null>(null)

  const handleAction = (id: string, action: RxStatus) => {
    setData((prev) => prev.map((rx) => (rx.id === id ? { ...rx, status: action } : rx)))
  }

  const filtered = data.filter((rx) => {
    const matchSearch = rx.patient.toLowerCase().includes(search.toLowerCase()) || rx.medication.toLowerCase().includes(search.toLowerCase()) || rx.id.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterStatus === "all" || rx.status === filterStatus
    return matchSearch && matchFilter
  })

  const statuses: { key: RxStatus | "all"; label: string; count: number }[] = [
    { key: "all", label: "All", count: data.length },
    { key: "pending", label: "Pending", count: data.filter((r) => r.status === "pending").length },
    { key: "approved", label: "Approved", count: data.filter((r) => r.status === "approved").length },
    { key: "dispensed", label: "Dispensed", count: data.filter((r) => r.status === "dispensed").length },
    { key: "flagged", label: "Flagged", count: data.filter((r) => r.status === "flagged").length },
    { key: "rejected", label: "Rejected", count: data.filter((r) => r.status === "rejected").length },
  ]

  return (
    <>
      <AppHeader title="Prescriptions" subtitle="Full prescription management system" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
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
              placeholder="Search patient, medication, or ID..."
              className="h-9 w-full rounded-lg pl-9 text-sm sm:w-80"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        {/* Table */}
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Patient</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Medication</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Doctor</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</TableHead>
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
                          <span className="text-sm font-medium text-foreground">{rx.patient}</span>
                          <span className="text-xs text-muted-foreground">Age: {rx.age}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm text-foreground">{rx.medication}</span>
                          <span className="text-xs text-muted-foreground">{rx.dosage}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{rx.doctor}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{rx.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={cn("text-[11px] font-semibold", config.className)}>
                          {config.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground" onClick={() => setSelectedRx(rx)}>
                            <Eye className="h-3.5 w-3.5" /> Detail
                          </Button>
                          {rx.status === "pending" && (
                            <>
                              <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-success hover:bg-success/10" onClick={() => handleAction(rx.id, "approved")}>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                              </Button>
                              <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-destructive hover:bg-destructive/10" onClick={() => handleAction(rx.id, "rejected")}>
                                <XCircle className="h-3.5 w-3.5" /> Reject
                              </Button>
                            </>
                          )}
                          {rx.status === "approved" && (
                            <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => handleAction(rx.id, "dispensed")}>
                              <Pill className="h-3.5 w-3.5" /> Dispense
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">No prescriptions found.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedRx} onOpenChange={() => setSelectedRx(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <FileText className="h-5 w-5 text-primary" />
              Prescription {selectedRx?.id}
            </DialogTitle>
            <DialogDescription>{selectedRx?.medication} - {selectedRx?.dosage}</DialogDescription>
          </DialogHeader>
          {selectedRx && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Patient</span>
                  <span className="text-sm font-medium text-foreground">{selectedRx.patient}, {selectedRx.age}y</span>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Doctor</span>
                  <span className="text-sm font-medium text-foreground">{selectedRx.doctor}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 p-3">
                <span className="text-[11px] font-medium uppercase text-muted-foreground">Clinical Notes</span>
                <p className="text-sm leading-relaxed text-foreground">{selectedRx.notes}</p>
              </div>
              {selectedRx.interactions.length > 0 && (
                <div className="flex flex-col gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-destructive">
                    <AlertTriangle className="h-3.5 w-3.5" /> Drug Interactions
                  </span>
                  {selectedRx.interactions.map((i) => (
                    <p key={i} className="text-sm text-foreground">{i}</p>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className={cn("text-xs font-semibold", statusConfig[selectedRx.status].className)}>
                  {statusConfig[selectedRx.status].label}
                </Badge>
                <span className="text-xs text-muted-foreground">{selectedRx.date}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
