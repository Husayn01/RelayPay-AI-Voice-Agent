import { useState, useRef, useEffect } from 'react'
import { N8N_CHAT_WEBHOOK } from '../../data/assistants'

export default function ChatMode({ assistant }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi, I'm ${assistant.name}. How can I help you today? I specialise in ${assistant.specialties.join(', ').toLowerCase()}.`,
      time: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef(null)
  const sessionIdRef = useRef(crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2))

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return
    const userText = input.trim()
    const userMsg = { id: Date.now().toString(), role: 'user', text: userText, time: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    try {
      if (!N8N_CHAT_WEBHOOK) {
        throw new Error('Chat webhook not configured')
      }

      const res = await fetch(N8N_CHAT_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          sessionId: sessionIdRef.current,
          mode: 'chat',
        }),
      })

      if (!res.ok) throw new Error(`Request failed: ${res.status}`)

      const data = await res.json()
      // Handle both VAPI tool-response format and plain text
      let reply
      if (data.results && data.results[0]) {
        reply = data.results[0].result
      } else {
        reply = data.output || data.text || data.response || (typeof data === 'string' ? data : 'I was unable to process that request.')
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: reply,
          time: new Date(),
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: 'I apologize, but I am having trouble connecting right now. Please try the voice call option or try again shortly.',
          time: new Date(),
          isError: true,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const fmtTime = (d) => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in-up`}>
            <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-1' : ''}`}>
              <div
                className={`
                  px-4 py-3 rounded-2xl text-sm leading-relaxed
                  ${msg.role === 'user'
                    ? 'bg-deep-blue text-white rounded-br-md'
                    : msg.isError
                      ? 'bg-red-50 text-error border border-red-200 rounded-bl-md'
                      : 'bg-light-grey text-text-primary rounded-bl-md'
                  }
                `}
              >
                {msg.text}
              </div>
              <p className={`text-[10px] text-text-muted mt-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                {msg.role === 'assistant' && <span className="font-medium text-teal mr-1">{assistant.name.split(' ')[0]}</span>}
                {fmtTime(msg.time)}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start animate-slide-in-up">
            <div className="bg-light-grey rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1 items-center">
                <div className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 bg-off-white rounded-xl px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={isLoading ? 'Waiting for response...' : 'Type a message...'}
            disabled={isLoading}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none disabled:opacity-60"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="p-2 rounded-lg bg-deep-blue text-white hover:bg-deep-blue-hover disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22,2 15,22 11,13 2,9" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
