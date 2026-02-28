import React, { useState } from 'react'
import { Mic, Send } from 'lucide-react'

interface AIMedicineHeroProps {
  onQuery: (q: string) => void
}

const suggestions = [
  'Find medicine',
  'Check interaction',
  'When is my refill?',
  'Upload prescription',
]

export default function AIMedicineHero({ onQuery }: AIMedicineHeroProps) {
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const send = () => {
    if (!input.trim()) return
    setTyping(true)
    onQuery(input)
    setTimeout(() => setTyping(false), 700)
    setInput('')
  }

  return (
    <section className="w-full bg-gradient-to-r from-cyan-50 via-white to-emerald-50 p-8 rounded-3xl shadow-xl min-h-[450px] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 blur-3xl animate-pulse-slow" />
      <div className="max-w-6xl mx-auto h-full flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Ask PharmaGenie</h2>
            <p className="text-slate-600 mt-1">AI-powered medicine guidance, search and ordering.</p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-2xl p-4 shadow-sm flex flex-col">
            <div className="flex-1 overflow-auto p-2 space-y-3 bg-gray-50 rounded-md">
              <div className="text-sm text-gray-500">Conversation appears here.</div>
              {typing && <div className="text-sm text-gray-400">PharmaGenie is typing…</div>}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button className="p-2 bg-slate-100 rounded-md">
                <Mic className="w-5 h-5 text-slate-600" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 p-3 rounded-lg border border-gray-200 outline-none"
                placeholder="Ask about a medicine, order or prescription"
              />
              <button
                onClick={send}
                className="p-3 bg-cyan-400 hover:bg-cyan-500 text-white rounded-lg"
                aria-label="Send"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => onQuery(s)}
                  className="text-sm px-3 py-1 bg-slate-100 rounded-full hover:bg-slate-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <aside className="bg-white rounded-2xl p-4 shadow-sm">
            <h4 className="font-semibold text-slate-700">Quick Actions</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Search medicines</li>
              <li>View prescriptions</li>
              <li>Upload prescriptions</li>
              <li>Order history</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
