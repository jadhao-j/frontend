"use client"

import { useState } from "react"
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  Gift,
  Pill,
  Truck,
  Clock,
  Check,
  Trash2,
  BellOff,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type NotifType = "order" | "prescription" | "alert" | "promo" | "system"

interface Notification {
  id: string
  type: NotifType
  title: string
  message: string
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  { id: "n1", type: "order", title: "Order #PG-4521 Delivered", message: "Your Metformin 500mg order has been successfully delivered to your address.", time: "2 hours ago", read: false },
  { id: "n2", type: "prescription", title: "Prescription Approved", message: "Dr. Sharma approved your prescription for Amoxicillin 250mg. You can now place an order.", time: "5 hours ago", read: false },
  { id: "n3", type: "alert", title: "Low Refill Alert", message: "Your Lisinopril 10mg prescription has only 1 refill remaining. Consider scheduling a doctor visit.", time: "1 day ago", read: false },
  { id: "n4", type: "promo", title: "Loyalty Reward Earned", message: "Congratulations! You earned 50 bonus loyalty points for your repeat purchase this month.", time: "2 days ago", read: true },
  { id: "n5", type: "system", title: "Profile Updated", message: "Your contact information has been successfully updated in the system.", time: "2 days ago", read: true },
  { id: "n6", type: "promo", title: "Price Drop: Cetirizine", message: "Cetirizine 10mg is now 15% off for loyalty members. Limited time offer!", time: "3 days ago", read: true },
  { id: "n7", type: "order", title: "Order #PG-4519 Shipped", message: "Your order containing Atorvastatin 20mg has been shipped and is on the way.", time: "3 days ago", read: true },
  { id: "n8", type: "alert", title: "Medication Interaction Warning", message: "A potential interaction has been detected between Metformin and your new supplement. Please consult your doctor.", time: "4 days ago", read: true },
  { id: "n9", type: "prescription", title: "Prescription Expiring Soon", message: "Your Cetirizine 10mg prescription expires in 7 days. Request a renewal from your doctor.", time: "5 days ago", read: true },
  { id: "n10", type: "system", title: "App Update Available", message: "A new version of PharmaGenie is available with improved prescription tracking features.", time: "1 week ago", read: true },
]

const typeConfig: Record<NotifType, { icon: typeof Bell; color: string; bg: string }> = {
  order: { icon: Truck, color: "text-primary", bg: "bg-primary/10" },
  prescription: { icon: Pill, color: "text-success", bg: "bg-success/10" },
  alert: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  promo: { icon: Gift, color: "text-accent", bg: "bg-accent/10" },
  system: { icon: Info, color: "text-muted-foreground", bg: "bg-muted" },
}

export default function UserNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [filter, setFilter] = useState<NotifType | "all" | "unread">("all")

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotif = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const filtered = notifications.filter((n) => {
    if (filter === "all") return true
    if (filter === "unread") return !n.read
    return n.type === filter
  })

  const filters: { key: NotifType | "all" | "unread"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "unread", label: "Unread" },
    { key: "order", label: "Orders" },
    { key: "prescription", label: "Prescriptions" },
    { key: "alert", label: "Alerts" },
    { key: "promo", label: "Promotions" },
  ]

  return (
    <>
      <AppHeader title="Notifications" subtitle={`${unreadCount} unread notifications`} />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Controls */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <Button
                key={f.key}
                variant={filter === f.key ? "default" : "outline"}
                size="sm"
                className="h-8 rounded-full px-3 text-xs font-medium transition-all duration-200"
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </Button>
            ))}
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={markAllRead}>
              <Check className="h-3.5 w-3.5" />
              Mark all read
            </Button>
          )}
        </section>

        {/* Notifications List */}
        <div className="flex flex-col gap-3">
          {filtered.map((notif) => {
            const config = typeConfig[notif.type]
            const Icon = config.icon
            return (
              <Card key={notif.id} className={cn("border-border/60 transition-all duration-200 hover:shadow-md", !notif.read && "border-l-2 border-l-primary bg-primary/[0.02]")}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.bg)}>
                    <Icon className={cn("h-5 w-5", config.color)} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className={cn("text-sm font-semibold text-foreground", !notif.read && "font-bold")}>{notif.title}</span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{notif.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{notif.message}</p>
                    <div className="mt-2 flex items-center gap-2">
                      {!notif.read && (
                        <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-primary hover:bg-primary/10" onClick={() => markAsRead(notif.id)}>
                          <Check className="h-3 w-3" /> Mark read
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => deleteNotif(notif.id)}>
                        <Trash2 className="h-3 w-3" /> Remove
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
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                  <BellOff className="h-7 w-7 text-muted-foreground" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">No notifications found</span>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
