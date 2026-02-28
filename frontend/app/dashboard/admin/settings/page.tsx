"use client"

import { useState } from "react"
import { Settings, Bell, Shield, Lock, Eye, Server } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminSettings() {
  const [systemAlerts, setSystemAlerts] = useState(true)
  const [securityAlerts, setSecurityAlerts] = useState(true)
  const [auditLog, setAuditLog] = useState(true)
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [twoFactor, setTwoFactor] = useState(true)

  return (
    <>
      <AppHeader title="Settings" subtitle="Platform administration settings" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">System Notifications</CardTitle></div><CardDescription>Platform-wide alert configuration</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">System Health Alerts</Label><span className="text-xs text-muted-foreground">Database, API, and infrastructure alerts</span></div><Switch checked={systemAlerts} onCheckedChange={setSystemAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Security Alerts</Label><span className="text-xs text-muted-foreground">Failed logins, suspicious activity, SSL expiry</span></div><Switch checked={securityAlerts} onCheckedChange={setSecurityAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Audit Logging</Label><span className="text-xs text-muted-foreground">Log all admin actions for compliance</span></div><div className="flex items-center gap-3"><Badge variant="secondary" className="bg-success/10 text-success text-[10px]">Required</Badge><Switch checked={auditLog} onCheckedChange={setAuditLog} /></div></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Security</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Two-Factor Authentication</Label><span className="text-xs text-muted-foreground">Mandatory for admin accounts</span></div><div className="flex items-center gap-3"><Badge variant="secondary" className="bg-success/10 text-success text-[10px]">Enforced</Badge><Switch checked={twoFactor} onCheckedChange={setTwoFactor} /></div></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Change Password</Label><span className="text-xs text-muted-foreground">Last changed 15 days ago</span></div><Button variant="outline" size="sm" className="gap-1.5 text-xs"><Lock className="h-3.5 w-3.5" /> Update</Button></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Active Sessions</Label><span className="text-xs text-muted-foreground">3 devices currently logged in</span></div><Button variant="outline" size="sm" className="gap-1.5 text-xs"><Eye className="h-3.5 w-3.5" /> Manage</Button></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Server className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Platform</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Maintenance Mode</Label><span className="text-xs text-muted-foreground">Disable access for non-admin users</span></div><div className="flex items-center gap-3">{maintenanceMode && <Badge variant="secondary" className="bg-destructive/10 text-destructive text-[10px]">Active</Badge>}<Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} /></div></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Data Retention</Label><span className="text-xs text-muted-foreground">How long to keep audit logs</span></div>
              <Select defaultValue="90"><SelectTrigger className="w-40 h-9 text-sm"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="30">30 Days</SelectItem><SelectItem value="90">90 Days</SelectItem><SelectItem value="180">180 Days</SelectItem><SelectItem value="365">1 Year</SelectItem></SelectContent></Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
