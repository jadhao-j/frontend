"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ShieldAlert, AlertTriangle, Info, XCircle } from "lucide-react"
import { DrugInteraction } from "@/lib/types"

interface InteractionWarningProps {
  interactions: DrugInteraction[]
  overallRisk: "safe" | "caution" | "warning" | "danger"
  recommendation?: string
}

const riskConfig = {
  safe: {
    icon: Info,
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/20",
    label: "Safe"
  },
  caution: {
    icon: Info,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    label: "Caution"
  },
  warning: {
    icon: AlertTriangle,
    color: "text-warning-foreground",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/20",
    label: "Warning"
  },
  danger: {
    icon: XCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/20",
    label: "Danger"
  }
}

const severityConfig = {
  low: { label: "Low", className: "bg-blue-100 text-blue-700 border-blue-200" },
  moderate: { label: "Moderate", className: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  high: { label: "High", className: "bg-orange-100 text-orange-700 border-orange-200" },
  severe: { label: "Severe", className: "bg-red-100 text-red-700 border-red-200" }
}

export function InteractionWarning({ interactions, overallRisk, recommendation }: InteractionWarningProps) {
  if (interactions.length === 0 && overallRisk === "safe") {
    return (
      <Alert className="border-success/20 bg-success/10">
        <Info className="h-4 w-4 text-success" />
        <AlertTitle className="text-success">No Interactions Detected</AlertTitle>
        <AlertDescription className="text-success/80">
          The medications in your cart are safe to take together.
        </AlertDescription>
      </Alert>
    )
  }

  const config = riskConfig[overallRisk]
  const Icon = config.icon

  return (
    <div className="space-y-3">
      <Alert className={`${config.borderColor} ${config.bgColor}`}>
        <Icon className={`h-5 w-5 ${config.color}`} />
        <AlertTitle className={config.color}>
          Drug Interaction {config.label}
        </AlertTitle>
        <AlertDescription className={`${config.color} opacity-90`}>
          {recommendation || `${interactions.length} potential interaction(s) detected between medications in your cart.`}
        </AlertDescription>
      </Alert>

      {interactions.length > 0 && (
        <div className="space-y-2">
          {interactions.map((interaction, idx) => {
            const severity = severityConfig[interaction.severity]
            return (
              <div
                key={idx}
                className="border rounded-lg p-4 space-y-2 bg-card hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <ShieldAlert className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="font-semibold text-sm capitalize">
                      {interaction.medicine1}
                    </span>
                    <span className="text-muted-foreground text-xs">+</span>
                    <span className="font-semibold text-sm capitalize">
                      {interaction.medicine2}
                    </span>
                  </div>
                  <Badge variant="outline" className={`${severity.className} text-[10px] font-bold shrink-0`}>
                    {severity.label}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {interaction.description}
                </p>
                
                {interaction.recommendation && (
                  <div className="bg-muted/50 rounded-md p-2 mt-2">
                    <p className="text-xs text-foreground">
                      <span className="font-semibold">Recommendation:</span> {interaction.recommendation}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
