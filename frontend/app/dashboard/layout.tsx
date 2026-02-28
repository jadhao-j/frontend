"use client"

import { AppSidebar } from "@/components/app-sidebar"
import AnimatedBackground from "@/components/animated-bg"
import { CartProvider } from "@/lib/cart-context"
import { Toaster } from "@/components/ui/toaster"
import { useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

function ApiErrorHandler() {
  const { toast } = useToast()

  useEffect(() => {
    const handleApiError = (event: any) => {
      const { title, message } = event.detail
      toast({
        variant: "destructive",
        title,
        description: message,
      })
    }

    window.addEventListener("api-error", handleApiError)
    return () => window.removeEventListener("api-error", handleApiError)
  }, [toast])

  return null
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <div className="flex min-h-screen bg-background">
        <AppSidebar />
        <main className="flex flex-1 flex-col pl-64 relative">
          <AnimatedBackground />
          <div className="relative z-10">{children}</div>
        </main>
      </div>
      <ApiErrorHandler />
      <Toaster />
    </CartProvider>
  )
}
