"use client"

import { cn } from "@/lib/utils"

export type ActivityStatus = "success" | "info" | "warning" | "error"

interface ActivityItemProps {
  title: string
  description: string
  time: string
  status: ActivityStatus
  delay?: number
}

const statusStyles: Record<ActivityStatus, { dot: string; bg: string }> = {
  success: { dot: "bg-success", bg: "bg-success/5 hover:bg-success/10" },
  info: { dot: "bg-primary", bg: "bg-primary/5 hover:bg-primary/10" },
  warning: { dot: "bg-warning", bg: "bg-warning/5 hover:bg-warning/10" },
  error: { dot: "bg-destructive", bg: "bg-destructive/5 hover:bg-destructive/10" },
}

export function ActivityItem({ title, description, time, status, delay = 0 }: ActivityItemProps) {
  const styles = statusStyles[status]
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg px-4 py-3 transition-all duration-200",
        styles.bg
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className={cn("h-2 w-2 shrink-0 rounded-full", styles.dot)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-foreground">{title}</span>
        <span className="truncate text-xs text-muted-foreground">{description}</span>
      </div>
      <span className="shrink-0 text-[11px] text-muted-foreground">{time}</span>
    </div>
  )
}
