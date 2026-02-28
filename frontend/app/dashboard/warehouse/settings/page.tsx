"use client"

import { useState } from "react"
import { Settings, Bell, Shield, Lock, Eye } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function WarehouseSettings() {
  const [stockAlerts, setStockAlerts] = useState(true)
  const [tempAlerts, setTempAlerts] = useState(true)
  const [dispatchNotifs, setDispatchNotifs] = useState(true)
  const [twoFactor, setTwoFactor] = useState(false)

  return (
    <>
      <AppHeader title="Settings" subtitle="Warehouse preferences and security" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Alert Preferences</CardTitle></div><CardDescription>Warehouse-specific notification settings</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Low Stock Alerts</Label><span className="text-xs text-muted-foreground">Notify when items fall below reorder point</span></div><Switch checked={stockAlerts} onCheckedChange={setStockAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Temperature Breach Alerts</Label><span className="text-xs text-muted-foreground">Cold chain monitoring notifications</span></div><Switch checked={tempAlerts} onCheckedChange={setTempAlerts} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Dispatch Notifications</Label><span className="text-xs text-muted-foreground">Updates on dispatch status changes</span></div><Switch checked={dispatchNotifs} onCheckedChange={setDispatchNotifs} /></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Security</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Two-Factor Authentication</Label><span className="text-xs text-muted-foreground">Extra security for warehouse access</span></div><div className="flex items-center gap-3">{twoFactor && <Badge variant="secondary" className="bg-success/10 text-success text-[10px]">Enabled</Badge>}<Switch checked={twoFactor} onCheckedChange={setTwoFactor} /></div></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Change Password</Label><span className="text-xs text-muted-foreground">Last changed 60 days ago</span></div><Button variant="outline" size="sm" className="gap-1.5 text-xs"><Lock className="h-3.5 w-3.5" /> Update</Button></div>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader className="pb-4"><div className="flex items-center gap-2"><Settings className="h-5 w-5 text-primary" /><CardTitle className="text-base font-bold text-foreground">Preferences</CardTitle></div></CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between"><div className="flex flex-col"><Label className="text-sm font-medium text-foreground">Default Inventory View</Label><span className="text-xs text-muted-foreground">Starting view for stock management</span></div>
              <Select defaultValue="all"><SelectTrigger className="w-48 h-9 text-sm"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Items</SelectItem><SelectItem value="critical">Critical Only</SelectItem><SelectItem value="low">Low Stock</SelectItem></SelectContent></Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
