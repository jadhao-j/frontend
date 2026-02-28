
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  User,
  Pill,
  Package,
  ArrowRight,
  Lock,
  Mail,
  Activity,
  Dna,
  ShieldCheck,
  Stethoscope,
  Network
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PharmaLogo } from "@/components/pharma-logo"
import { cn } from "@/lib/utils"

const roles = [
  { id: "customer", label: "Customer", icon: User, path: "/dashboard/customer" },
  { id: "pharmacist", label: "Pharmacist", icon: Pill, path: "/dashboard/pharmacist" },
  { id: "admin", label: "Admin", icon: ShieldCheck, path: "/dashboard/admin" },
  { id: "warehouse", label: "Warehouse", icon: Package, path: "/dashboard/warehouse" },
] as const

const activeRoleColors: Record<string, string> = {
  customer: "from-blue-500 to-blue-400 hover:from-blue-600 hover:to-blue-500 shadow-blue-500/25",
  pharmacist: "from-emerald-500 to-teal-400 hover:from-emerald-600 hover:to-teal-500 shadow-emerald-500/25",
  admin: "from-indigo-500 to-indigo-400 hover:from-indigo-600 hover:to-indigo-500 shadow-indigo-500/25",
  warehouse: "from-purple-500 to-fuchsia-400 hover:from-purple-600 hover:to-fuchsia-500 shadow-purple-500/25",
}

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<string>("customer")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      const token = `mock-jwt-token-for-${selectedRole}`
      localStorage.setItem("pharmagenie_token", token)
      const role = roles.find((r) => r.id === selectedRole)
      await new Promise(resolve => setTimeout(resolve, 800))
      router.push(role?.path ?? "/dashboard/customer")
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  const roleColorClass = activeRoleColors[selectedRole] || activeRoleColors.customer

  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-800 font-sans selection:bg-blue-100">

      {/* Soft, bright pharmacy background image */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/bg-pharma.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />

      {/* Professional gradient overlay - darker left (text area), lighter right (image visible) */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.65) 40%, rgba(15, 23, 42, 0.25) 70%, rgba(15, 23, 42, 0.15) 100%)"
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 flex w-full flex-col lg:flex-row items-center justify-center lg:justify-between max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-0 min-h-screen gap-12">

        {/* Left Section: Hero */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 max-w-2xl mt-8 lg:mt-0">
          <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm border border-blue-200/50 px-4 py-2 rounded-full shadow-lg mb-2 text-blue-700">
            <Network className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold tracking-wide uppercase">Next-Generation Platform</span>
          </div>

          <h1
            className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] cursor-default"
            style={{
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.3), 0 4px 20px rgba(0, 0, 0, 0.2), 0 0 40px rgba(0, 0, 0, 0.1)"
            }}
          >
            <span className="inline-block opacity-0 animate-word-drop hover:-translate-y-2 hover:text-blue-300 transition-all duration-300" style={{ animationDelay: '100ms' }}>Smarter</span>{' '}
            <span className="inline-block opacity-0 animate-word-drop hover:-translate-y-2 hover:text-emerald-300 transition-all duration-300" style={{ animationDelay: '300ms' }}>Pharmacy.</span><br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-emerald-300 to-blue-300 bg-[length:200%_auto] inline-block mt-2 opacity-0 animate-word-drop hover:scale-105 transition-transform duration-500 origin-left" style={{ animationDelay: '500ms', textShadow: "0 2px 15px rgba(59, 130, 246, 0.5), 0 4px 30px rgba(16, 185, 129, 0.3)" }}>Powered by AI.</span>
          </h1>

          <p 
            className="text-lg lg:text-xl text-white leading-relaxed font-semibold max-w-xl"
            style={{
              textShadow: "0 1px 8px rgba(0, 0, 0, 0.4), 0 2px 16px rgba(0, 0, 0, 0.3)"
            }}
          >
            Prescription validation, inventory intelligence, and refill prediction — all in one seamlessly integrated system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 w-full sm:w-auto">
            <Button
              size="lg"
              onClick={() => document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white/95 backdrop-blur-sm text-slate-900 hover:bg-white hover:shadow-xl shadow-lg transition-all duration-300 rounded-xl px-8 text-base h-14 border border-white/50"
            >
              <Stethoscope className="w-5 h-5 mr-2 text-blue-600" />
              Explore the System
            </Button>
          </div>
        </div>

        {/* Right Section: Light Glassmorphism Login Card */}
        <div id="login-card" className="w-full max-w-md lg:w-[450px] shrink-0">
          <div className="relative group transition-all duration-500">
            {/* Ambient Card Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400/40 to-emerald-400/40 rounded-[2rem] blur-xl opacity-70"></div>

            <Card className="relative bg-white/95 backdrop-blur-xl border border-white/70 shadow-2xl shadow-black/20 rounded-[2rem] overflow-hidden">
              <CardContent className="flex flex-col gap-6 p-8">
                <div className="flex flex-col items-center gap-2 mb-2">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-emerald-50 flex items-center justify-center shadow-inner border border-blue-100 mb-2">
                    <Pill className="text-blue-500 w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Sign In</h2>
                  <p className="text-sm text-slate-500 text-center">Access the PharmaGenie network</p>
                </div>

                {/* Role Selector */}
                <div className="flex flex-wrap gap-2 justify-center bg-slate-50/50 p-1.5 rounded-2xl border border-slate-100">
                  {roles.map((role) => {
                    const isSelected = selectedRole === role.id
                    return (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-xl py-3 px-2 flex-1 min-w-[70px] transition-all duration-300 relative overflow-hidden",
                          isSelected
                            ? "bg-white text-slate-900 shadow-sm border border-slate-200 ring-1 ring-black/5 scale-105"
                            : "text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 border border-transparent"
                        )}
                      >
                        <role.icon className={cn("h-5 w-5 transition-colors", isSelected ? "text-blue-500" : "opacity-60")} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">{role.label}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Form Inputs */}
                <div className="flex flex-col gap-5">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                      <Input
                        type="email"
                        placeholder="you@pharmagenie.ai"
                        className="h-12 pl-10 bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all rounded-xl shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Password</Label>
                      <a href="#" className="text-xs text-blue-500 hover:text-blue-600 font-medium transition-colors">Forgot?</a>
                    </div>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="h-12 pl-10 bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all rounded-xl shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className={cn(
                    "h-12 w-full gap-2 rounded-xl text-sm font-bold text-white transition-all duration-500 border-0 mt-2 bg-gradient-to-r shadow-lg hover:-translate-y-0.5",
                    roleColorClass
                  )}
                >
                  {isLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <>
                      Enter Dashboard
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>

              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* About Section (Scroll Target) */}
      <div id="about-section" className="relative z-10 w-full bg-white py-24 sm:py-32 border-t border-slate-100 mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-16">

          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
            <Badge variant="outline" className="border-blue-200 text-blue-600 bg-blue-50 py-1.5 px-4 h-auto shadow-sm w-fit">
              Next-Gen Precision
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Smarter Care at Scale
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed font-light">
              PharmaGenie merges hyper-accurate inventory robotics with predictive AI diagnosis matching. Whether you're a patient navigating safe medications, or a warehouse fulfilling orders, our platform syncs your world instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform border border-blue-100">
                  <Network className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Neural Search Engine</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Scan thousands of verified medical records to uncover critical safety warnings, potential clashes, and real-time stock limits before issuing an order.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform border border-emerald-100">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Pharmacist Validation</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  High-risk prescriptions are automatically intercepted. Pharmacists deploy secure digital approvals via one-click encrypted dashboards instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform border border-indigo-100">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Automated Fulfillment</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Approved pipelines feed directly into the warehouse nexus. Track inventory thresholds, manifest dispatch statuses, and monitor cross-platform analytics.
                </p>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>

      {/* Footer minimal */}
      <footer className="relative z-10 w-full py-8 text-center text-slate-400 text-sm border-t border-slate-100 bg-white">
        <p>&copy; {new Date().getFullYear()} PharmaGenie AI Systems. All rights reserved.</p>
      </footer>

    </div>
  )
}
