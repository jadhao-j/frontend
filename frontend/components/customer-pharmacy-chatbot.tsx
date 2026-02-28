import React, { useState, useEffect, useRef, useCallback } from 'react'
import { fetchWithAuth, getAuthToken } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'

// message & action types
interface Action {
  label: string
  value: string
  type?: 'quick' | 'confirm' | 'upload'
}

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
  actions?: Action[]
  error?: boolean
}

const DEBOUNCE_MS = 300

interface CustomerPharmacyChatbotProps {
  isOpen?: boolean
  onOpen?: () => void
  onClose?: () => void
}

export const CustomerPharmacyChatbot: React.FC<CustomerPharmacyChatbotProps> = ({ isOpen: controlledOpen, onOpen, onClose }) => {
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(false)
  const open = isControlled ? controlledOpen! : internalOpen

  const changeOpen = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next)
    }
    if (next) {
      onOpen && onOpen()
    } else {
      onClose && onClose()
    }
  }
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [pendingOrder, setPendingOrder] = useState<{ medicine: string; quantity?: number } | null>(null)
  const [prescriptionRequired, setPrescriptionRequired] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  const toaster = useToast()

  // sync controlled state into internal state when necessary
  useEffect(() => {
    if (controlledOpen !== undefined) {
      setInternalOpen(controlledOpen)
    }
  }, [controlledOpen])
  const containerRef = useRef<HTMLDivElement>(null)

  // helper sound effect
  const playReceiveSound = () => {
    try {
      const ctx = new AudioContext()
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.connect(g)
      g.connect(ctx.destination)
      o.frequency.value = 440
      o.start()
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
      o.stop(ctx.currentTime + 0.3)
    } catch { }
  }

  // persistence
  useEffect(() => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('pharmacy_chat_history')
    if (saved) {
      try {
        setMessages(JSON.parse(saved))
      } catch { }
    }
    setToken(getAuthToken())
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    localStorage.setItem('pharmacy_chat_history', JSON.stringify(messages))
  }, [messages])

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }

  useEffect(scrollToBottom, [messages, open])

  // simple debounce for sendMessage
  const debounced = useRef<ReturnType<typeof setTimeout> | null>(null)
  const requestSend = (msg: string) => {
    if (debounced.current) clearTimeout(debounced.current)
    debounced.current = setTimeout(() => {
      sendMessage(msg)
    }, DEBOUNCE_MS)
  }

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    if (loading) return

    const userMsg: Message = { role: 'user', content: trimmed }
    setMessages((m) => [...m, userMsg])
    setInput('')

    await handleAIResponse(trimmed)
  }

  const handleAIResponse = async (query: string) => {
    setLoading(true)
    try {
      const res = await fetchWithAuth('/ai/search', {
        method: 'POST',
        body: JSON.stringify({ query }),
      })
      const data = await res.json()
      await addStreamingAssistantMessage(data.response)
      parseAssistantAnalysis(data)
    } catch (e: any) {
      handleError(e)
    } finally {
      setLoading(false)
    }
  }

  const addStreamingAssistantMessage = async (text: string) => {
    let assistantMsg: Message = { role: 'assistant', content: '' }
    setMessages((m) => [...m, assistantMsg])
    const words = text.split(/(\s+)/)
    for (const w of words) {
      assistantMsg = { ...assistantMsg, content: assistantMsg.content + w }
      setMessages((m) => {
        const c = [...m]
        c[c.length - 1] = assistantMsg
        return c
      })
      await new Promise((r) => setTimeout(r, 30))
    }
    playReceiveSound()
  }

  const parseAssistantAnalysis = (data: any) => {
    // simple pattern matching for keywords in response
    const text: string = data.response.toLowerCase()
    if (text.includes('requires prescription')) {
      setPrescriptionRequired(true)
      appendSystemMessage('It looks like a prescription is required. You can upload it below.')
    }
    if (text.includes('available')) {
      appendSystemMessage('The medicine is available. How many would you like?')
    }
    if (text.includes('confirm order')) {
      appendSystemMessage('Ready to place your order? Click confirm when you are.')
      // store last medicine maybe
      if (data.medicine_name) {
        setPendingOrder({ medicine: data.medicine_name })
      }
    }
    // in payload may include quick actions
    if (data.actions && Array.isArray(data.actions)) {
      const last = messages[messages.length - 1]
      if (last) {
        last.actions = data.actions
        setMessages((m) => [...m.slice(0, -1), last])
      }
    }
  }

  const appendSystemMessage = (content: string) => {
    const msg: Message = { role: 'system', content }
    setMessages((m) => [...m, msg])
  }

  const handleError = (e: any) => {
    const errMsg = e?.message || 'Unknown error'
    const errorMessage: Message = { role: 'assistant', content: `Error: ${errMsg}`, error: true }
    setMessages((old) => [...old, errorMessage])
    toaster.toast({ title: 'Chatbot error', description: errMsg, variant: 'destructive' })
  }

  const handleActionClick = async (action: Action) => {
    switch (action.value) {
      case 'upload':
        // show file input by triggering hidden input
        document.getElementById('chat-upload')?.click()
        break
      case 'confirm':
        if (!pendingOrder) {
          toaster.toast({ title: 'No order', description: 'Nothing to confirm', variant: 'destructive' })
          return
        }
        if (!token) {
          toaster.toast({ title: 'Not authenticated', description: 'Please login first', variant: 'destructive' })
          return
        }
        ensureQuantityAndPlaceOrder()
        break
      case 'yes':
      case 'no':
      case 'show_alternatives':
        sendMessage(action.label)
        break
      default:
        sendMessage(action.label)
        break
    }
  }

  const ensureQuantityAndPlaceOrder = async () => {
    if (!pendingOrder) return
    let qty = pendingOrder.quantity ?? 1
    if (qty <= 0) {
      toaster.toast({ title: 'Invalid quantity', description: 'Quantity must be greater than 0', variant: 'destructive' })
      return
    }
    // optimistic
    const optimism: Message = { role: 'assistant', content: `Placing order for ${qty} x ${pendingOrder.medicine}...` }
    setMessages((m) => [...m, optimism])
    try {
      const res = await fetchWithAuth('/orders', {
        method: 'POST',
        body: JSON.stringify({
          medicine_name: pendingOrder.medicine,
          quantity: qty,
        }),
      })
      const orderResult = await res.json()
      // update optimism message
      setMessages((m) => {
        const c = [...m]
        c[c.length - 1] = { ...c[c.length - 1], content: `Order confirmed! Order ID: ${orderResult.order_id}` }
        return c
      })
      setPendingOrder(null)
    } catch (e: any) {
      handleError(e)
    }
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    const file = e.target.files[0]
    // placeholder: upload to backend
    toaster.toast({ title: 'Uploading', description: file.name })
    // simulate success
    await new Promise((r) => setTimeout(r, 1000))
    toaster.toast({ title: 'Uploaded', description: 'Prescription received' })
  }

  // numeric input helper
  const handleQuantityChange = (val: number) => {
    if (pendingOrder) {
      setPendingOrder({ ...pendingOrder, quantity: val })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      sendMessage(input)
    }
  }

  const renderMessage = (msg: Message, idx: number) => {
    const base = 'max-w-[80%] p-2 rounded-2xl my-1 animate-fade-in'
    const actions = msg.actions ? (
      <div className="mt-1 flex flex-wrap gap-2">
        {msg.actions.map((a, i) => (
          <button
            key={i}
            onClick={() => handleActionClick(a)}
            className="text-sm px-2 py-1 bg-[#00ffff] hover:bg-teal-300 rounded"
          >
            {a.label}
          </button>
        ))}
      </div>
    ) : null

    if (msg.role === 'user') {
      return (
        <div key={idx} className="flex justify-end">
          <div className={`${base} bg-blue-500 text-white`}>{msg.content}</div>
        </div>
      )
    }
    if (msg.role === 'assistant') {
      return (
        <div key={idx} className="flex justify-start">
          <div className={`${base} bg-gray-100 text-gray-900`}>{msg.content}{actions}</div>
        </div>
      )
    }
    if (msg.role === 'system') {
      return (
        <div key={idx} className="flex justify-center">
          <div className={`${base} bg-gray-200 text-gray-800 italic`}>{msg.content}</div>
        </div>
      )
    }
    return null
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
          onClick={() => changeOpen(false)}
        >
          <div
            className="w-full max-w-2xl h-[80vh] bg-white rounded-2xl shadow-xl flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-3 right-3">
              <button
                onClick={() => changeOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>
            <div className="flex-shrink-0 p-4 border-b border-gray-200 text-lg font-semibold text-gray-800">
              PharmaGenie Chat
            </div>
            <div ref={containerRef} className="flex-1 overflow-auto p-6 scrollbar-thin scrollbar-thumb-gray-400">
              {messages.map(renderMessage)}
              {loading && <div className="text-center text-gray-500">Typing...</div>}
            </div>
            {/* quantity input when needed */}
            {pendingOrder && pendingOrder.quantity === undefined && (
              <div className="p-3 border-t border-gray-200 flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  onChange={(e) => handleQuantityChange(Number(e.target.value))}
                  className="w-20 bg-transparent outline-none text-gray-800 placeholder-gray-400 border-b border-gray-300"
                  placeholder="Qty"
                />
                <button
                  onClick={() => ensureQuantityAndPlaceOrder()}
                  className="px-4 py-1 bg-[#00ffff] text-[#0a192f] rounded disabled:opacity-50"
                >
                  Confirm
                </button>
              </div>
            )}
            <div className="p-3 border-t border-gray-200 flex items-center">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
                placeholder="Type a message..."
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={loading || !input.trim()}
                className="ml-2 p-2 bg-[#00ffff] rounded-full disabled:opacity-50"
              >
                ➤
              </button>
            </div>
            <input id="chat-upload" type="file" className="hidden" onChange={handleUpload} />
          </div>
        </div>
      )}
    </>
  )
}

export default CustomerPharmacyChatbot
