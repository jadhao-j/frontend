"use client"

import { useState } from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Camera,
  Save,
  Edit3,
} from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const initialProfile = {
  name: "Demo User",
  email: "demo.user@pharmagenie.io",
  phone: "+91 98765 43210",
  address: "42, Sector 14, Gurgaon, Haryana 122001",
  dob: "March 15, 1990",
  bloodGroup: "B+",
  emergencyContact: "+91 98765 00000",
  memberId: "PG-USR-4210",
  memberSince: "January 2024",
}

export default function UserProfile() {
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState(initialProfile)
  const [draft, setDraft] = useState(initialProfile)

  const handleSave = () => {
    setProfile(draft)
    setEditing(false)
  }

  const handleCancel = () => {
    setDraft(profile)
    setEditing(false)
  }

  return (
    <>
      <AppHeader title="My Profile" subtitle="Manage your personal information" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        {/* Profile Header */}
        <Card className="border-border/60">
          <CardContent className="flex flex-col items-center gap-6 p-8 sm:flex-row sm:items-start">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-primary/10 text-2xl font-bold text-primary">DU</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2 sm:items-start">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20 text-xs font-semibold">Verified</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> Member ID: {profile.memberId}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Since {profile.memberSince}</span>
              </div>
            </div>
            <Button
              variant={editing ? "outline" : "default"}
              size="sm"
              className="gap-1.5"
              onClick={() => editing ? handleCancel() : setEditing(true)}
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editing ? "Cancel" : "Edit Profile"}
            </Button>
          </CardContent>
        </Card>

        {/* Details */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-foreground">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Full Name</Label>
                {editing ? (
                  <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="h-9" />
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <User className="h-4 w-4 text-muted-foreground" /> {profile.name}
                  </div>
                )}
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Email</Label>
                {editing ? (
                  <Input value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className="h-9" />
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Mail className="h-4 w-4 text-muted-foreground" /> {profile.email}
                  </div>
                )}
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Phone</Label>
                {editing ? (
                  <Input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} className="h-9" />
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Phone className="h-4 w-4 text-muted-foreground" /> {profile.phone}
                  </div>
                )}
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Address</Label>
                {editing ? (
                  <Input value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} className="h-9" />
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <MapPin className="h-4 w-4 text-muted-foreground" /> {profile.address}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-foreground">Medical Information</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Date of Birth</Label>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Calendar className="h-4 w-4 text-muted-foreground" /> {profile.dob}
                </div>
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Blood Group</Label>
                <Badge variant="secondary" className="w-fit bg-destructive/10 text-destructive text-sm font-bold">{profile.bloodGroup}</Badge>
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-medium text-muted-foreground">Emergency Contact</Label>
                {editing ? (
                  <Input value={draft.emergencyContact} onChange={(e) => setDraft({ ...draft, emergencyContact: e.target.value })} className="h-9" />
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Phone className="h-4 w-4 text-muted-foreground" /> {profile.emergencyContact}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {editing && (
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
            <Button className="gap-1.5" onClick={handleSave}>
              <Save className="h-4 w-4" /> Save Changes
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
