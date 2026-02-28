"use client"

import { useState } from "react"
import { Settings, Bell, Shield, Lock, Eye, Trash2 } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PharmacistSettings() {
  const [rxAlerts, setRxAlerts] = useState(true)
  const [interactionAlerts, setInteractionAlerts] = useState(true)
  const [emailDigest, setEmailDigest] = useState(true)
  const [twoFactor, setTwoFactor] = useState(true)

  return (
    <>
      <AppHeader title="Settings" subtitle="Pharmacist preferences and security" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Alert Preferences</CardTitle></div><CardDescription>Configure pharmacist-specific alerts</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Prescription Alerts</Label><span className="text-xs text-muted-foreground">New prescriptions requiring review</span></div><Switch checked={rxAlerts} onCheckedChange={setRxAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Drug Interaction Alerts</Label><span className="text-xs text-muted-foreground">Critical drug interaction notifications</span></div><Switch checked={interactionAlerts} onCheckedChange={setInteractionAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Daily Email Digest</Label><span className="text-xs text-muted-foreground">Summary of daily pharmacy activities</span></div><Switch checked={emailDigest} onCheckedChange={setEmailDigest} /></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Security</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Two-Factor Authentication</Label><span className="text-xs text-muted-foreground">Required for controlled substance access</span></div><div className="flex items-center gap-3">{twoFactor && <Badge variant="secondary" className="bg-success/10 text-success text-[10px]">Enabled</Badge>}<Switch checked={twoFactor} onCheckedChange={setTwoFactor} /></div></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Change Password</Label><span className="text-xs text-muted-foreground">Last changed 30 days ago</span></div><Button variant="outline" size="sm" className="gap-1.5 text-xs"><Lock className="h-3.5 w-3.5" /> Update</Button></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Session Management</Label><span className="text-xs text-muted-foreground">1 active session</span></div><Button variant="outline" size="sm" className="gap-1.5 text-xs"><Eye className="h-3.5 w-3.5" /> View</Button></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Settings className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Preferences</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Default View</Label><span className="text-xs text-muted-foreground">Starting page after login</span></div>
              <Select defaultValue="dashboard"><SelectTrigger className="w-48 h-9 text-sm"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="dashboard">Dashboard</SelectItem><SelectItem value="queue">Verification Queue</SelectItem><SelectItem value="prescriptions">Prescriptions</SelectItem></SelectContent></Select>
            </div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Prescription Sort Order</Label><span className="text-xs text-muted-foreground">Default sort for prescription lists</span></div>
              <Select defaultValue="newest"><SelectTrigger className="w-48 h-9 text-sm"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="newest">Newest First</SelectItem><SelectItem value="urgent">Urgency</SelectItem><SelectItem value="patient">Patient Name</SelectItem></SelectContent></Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
