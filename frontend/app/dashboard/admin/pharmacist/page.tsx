"use client"

import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, CheckCircle2, XCircle, Search } from "lucide-react"

const pharmacists = [
  { id: "PH-1024", name: "Dr. Priya Sharma", facility: "Apollo Pharmacy", status: "active" },
  { id: "PH-1025", name: "Dr. Ananya Khan", facility: "MedPlus", status: "suspended" },
  { id: "PH-1026", name: "Dr. Rakesh Mehta", facility: "City Pharmacy", status: "active" },
]

export default function AdminPharmacistManagement() {
  return (
    <>
      <AppHeader title="Pharmacist Management" subtitle="Manage pharmacist accounts and permissions" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-border/60">
            <CardHeader className="pb-3"><div className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /><CardTitle className="text-base font-bold text-foreground">Pharmacists</CardTitle></div></CardHeader>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Total registered</div>
                <div className="text-lg font-semibold text-foreground">{pharmacists.length}</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Pending Actions</CardTitle></CardHeader>
            <CardContent className="p-4"><div className="text-sm text-muted-foreground">No pending admin actions</div></CardContent>
          </Card>
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Active Alerts</CardTitle></CardHeader>
            <CardContent className="p-4"><Badge variant="secondary">0 critical</Badge></CardContent>
          </Card>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Pharmacist Directory</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input className="h-9 w-64 rounded-lg border bg-transparent px-9 text-sm" placeholder="Search by name or id..." />
            </div>
          </div>

          <Card className="border-border/60">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Facility</TableHead>
                    <TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pharmacists.map((p) => (
                    <TableRow key={p.id} className="group transition-colors hover:bg-muted/30">
                      <TableCell className="pl-6 font-mono text-xs font-semibold text-foreground">{p.id}</TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{p.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.facility}</TableCell>
                      <TableCell className="pr-6 text-right">
                        {p.status === "active" ? (
                          <Badge variant="secondary" className="bg-success/10 text-success">Active</Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-destructive/10 text-destructive">{p.status}</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  )
}
