"use client"

import { useState } from "react"
import { User, Mail, Phone, MapPin, Calendar, Shield, Camera, Save, Edit3, Award, Pill } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const initialProfile = { name: "Dr. Priya Sharma", email: "priya.sharma@pharmagenie.io", phone: "+91 98765 11111", license: "PH-MH-2018-4521", specialization: "Clinical Pharmacy", experience: "8 years", facility: "Apollo Pharmacy, Sector 14", memberId: "PG-PH-1024", memberSince: "March 2022" }

export default function PharmacistProfile() {
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState(initialProfile)
  const [draft, setDraft] = useState(initialProfile)
  const handleSave = () => { setProfile(draft); setEditing(false) }
  const handleCancel = () => { setDraft(profile); setEditing(false) }

  return (
    <>
      <AppHeader title="My Profile" subtitle="Pharmacist profile information" />
      <div className="flex flex-col gap-6 p-8 animate-fade-in">
        <Card className="border-border/60">
          <CardContent className="flex flex-col items-center gap-6 p-8 sm:flex-row sm:items-start">
            <div className="relative">
              <Avatar className="h-24 w-24"><AvatarFallback className="bg-primary/10 text-2xl font-bold text-primary">PS</AvatarFallback></Avatar>
              <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"><Camera className="h-4 w-4" /></button>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2 sm:items-start">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-semibold">Licensed</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{profile.specialization} | {profile.experience}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Award className="h-3 w-3" /> License: {profile.license}</span>
                <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> ID: {profile.memberId}</span>
              </div>
            </div>
            <Button variant={editing ? "outline" : "default"} size="sm" className="gap-1.5" onClick={() => editing ? handleCancel() : setEditing(true)}>
              <Edit3 className="h-3.5 w-3.5" /> {editing ? "Cancel" : "Edit Profile"}
            </Button>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Contact Information</CardTitle></CardHeader>
            <CardContent className="flex flex-col gap-4">
              {[{ label: "Email", icon: Mail, key: "email" as const }, { label: "Phone", icon: Phone, key: "phone" as const }, { label: "Facility", icon: MapPin, key: "facility" as const }].map((field) => (
                <div key={field.key}>
                  <Label className="text-xs font-medium text-muted-foreground">{field.label}</Label>
                  {editing ? <Input value={draft[field.key]} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })} className="mt-1 h-9" /> : (
                    <div className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground"><field.icon className="h-4 w-4 text-muted-foreground" /> {profile[field.key]}</div>
                  )}
                  <Separator className="mt-4" />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardHeader className="pb-3"><CardTitle className="text-base font-bold text-foreground">Professional Details</CardTitle></CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div><Label className="text-xs font-medium text-muted-foreground">License Number</Label><div className="mt-1 flex items-center gap-2 font-mono text-sm font-semibold text-foreground"><Award className="h-4 w-4 text-primary" /> {profile.license}</div></div>
              <Separator />
              <div><Label className="text-xs font-medium text-muted-foreground">Specialization</Label><div className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground"><Pill className="h-4 w-4 text-muted-foreground" /> {profile.specialization}</div></div>
              <Separator />
              <div><Label className="text-xs font-medium text-muted-foreground">Experience</Label><div className="mt-1 text-sm font-medium text-foreground">{profile.experience}</div></div>
              <Separator />
              <div><Label className="text-xs font-medium text-muted-foreground">Member Since</Label><div className="mt-1 flex items-center gap-2 text-sm text-foreground"><Calendar className="h-4 w-4 text-muted-foreground" /> {profile.memberSince}</div></div>
            </CardContent>
          </Card>
        </div>
        {editing && <div className="flex justify-end gap-3"><Button variant="outline" onClick={handleCancel}>Cancel</Button><Button className="gap-1.5" onClick={handleSave}><Save className="h-4 w-4" /> Save Changes</Button></div>}
      </div>
    </>
  )
}
