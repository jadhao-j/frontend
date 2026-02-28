"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { ShoppingCartSheet } from "@/components/shopping-cart"
import { useCart } from "@/lib/cart-context"
import CustomerPharmacyChatbot from '@/components/customer-pharmacy-chatbot'
import AIMedicineHero from '@/components/AIMedicineHero'
import MedicineGrid, { MedicineItem } from '@/components/MedicineGrid'

const CUSTOMER_ID = "cust-12345"

export default function CustomerDashboard() {
  const [chatOpen, setChatOpen] = useState(false)

  const { addItem } = useCart()

  const sampleMedicines: MedicineItem[] = [
    { id: 'm1', name: 'Paracetamol 500mg', description: 'Pain relief', price: 3.0, stock: 120, prescription: false, image: '/medicines/paracetamol.jpg' },
    { id: 'm2', name: 'Amoxicillin 500mg', description: 'Antibiotic', price: 12.0, stock: 20, prescription: true, image: '/medicines/amoxicillin.jpg' },
    { id: 'm3', name: 'Cetirizine 10mg', description: 'Allergy relief', price: 1.5, stock: 50 },
    { id: 'm4', name: 'Vitamin D3', description: 'Supplement', price: 8.0, stock: 30, image: '/medicines/vitamin-d3.jpg' },
    { id: 'm5', name: 'Cough Syrup', description: 'Soothes cough', price: 85.0, stock: 10 },
    { id: 'm6', name: 'Ibuprofen 400mg', description: 'Anti-inflammatory', price: 5.0, stock: 40, image: '/medicines/ibuprofen.jpg' },
    { id: 'm7', name: 'Omeprazole 20mg', description: 'Acid reflux', price: 4.0, stock: 15, image: '/medicines/omeprazole.jpg' },
    { id: 'm8', name: 'Metformin 500mg', description: 'Blood sugar control', price: 3.0, stock: 60 },
  ]

  return (
    <>
      <AppHeader title="Customer Dashboard" subtitle="Help is just a chat away" />

      <div className="px-8 pt-8 animate-fade-in">
        <AIMedicineHero onQuery={(q) => setChatOpen(true)} />
      </div>

      <div className="flex flex-col gap-8 p-8 w-full max-w-7xl mx-auto animate-fade-in">
        <ShoppingCartSheet
          onCheckout={async () => {
            console.log("Checkout complete")
          }}
          customerId={CUSTOMER_ID}
        />

        <MedicineGrid
          items={sampleMedicines}
          onAdd={(item) => addItem({
            medicine_name: item.name,
            quantity: 1,
            price: item.price,
            stock: item.stock
          })}
        />
      </div>

      <CustomerPharmacyChatbot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onOpen={() => setChatOpen(true)}
      />
    </>
  )
}
