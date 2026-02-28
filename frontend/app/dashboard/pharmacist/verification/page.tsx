"use client"

import { useState } from "react"
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  User,
  Pill,
  Shield,
  FileWarning,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface VerificationItem {
  id: string
  patient: string
  medication: string
  dosage: string
  doctor: string
  urgency: "routine" | "urgent" | "critical"
  checks: { label: string; passed: boolean | null }[]
  submittedAt: string
  status: "in-review" | "verified" | "rejected"
}

const initialItems: VerificationItem[] = [
  {
    id: "VQ-301",
    patient: "Ananya Patel",
    medication: "Amoxicillin 500mg",
    dosage: "3x daily, 7 days",
    doctor: "Dr. Sharma",
    urgency: "routine",
    checks: [
      { label: "Prescription authenticity", passed: true },
      { label: "Dosage verification", passed: true },
      { label: "Drug interaction check", passed: true },
      { label: "Patient allergy screen", passed: null },
    ],
    submittedAt: "10 min ago",
    status: "in-review",
  },
  {
    id: "VQ-300",
    patient: "Rahul Verma",
    medication: "Morphine 15mg",
    dosage: "As needed, max 4x daily",
    doctor: "Dr. Gupta",
    urgency: "critical",
    checks: [
      { label: "Prescription authenticity", passed: true },
      { label: "Controlled substance license", passed: true },
      { label: "Dosage verification", passed: null },
      { label: "Patient history review", passed: null },
    ],
    submittedAt: "25 min ago",
    status: "in-review",
  },
  {
    id: "VQ-299",
    patient: "Priya Singh",
    medication: "Warfarin 5mg",
    dosage: "1x daily",
    doctor: "Dr. Khan",
    urgency: "urgent",
    checks: [
      { label: "Prescription authenticity", passed: true },
      { label: "INR level check", passed: false },
      { label: "Drug interaction check", passed: true },
      { label: "Dosage verification", passed: true },
    ],
    submittedAt: "45 min ago",
    status: "in-review",
  },
  {
    id: "VQ-298",
    patient: "Vikram Joshi",
    medication: "Amlodipine 5mg",
    dosage: "1x daily morning",
    doctor: "Dr. Rao",
    urgency: "routine",
    checks: [
      { label: "Prescription authenticity", passed: true },
      { label: "Dosage verification", passed: true },
      { label: "Drug interaction check", passed: true },
      { label: "Patient allergy screen", passed: true },
    ],
    submittedAt: "1h ago",
    status: "verified",
  },
  {
    id: "VQ-297",
    patient: "Sneha Reddy",
    medication: "Diazepam 5mg",
    dosage: "1x daily at bedtime",
    doctor: "Dr. Patel",
    urgency: "critical",
    checks: [
      { label: "Prescription authenticity", passed: true },
      { label: "Controlled substance license", passed: true },
      { label: "Dosage verification", passed: true },
      { label: "Patient dependency history", passed: false },
    ],
    submittedAt: "2h ago",
    status: "rejected",
  },
]

const urgencyConfig = {
  routine: { label: "Routine", className: "bg-muted text-muted-foreground" },
  urgent: { label: "Urgent", className: "bg-warning/10 text-warning-foreground border-warning/20" },
  critical: { label: "Critical", className: "bg-destructive/10 text-destructive border-destructive/20" },
}

export default function VerificationQueue() {
  const [items, setItems] = useState(initialItems)

  const handleVerify = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "verified" as const } : item)))
  }

  const handleReject = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "rejected" as const } : item)))
  }

  const inReview = items.filter((i) => i.status === "in-review")
  const completed = items.filter((i) => i.status !== "in-review")

  return (
    <>
      <AppHeader title="Verification Queue" subtitle="Review and verify prescriptions before dispensing" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary */}
        <section className="grid grid-cols-3 gap-4">
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{inReview.length}</span>
                <span className="text-xs text-muted-foreground">Awaiting Review</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{items.filter((i) => i.status === "verified").length}</span>
                <span className="text-xs text-muted-foreground">Verified Today</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">{items.filter((i) => i.status === "rejected").length}</span>
                <span className="text-xs text-muted-foreground">Rejected</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* In Review */}
        {inReview.length > 0 && (
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Pending Verification</h2>
            <div className="flex flex-col gap-4">
              {inReview.map((item) => {
                const passedCount = item.checks.filter((c) => c.passed === true).length
                const totalChecks = item.checks.length
                const pct = Math.round((passedCount / totalChecks) * 100)
                const hasFailed = item.checks.some((c) => c.passed === false)
                return (
                  <Card key={item.id} className={cn("border-border/60 transition-all duration-200 hover:shadow-md", item.urgency === "critical" && "border-l-2 border-l-destructive")}>
                    <CardContent className="p-5">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                              <ClipboardCheck className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-semibold text-muted-foreground">{item.id}</span>
                                <Badge variant="secondary" className={cn("text-[10px] font-semibold", urgencyConfig[item.urgency].className)}>
                                  {urgencyConfig[item.urgency].label}
                                </Badge>
                              </div>
                              <span className="text-sm font-semibold text-foreground">{item.patient} - {item.medication}</span>
                              <span className="text-xs text-muted-foreground">{item.dosage} | {item.doctor} | {item.submittedAt}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="h-8 gap-1.5 text-xs" onClick={() => handleVerify(item.id)} disabled={hasFailed}>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Verify
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 gap-1.5 border-destructive/30 text-xs text-destructive hover:bg-destructive/10" onClick={() => handleReject(item.id)}>
                              <XCircle className="h-3.5 w-3.5" /> Reject
                            </Button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Verification Progress</span>
                            <span className="font-semibold text-foreground">{passedCount}/{totalChecks} checks</span>
                          </div>
                          <Progress value={pct} className={cn("h-1.5", hasFailed && "[&>div]:bg-destructive")} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {item.checks.map((check) => (
                            <div key={check.label} className={cn("flex items-center gap-2 rounded-lg border p-2.5 text-xs transition-all",
                              check.passed === true && "border-success/20 bg-success/5",
                              check.passed === false && "border-destructive/20 bg-destructive/5",
                              check.passed === null && "border-border/40 bg-muted/30"
                            )}>
                              {check.passed === true && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />}
                              {check.passed === false && <XCircle className="h-3.5 w-3.5 shrink-0 text-destructive" />}
                              {check.passed === null && <Clock className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
                              <span className="text-foreground">{check.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </section>
        )}

        {/* Completed */}
        {completed.length > 0 && (
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Completed</h2>
            <div className="flex flex-col gap-3">
              {completed.map((item) => (
                <Card key={item.id} className="border-border/60">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      {item.status === "verified" ? (
                        <CheckCircle2 className="h-5 w-5 text-success" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">{item.patient} - {item.medication}</span>
                        <span className="text-xs text-muted-foreground">{item.id} | {item.doctor}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className={cn("text-[10px] font-semibold", item.status === "verified" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>
                      {item.status === "verified" ? "Verified" : "Rejected"}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
