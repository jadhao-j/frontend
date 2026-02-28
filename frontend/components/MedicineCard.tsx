import React from 'react'

interface Medicine {
  id: string
  name: string
  description: string
  price: number
  stock: number
  image?: string
  prescription?: boolean
}

interface Props {
  item: Medicine
  onAdd: (item: Medicine) => void
}

export default function MedicineCard({ item, onAdd }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4 flex flex-col">
      <div className="h-48 overflow-hidden rounded-xl bg-slate-50 flex items-center justify-center mb-3 border border-slate-100">
        <img
          src={item.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop'}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop' }}
        />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-slate-800">{item.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-lg font-bold text-slate-800">₹{item.price.toFixed(2)}</div>
          <div className="text-xs text-muted-foreground">{item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {item.prescription && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Prescription</span>}
          <button
            onClick={() => onAdd(item)}
            disabled={item.stock < 1}
            className="px-3 py-1 bg-cyan-400 hover:bg-cyan-500 text-white rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
