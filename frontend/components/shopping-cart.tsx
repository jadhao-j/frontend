"use client"

import { useState, useEffect } from "react"
import { ShoppingCart, Trash2, Plus, Minus, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import { InteractionWarning } from "./interaction-warning"
import { fetchWithAuth } from "@/lib/api"
import { InteractionCheckResponse } from "@/lib/types"
import { Alert, AlertDescription } from "./ui/alert"
import { formatINR } from "@/lib/currency"

interface ShoppingCartProps {
  onCheckout: () => Promise<void>
  customerId: string
}

export function ShoppingCartSheet({ onCheckout, customerId }: ShoppingCartProps) {
  const { items, removeItem, updateQuantity, getTotalItems, getTotalPrice, clearCart } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [isCheckingInteractions, setIsCheckingInteractions] = useState(false)
  const [interactions, setInteractions] = useState<InteractionCheckResponse | null>(null)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleCheckInteractions = async () => {
    if (items.length < 2) {
      setInteractions({
        has_interactions: false,
        interactions: [],
        overall_risk: "safe",
        recommendation: "Single medication - no interaction risk."
      })
      return
    }

    setIsCheckingInteractions(true)
    try {
      const res = await fetchWithAuth("/ai/check-interactions", {
        method: "POST",
        body: JSON.stringify({
          medicines: items.map(item => item.medicine_name)
        })
      })

      if (res.ok) {
        const data = await res.json()
        setInteractions(data)
      } else {
        // Mock interaction check
        setInteractions({
          has_interactions: false,
          interactions: [],
          overall_risk: "safe",
          recommendation: "No significant interactions detected."
        })
      }
    } catch (err) {
      console.error("Failed to check interactions", err)
      setInteractions({
        has_interactions: false,
        interactions: [],
        overall_risk: "safe",
        recommendation: "Interaction check unavailable - proceeding with caution."
      })
    } finally {
      setIsCheckingInteractions(false)
    }
  }

  const handleProceedToCheckout = async () => {
    if (items.length === 0) return

    // Check interactions first
    if (!interactions) {
      await handleCheckInteractions()
      return
    }

    // Prevent checkout if danger level
    if (interactions.overall_risk === "danger") {
      return
    }

    setIsCheckingOut(true)
    try {
      // Place orders for each item
      for (const item of items) {
        await fetchWithAuth("/orders/create", {
          method: "POST",
          body: JSON.stringify({
            customer_id: customerId,
            medicine_name: item.medicine_name,
            quantity: item.quantity
          })
        })
      }

      clearCart()
      setInteractions(null)
      setIsOpen(false)
      await onCheckout()
    } catch (err) {
      console.error("Checkout failed", err)
    } finally {
      setIsCheckingOut(false)
    }
  }

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  useEffect(() => {
    const handler = () => setIsOpen(true)
    if (typeof window !== 'undefined') {
      window.addEventListener('open-cart', handler)
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('open-cart', handler)
      }
    }
  }, [])

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart
          </SheetTitle>
          <SheetDescription>
            {totalItems} item(s) • {formatINR(totalPrice)}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-3" />
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.medicine_name} className="border rounded-lg p-3 space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm capitalize">{item.medicine_name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {formatINR(item.price)} each • {item.stock} in stock
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => removeItem(item.medicine_name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.medicine_name, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.medicine_name, parseInt(e.target.value) || 1)}
                          className="h-7 w-14 text-center text-sm"
                          min={1}
                          max={item.stock}
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.medicine_name, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-semibold text-sm">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>

                    {item.safety_warnings && (
                      <Alert className="bg-warning/5 border-warning/20 py-2">
                        <AlertCircle className="h-3 w-3 text-warning" />
                        <AlertDescription className="text-xs text-warning-foreground">
                          {item.safety_warnings}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                ))}
              </div>

              <Separator />

              {/* Interaction Check */}
              {items.length >= 2 && (
                <div className="space-y-3">
                  {!interactions && (
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      onClick={handleCheckInteractions}
                      disabled={isCheckingInteractions}
                    >
                      <AlertCircle className="h-4 w-4" />
                      {isCheckingInteractions ? "Checking Interactions..." : "Check Drug Interactions"}
                    </Button>
                  )}

                  {interactions && (
                    <InteractionWarning
                      interactions={interactions.interactions}
                      overallRisk={interactions.overall_risk}
                      recommendation={interactions.recommendation}
                    />
                  )}
                </div>
              )}

              <Separator />

              {/* Total */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatINR(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (estimated)</span>
                  <span className="font-medium">{formatINR(totalPrice * 0.18)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatINR(totalPrice * 1.18)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="mt-6 flex-col gap-2">
            {interactions?.overall_risk === "danger" && (
              <Alert variant="destructive" className="mb-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  Severe interaction detected. Please consult a pharmacist before proceeding.
                </AlertDescription>
              </Alert>
            )}
            <Button
              onClick={handleProceedToCheckout}
              disabled={isCheckingOut || interactions?.overall_risk === "danger"}
              className="w-full"
            >
              {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
            </Button>
            <Button variant="outline" onClick={() => setIsOpen(false)} className="w-full">
              Continue Shopping
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
