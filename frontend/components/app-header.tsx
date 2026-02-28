"use client"

import { Bell, Search, ShoppingCart } from "lucide-react"
import { useCart } from '@/lib/cart-context'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { usePathname } from "next/navigation"

interface AppHeaderProps {
  title: string
  subtitle?: string
}

export function AppHeader({ title, subtitle }: AppHeaderProps) {
  const pathname = usePathname()
  const isCustomerDashboard = typeof pathname === 'string' && pathname.startsWith('/dashboard/customer')

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border/60 bg-card/80 px-8 backdrop-blur-md">
      <div className="flex flex-col">
        <h1 className="text-lg font-bold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="h-9 w-64 rounded-lg border-border/60 bg-muted/50 pl-9 text-sm transition-all duration-200 focus:w-80 focus:bg-card"
          />
        </div>

        <Button variant="ghost" size="icon" className="relative h-9 w-9 text-muted-foreground hover:text-foreground">
          <Bell className="h-4.5 w-4.5" />
          <Badge className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive p-0 text-[10px] text-destructive-foreground animate-pulse-soft">
            3
          </Badge>
        </Button>

        {isCustomerDashboard && <CartIcon />}

        <div className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-muted/30 px-3 py-1.5 transition-colors hover:bg-muted/60">
          <Avatar className="h-7 w-7">
            <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">PG</AvatarFallback>
          </Avatar>
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-semibold text-foreground">Demo User</span>
            <span className="text-[10px] text-muted-foreground">pharmagenie.io</span>
          </div>
        </div>
      </div>
    </header>
  )
}

function CartIcon() {
  const { getTotalItems } = useCart()
  const count = getTotalItems()

  const openCart = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open-cart'))
    }
  }

  return (
    <button onClick={openCart} className="relative h-9 w-9 flex items-center justify-center rounded hover:bg-muted/20">
      <ShoppingCart className="h-4.5 w-4.5 text-muted-foreground" />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 bg-red-500 text-white text-[10px] rounded-full px-1">{count}</span>
      )}
    </button>
  )
}
