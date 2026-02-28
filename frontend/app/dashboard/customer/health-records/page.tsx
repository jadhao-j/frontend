"use client"

import { useState } from "react"
import {
  Heart,
  Activity,
  Thermometer,
  Droplets,
  Scale,
  TrendingUp,
  TrendingDown,
  Calendar,
  FileText,
  Download,
  Eye,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const vitals = [
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Heart, status: "normal" as const, trend: "stable", color: "text-success" },
  { label: "Heart Rate", value: "72", unit: "bpm", icon: Activity, status: "normal" as const, trend: "down", color: "text-success" },
  { label: "Temperature", value: "98.6", unit: "F", icon: Thermometer, status: "normal" as const, trend: "stable", color: "text-success" },
  { label: "Blood Sugar", value: "110", unit: "mg/dL", icon: Droplets, status: "elevated" as const, trend: "up", color: "text-warning" },
  { label: "BMI", value: "24.2", unit: "kg/m2", icon: Scale, status: "normal" as const, trend: "stable", color: "text-success" },
  { label: "SpO2", value: "98", unit: "%", icon: Activity, status: "normal" as const, trend: "stable", color: "text-success" },
]

const statusStyles = {
  normal: "bg-success/10 text-success border-success/20",
  elevated: "bg-warning/10 text-warning-foreground border-warning/20",
  critical: "bg-destructive/10 text-destructive border-destructive/20",
}

interface HealthRecord {
  id: string
  type: string
  date: string
  doctor: string
  facility: string
  summary: string
  findings: string
}

const records: HealthRecord[] = [
  { id: "HR-201", type: "Annual Checkup", date: "Feb 10, 2026", doctor: "Dr. Priya Sharma", facility: "Apollo Clinic, Sector 14", summary: "Routine annual physical. All vitals normal.", findings: "Blood pressure 120/80 mmHg, heart rate 72 bpm. CBC, lipid panel, and metabolic panel all within normal ranges. Vitamin D slightly low at 28 ng/mL, supplementation recommended. BMI 24.2, within healthy range. Continue current medications." },
  { id: "HR-198", type: "Blood Work", date: "Jan 22, 2026", doctor: "Dr. Rahul Gupta", facility: "MedPlus Diagnostics", summary: "Comprehensive metabolic panel and CBC.", findings: "Fasting glucose 110 mg/dL (slightly elevated, monitor). HbA1c 5.8% (pre-diabetic range). Total cholesterol 195 mg/dL. LDL 120 mg/dL. HDL 55 mg/dL. Triglycerides 140 mg/dL. All within acceptable ranges. Continue Metformin and Atorvastatin." },
  { id: "HR-192", type: "Cardiology Visit", date: "Dec 15, 2025", doctor: "Dr. Vikram Rao", facility: "HeartCare Center", summary: "Follow-up for blood pressure management.", findings: "ECG normal sinus rhythm. Blood pressure well-controlled on Lisinopril 10mg. No signs of left ventricular hypertrophy. Continue current medication. Next follow-up in 6 months." },
  { id: "HR-185", type: "Dental Checkup", date: "Nov 20, 2025", doctor: "Dr. Kavya Nair", facility: "SmileCare Dental", summary: "Biannual dental examination and cleaning.", findings: "No cavities detected. Mild plaque buildup on lower molars, cleaned. Gum health good, no signs of gingivitis. Recommended fluoride toothpaste and flossing daily." },
  { id: "HR-178", type: "Eye Examination", date: "Oct 05, 2025", doctor: "Dr. Arjun Iyer", facility: "VisionPlus Eye Clinic", summary: "Annual eye exam with prescription update.", findings: "Visual acuity 20/25 both eyes. Mild myopia, prescription updated (-1.25 left, -1.50 right). No signs of diabetic retinopathy. Intraocular pressure normal at 16 mmHg. Next exam recommended in 12 months." },
]

const allergies = [
  { name: "Penicillin", severity: "High", reaction: "Anaphylaxis" },
  { name: "Sulfonamides", severity: "Moderate", reaction: "Skin rash" },
  { name: "Latex", severity: "Low", reaction: "Contact dermatitis" },
]

export default function HealthRecords() {
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null)

  return (
    <>
      <AppHeader title="Health Records" subtitle="Your medical history and vitals" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Vitals Grid */}
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Current Vitals</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {vitals.map((vital) => (
              <Card key={vital.label} className="group border-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", vital.status === "normal" ? "bg-success/10" : "bg-warning/10")}>
                    <vital.icon className={cn("h-5 w-5", vital.color)} />
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-foreground">{vital.value}</span>
                    <span className="text-[10px] text-muted-foreground">{vital.unit}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{vital.label}</span>
                  <Badge variant="secondary" className={cn("text-[10px]", statusStyles[vital.status])}>
                    {vital.trend === "up" && <TrendingUp className="mr-0.5 h-2.5 w-2.5" />}
                    {vital.trend === "down" && <TrendingDown className="mr-0.5 h-2.5 w-2.5" />}
                    {vital.status}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Allergies + Records */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {/* Allergies */}
          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-foreground">Known Allergies</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {allergies.map((allergy) => (
                <div key={allergy.name} className="flex items-center justify-between rounded-lg border border-border/40 p-3 transition-all duration-200 hover:border-border hover:bg-muted/30">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">{allergy.name}</span>
                    <span className="text-xs text-muted-foreground">{allergy.reaction}</span>
                  </div>
                  <Badge variant="secondary" className={cn("text-[10px] font-semibold",
                    allergy.severity === "High" ? "bg-destructive/10 text-destructive border-destructive/20" :
                    allergy.severity === "Moderate" ? "bg-warning/10 text-warning-foreground border-warning/20" :
                    "bg-muted text-muted-foreground"
                  )}>
                    {allergy.severity}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Medical Records */}
          <Card className="border-border/60 xl:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-bold text-foreground">Medical Records</CardTitle>
              <Badge variant="secondary" className="bg-primary/10 text-primary">{records.length} records</Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {records.map((record) => (
                <div key={record.id} className="group flex items-center justify-between rounded-lg border border-border/40 p-4 transition-all duration-200 hover:border-border hover:bg-muted/30">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground">{record.type}</span>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {record.date}
                        <span className="text-border">|</span>
                        {record.doctor}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="ghost" className="h-8 gap-1 px-2.5 text-xs text-muted-foreground hover:text-foreground" onClick={() => setSelectedRecord(record)}>
                      <Eye className="h-3.5 w-3.5" /> View
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Record Detail Dialog */}
      <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <FileText className="h-5 w-5 text-primary" />
              {selectedRecord?.type}
            </DialogTitle>
            <DialogDescription>{selectedRecord?.date} - {selectedRecord?.facility}</DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Doctor</span>
                  <span className="text-sm font-medium text-foreground">{selectedRecord.doctor}</span>
                </div>
                <div className="flex flex-col gap-1 rounded-lg border border-border/60 p-3">
                  <span className="text-[11px] font-medium uppercase text-muted-foreground">Record ID</span>
                  <span className="font-mono text-sm font-semibold text-foreground">{selectedRecord.id}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 p-3">
                <span className="text-[11px] font-medium uppercase text-muted-foreground">Summary</span>
                <p className="text-sm text-foreground">{selectedRecord.summary}</p>
              </div>
              <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 p-3">
                <span className="text-[11px] font-medium uppercase text-muted-foreground">Detailed Findings</span>
                <p className="text-sm leading-relaxed text-foreground">{selectedRecord.findings}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
