"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { CartItem } from "@/lib/types"

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (medicineName: string) => void
  updateQuantity: (medicineName: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((item: CartItem) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((i) => i.medicine_name === item.medicine_name)
      if (existingIndex >= 0) {
        const updated = [...prevItems]
        updated[existingIndex].quantity += item.quantity
        return updated
      }
      return [...prevItems, item]
    })
  }, [])

  const removeItem = useCallback((medicineName: string) => {
    setItems((prevItems) => prevItems.filter((i) => i.medicine_name !== medicineName))
  }, [])

  const updateQuantity = useCallback((medicineName: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(medicineName)
      return
    }
    setItems((prevItems) =>
      prevItems.map((i) =>
        i.medicine_name === medicineName ? { ...i, quantity } : i
      )
    )
  }, [removeItem])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const getTotalItems = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0)
  }, [items])

  const getTotalPrice = useCallback(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }, [items])

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
