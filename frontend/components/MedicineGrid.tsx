import React from 'react'
import MedicineCard from './MedicineCard'

export interface MedicineItem {
  id: string
  name: string
  description: string
  price: number
  stock: number
  image?: string
  prescription?: boolean
}

interface Props {
  items: MedicineItem[]
  onAdd: (item: MedicineItem) => void
}

export default function MedicineGrid({ items, onAdd }: Props) {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-semibold">Popular Medicines</h3>
        <div className="text-sm text-gray-500">Showing top picks</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it) => (
          <MedicineCard key={it.id} item={it} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
