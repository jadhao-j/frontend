"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Pill,
  ClipboardList,
  Package,
  ShieldCheck,
  User,
  Bell,
  Heart,
  Settings,
  LogOut,
} from "lucide-react"
import { PharmaLogo } from "@/components/pharma-logo"
import { cn } from "@/lib/utils"

type NavSection = {
  label: string
  items: { href: string; icon: typeof LayoutDashboard; label: string }[]
}


const navByRole: Record<string, NavSection[]> = {
  user: [
    {
      label: "Overview",
      items: [
        { href: "/dashboard/user", icon: LayoutDashboard, label: "Dashboard" },
        { href: "/dashboard/user/orders", icon: Package, label: "My Orders" },
      ],
    },
    {
      label: "Health",
      items: [
        { href: "/dashboard/user/prescriptions", icon: ClipboardList, label: "Prescriptions" },
        { href: "/dashboard/user/health-records", icon: Heart, label: "Health Records" },
        { href: "/dashboard/user/notifications", icon: Bell, label: "Notifications" },
      ],
    },
    {
      label: "Account",
      items: [
        { href: "/dashboard/user/profile", icon: User, label: "Profile" },
        { href: "/dashboard/user/settings", icon: Settings, label: "Settings" },
      ],
    },
  ],
  pharmacist: [
    {
      label: "Overview",
      items: [
        { href: "/dashboard/pharmacist", icon: LayoutDashboard, label: "Dashboard" },
      ],
    },
    {
      label: "Pharmacy",
      items: [
        { href: "/dashboard/pharmacist/prescriptions", icon: Pill, label: "Prescriptions" },
        { href: "/dashboard/pharmacist/verification", icon: ClipboardList, label: "Verification Queue" },
        { href: "/dashboard/pharmacist/alerts", icon: Bell, label: "Alerts" },
      ],
    },
    {
      label: "Account",
      items: [
        { href: "/dashboard/pharmacist/profile", icon: User, label: "Profile" },
        { href: "/dashboard/pharmacist/settings", icon: Settings, label: "Settings" },
      ],
    },
  ],
  warehouse: [
    {
      label: "Overview",
      items: [
        { href: "/dashboard/warehouse", icon: LayoutDashboard, label: "Dashboard" },
      ],
    },
    {
      label: "Inventory",
      items: [
        { href: "/dashboard/warehouse/stock", icon: Package, label: "Stock Management" },
        { href: "/dashboard/warehouse/dispatch", icon: ClipboardList, label: "Dispatch Queue" },
        { href: "/dashboard/warehouse/alerts", icon: Bell, label: "Alerts" },
      ],
    },
    {
      label: "Account",
      items: [
        { href: "/dashboard/warehouse/profile", icon: User, label: "Profile" },
        { href: "/dashboard/warehouse/settings", icon: Settings, label: "Settings" },
      ],
    },
  ],
  admin: [
    {
      label: "Overview",
      items: [
        { href: "/dashboard/admin", icon: LayoutDashboard, label: "Dashboard" },
      ],
    },
    {
      label: "Management",
      items: [
        // point admin management links to admin-scoped pages so admin stays
        // within the admin console instead of being redirected to role dashboards
        { href: "/dashboard/admin/pharmacist", icon: Pill, label: "Pharmacist" },
        { href: "/dashboard/admin/warehouse", icon: Package, label: "Warehouse" },
        { href: "/dashboard/admin/access-control", icon: ShieldCheck, label: "Access Control" },
        { href: "/dashboard/admin/system-alerts", icon: Bell, label: "System Alerts" },
      ],
    },
    {
      label: "Account",
      items: [
        { href: "/dashboard/admin/profile", icon: User, label: "Profile" },
        { href: "/dashboard/admin/settings", icon: Settings, label: "Settings" },
      ],
    },
  ],
}

function getRoleFromPath(pathname: string): string {
  const segments = pathname.split("/")
  return segments[2] || "user"
}

export function AppSidebar() {
  const pathname = usePathname()
  const role = getRoleFromPath(pathname)
  const baseNav = navByRole[role] || navByRole.user

  // If the current route uses a different role name than the nav template
  // (e.g. `customer` vs `user`) rewrite the hrefs so links stay within
  // the active role's dashboard namespace.
  const navSections =
    role && role !== "user"
      ? baseNav.map((section) => ({
        ...section,
        items: section.items.map((item) => ({
          ...item,
          href: item.href.replace("/dashboard/user", `/dashboard/${role}`),
        })),
      }))
      : baseNav

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-sidebar-border bg-sidebar animate-slide-in-left">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <PharmaLogo size="sm" />
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-6">
        {navSections.map((section) => (
          <div key={section.label} className="flex flex-col gap-1">
            <span className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              {section.label}
            </span>
            {section.items.map((item) => {
              // treat a link as active when pathname equals the href or when
              // the current pathname is a nested route under the href
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className={cn("h-4.5 w-4.5", isActive && "text-primary")} />
                  {item.label}
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary animate-pulse-soft" />
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4.5 w-4.5" />
          Sign Out
        </Link>
      </div>
    </aside>
  )
}
