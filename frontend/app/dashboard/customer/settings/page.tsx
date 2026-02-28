"use client"

import { useState } from "react"
import {
  Settings,
  Bell,
  Shield,
  Eye,
  Moon,
  Globe,
  Smartphone,
  Mail,
  Lock,
  Key,
  Trash2,
  Download,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function UserSettings() {
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifPush, setNotifPush] = useState(true)
  const [notifSms, setNotifSms] = useState(false)
  const [orderUpdates, setOrderUpdates] = useState(true)
  const [rxReminders, setRxReminders] = useState(true)
  const [promoEmails, setPromoEmails] = useState(false)
  const [twoFactor, setTwoFactor] = useState(true)
  const [biometric, setBiometric] = useState(false)

  return (
    <>
      <AppHeader title="Settings" subtitle="Manage your preferences and security" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Notifications */}
        <Card className="border-border/60">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-bold text-foreground">Notification Preferences</CardTitle>
            </div>
            <CardDescription>Choose how you receive updates and alerts</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Email Notifications</Label>
                <span className="text-xs text-muted-foreground">Receive updates via email</span>
              </div>
              <Switch checked={notifEmail} onCheckedChange={setNotifEmail} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Push Notifications</Label>
                <span className="text-xs text-muted-foreground">Browser and mobile push alerts</span>
              </div>
              <Switch checked={notifPush} onCheckedChange={setNotifPush} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">SMS Notifications</Label>
                <span className="text-xs text-muted-foreground">Text message alerts for urgent items</span>
              </div>
              <Switch checked={notifSms} onCheckedChange={setNotifSms} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Order Updates</Label>
                <span className="text-xs text-muted-foreground">Shipping and delivery notifications</span>
              </div>
              <Switch checked={orderUpdates} onCheckedChange={setOrderUpdates} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Prescription Reminders</Label>
                <span className="text-xs text-muted-foreground">Refill and medication reminders</span>
              </div>
              <Switch checked={rxReminders} onCheckedChange={setRxReminders} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Promotional Emails</Label>
                <span className="text-xs text-muted-foreground">Deals, offers, and loyalty rewards</span>
              </div>
              <Switch checked={promoEmails} onCheckedChange={setPromoEmails} />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="border-border/60">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-bold text-foreground">Security</CardTitle>
            </div>
            <CardDescription>Protect your account and data</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Two-Factor Authentication</Label>
                <span className="text-xs text-muted-foreground">Add an extra layer of security to your account</span>
              </div>
              <div className="flex items-center gap-3">
                {twoFactor && <Badge variant="secondary" className="bg-success/10 text-success text-[10px]">Enabled</Badge>}
                <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
              </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Biometric Login</Label>
                <span className="text-xs text-muted-foreground">Use fingerprint or face ID to sign in</span>
              </div>
              <Switch checked={biometric} onCheckedChange={setBiometric} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Change Password</Label>
                <span className="text-xs text-muted-foreground">Last changed 45 days ago</span>
              </div>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Lock className="h-3.5 w-3.5" /> Update
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Active Sessions</Label>
                <span className="text-xs text-muted-foreground">2 devices currently logged in</span>
              </div>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Eye className="h-3.5 w-3.5" /> Manage
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="border-border/60">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              <CardTitle className="text-base font-bold text-foreground">Preferences</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Language</Label>
                <span className="text-xs text-muted-foreground">Interface language preference</span>
              </div>
              <Select defaultValue="en">
                <SelectTrigger className="w-40 h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="ta">Tamil</SelectItem>
                  <SelectItem value="te">Telugu</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label className="text-sm font-medium text-foreground">Timezone</Label>
                <span className="text-xs text-muted-foreground">Display times in your timezone</span>
              </div>
              <Select defaultValue="ist">
                <SelectTrigger className="w-56 h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ist">IST (UTC+5:30)</SelectItem>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="est">EST (UTC-5)</SelectItem>
                  <SelectItem value="pst">PST (UTC-8)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-bold text-destructive">Danger Zone</CardTitle>
            <CardDescription>Irreversible and destructive actions</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Delete Account</span>
              <span className="text-xs text-muted-foreground">Permanently delete your account and all data</span>
            </div>
            <Button variant="outline" size="sm" className="gap-1.5 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-3.5 w-3.5" /> Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
