"use client"

import { useState } from "react"
import {
  Shield,
  UserCheck,
  UserX,
  Search,
  Edit3,
  Trash2,
  Plus,
  Lock,
  Eye,
  CheckCircle2,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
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
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

type UserRole = "admin" | "pharmacist" | "warehouse" | "user"
type UserStatus = "active" | "suspended" | "pending"

interface ManagedUser {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  lastLogin: string
  twoFactor: boolean
  permissions: string[]
}

const initialUsers: ManagedUser[] = [
  { id: "USR-001", name: "Dr. Priya Sharma", email: "priya.sharma@pharmagenie.io", role: "pharmacist", status: "active", lastLogin: "2 min ago", twoFactor: true, permissions: ["prescriptions.approve", "prescriptions.reject", "inventory.view"] },
  { id: "USR-002", name: "Rahul Verma", email: "rahul.verma@pharmagenie.io", role: "warehouse", status: "active", lastLogin: "15 min ago", twoFactor: false, permissions: ["inventory.manage", "dispatch.manage", "receiving.manage"] },
  { id: "USR-003", name: "Ananya Patel", email: "ananya.patel@pharmagenie.io", role: "user", status: "active", lastLogin: "32 min ago", twoFactor: false, permissions: ["prescriptions.view", "orders.create", "profile.manage"] },
  { id: "USR-004", name: "Vikram Joshi", email: "vikram.joshi@pharmagenie.io", role: "admin", status: "active", lastLogin: "1h ago", twoFactor: true, permissions: ["all"] },
  { id: "USR-005", name: "Sneha Reddy", email: "sneha.reddy@pharmagenie.io", role: "user", status: "suspended", lastLogin: "3d ago", twoFactor: false, permissions: ["prescriptions.view", "orders.create"] },
  { id: "USR-006", name: "Arjun Mehta", email: "arjun.mehta@pharmagenie.io", role: "pharmacist", status: "active", lastLogin: "3h ago", twoFactor: true, permissions: ["prescriptions.approve", "prescriptions.reject", "inventory.view"] },
  { id: "USR-007", name: "Kavya Nair", email: "kavya.nair@pharmagenie.io", role: "user", status: "pending", lastLogin: "Never", twoFactor: false, permissions: ["prescriptions.view"] },
  { id: "USR-008", name: "Suresh Kumar", email: "suresh.kumar@pharmagenie.io", role: "warehouse", status: "active", lastLogin: "5h ago", twoFactor: false, permissions: ["inventory.view", "dispatch.manage"] },
]

const roleConfig: Record<UserRole, { label: string; className: string }> = {
  admin: { label: "Admin", className: "bg-destructive/10 text-destructive border-destructive/20" },
  pharmacist: { label: "Pharmacist", className: "bg-primary/10 text-primary border-primary/20" },
  warehouse: { label: "Warehouse", className: "bg-accent/10 text-accent border-accent/20" },
  user: { label: "User", className: "bg-muted text-muted-foreground" },
}

const statusMap: Record<UserStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-success/10 text-success border-success/20" },
  suspended: { label: "Suspended", className: "bg-destructive/10 text-destructive border-destructive/20" },
  pending: { label: "Pending", className: "bg-warning/10 text-warning-foreground border-warning/20" },
}

export default function AccessControl() {
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState("")
  const [filterRole, setFilterRole] = useState<UserRole | "all">("all")
  const [editUser, setEditUser] = useState<ManagedUser | null>(null)
  const [editRole, setEditRole] = useState<UserRole>("user")
  const [editStatus, setEditStatus] = useState<UserStatus>("active")

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole = filterRole === "all" || u.role === filterRole
    return matchSearch && matchRole
  })

  const openEdit = (user: ManagedUser) => {
    setEditUser(user)
    setEditRole(user.role)
    setEditStatus(user.status)
  }

  const saveEdit = () => {
    if (!editUser) return
    setUsers((prev) => prev.map((u) => u.id === editUser.id ? { ...u, role: editRole, status: editStatus } : u))
    setEditUser(null)
  }

  const toggleStatus = (id: string) => {
    setUsers((prev) => prev.map((u) => {
      if (u.id !== id) return u
      return { ...u, status: u.status === "active" ? "suspended" : "active" }
    }))
  }

  return (
    <>
      <AppHeader title="Access Control" subtitle="Manage user roles and permissions" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Summary */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(["admin", "pharmacist", "warehouse", "user"] as const).map((role) => (
            <Card key={role} className="border-border/60">
              <CardContent className="flex items-center gap-3 p-4">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", roleConfig[role].className.split(" ")[0])}>
                  <Shield className={cn("h-5 w-5", roleConfig[role].className.split(" ")[1])} />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-foreground">{users.filter((u) => u.role === role).length}</span>
                  <span className="text-xs capitalize text-muted-foreground">{roleConfig[role].label}s</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Filter */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["all", "admin", "pharmacist", "warehouse", "user"] as const).map((r) => (
              <Button key={r} variant={filterRole === r ? "default" : "outline"} size="sm" className="h-8 rounded-full px-3 text-xs font-medium capitalize" onClick={() => setFilterRole(r)}>{r}</Button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search users..." className="h-9 w-full rounded-lg pl-9 text-sm sm:w-72" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </section>

        {/* Users Table */}
        <Card className="border-border/60">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">User</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">2FA</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last Login</TableHead>
                  <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <TableRow key={user.id} className="group transition-colors hover:bg-muted/30">
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</div>
                        <div className="flex flex-col"><span className="text-sm font-medium text-foreground">{user.name}</span><span className="text-xs text-muted-foreground">{user.email}</span></div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary" className={cn("text-[10px] font-semibold", roleConfig[user.role].className)}>{roleConfig[user.role].label}</Badge></TableCell>
                    <TableCell><Badge variant="secondary" className={cn("text-[10px] font-semibold", statusMap[user.status].className)}>{statusMap[user.status].label}</Badge></TableCell>
                    <TableCell>{user.twoFactor ? <CheckCircle2 className="h-4 w-4 text-success" /> : <span className="text-xs text-muted-foreground">Off</span>}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{user.lastLogin}</TableCell>
                    <TableCell className="pr-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground" onClick={() => openEdit(user)}><Edit3 className="h-3.5 w-3.5" /> Edit</Button>
                        <Button size="sm" variant="ghost" className={cn("h-7 gap-1 px-2 text-xs", user.status === "active" ? "text-destructive hover:bg-destructive/10" : "text-success hover:bg-success/10")} onClick={() => toggleStatus(user.id)}>
                          {user.status === "active" ? <><UserX className="h-3.5 w-3.5" /> Suspend</> : <><UserCheck className="h-3.5 w-3.5" /> Activate</>}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editUser} onOpenChange={() => setEditUser(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle className="text-foreground">Edit User: {editUser?.name}</DialogTitle></DialogHeader>
          {editUser && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-2"><Label className="text-sm">Role</Label>
                <Select value={editRole} onValueChange={(v) => setEditRole(v as UserRole)}><SelectTrigger className="h-9"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="pharmacist">Pharmacist</SelectItem><SelectItem value="warehouse">Warehouse</SelectItem><SelectItem value="user">User</SelectItem></SelectContent></Select>
              </div>
              <div className="flex flex-col gap-2"><Label className="text-sm">Status</Label>
                <Select value={editStatus} onValueChange={(v) => setEditStatus(v as UserStatus)}><SelectTrigger className="h-9"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="suspended">Suspended</SelectItem><SelectItem value="pending">Pending</SelectItem></SelectContent></Select>
              </div>
              <div className="flex flex-col gap-2 rounded-lg border border-border/60 p-3"><span className="text-[11px] font-medium uppercase text-muted-foreground">Current Permissions</span>
                <div className="flex flex-wrap gap-1.5">{editUser.permissions.map((p) => <Badge key={p} variant="outline" className="text-[10px]">{p}</Badge>)}</div>
              </div>
              <Button onClick={saveEdit}>Save Changes</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
