"use client"

import { Pill } from "lucide-react"

export function PharmaLogo({ size = "default" }: { size?: "sm" | "default" | "lg" }) {
  const sizeClasses = {
    sm: "h-7 w-7",
    default: "h-9 w-9",
    lg: "h-12 w-12",
  }
  const textClasses = {
    sm: "text-lg",
    default: "text-xl",
    lg: "text-3xl",
  }
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${sizeClasses[size]} flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md`}
      >
        <Pill className={size === "lg" ? "h-6 w-6" : size === "sm" ? "h-3.5 w-3.5" : "h-4.5 w-4.5"} />
      </div>
      <span className={`${textClasses[size]} font-bold tracking-tight text-foreground`}>
        Pharma<span className="text-primary">Genie</span>
      </span>
    </div>
  )
}
