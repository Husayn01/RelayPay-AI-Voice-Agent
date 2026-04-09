import { useState, useEffect, useRef, useCallback } from 'react'
import { VAPI_PUBLIC_KEY } from '../../data/assistants'

export default function VoiceMode({ assistant, onCallEnd }) {
  const [status, setStatus] = useState('idle')
  const [duration, setDuration] = useState(0)
  const vapiRef = useRef(null)
  const timerRef = useRef(null)

  const isActive = ['connecting', 'connected', 'speaking', 'listening'].includes(status)

  useEffect(() => {
    if (['connected', 'speaking', 'listening'].includes(status)) {
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000)
    } else {
      clearInterval(timerRef.current)
      if (status === 'idle') setDuration(0)
    }
    return () => clearInterval(timerRef.current)
  }, [status])

  const fmt = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  const startCall = useCallback(async () => {
    try {
      setStatus('connecting')
      const { default: Vapi } = await import('@vapi-ai/web')
      const vapi = new Vapi(VAPI_PUBLIC_KEY)
      vapiRef.current = vapi

      vapi.on('call-start', () => setStatus('connected'))
      vapi.on('speech-start', () => setStatus('speaking'))
      vapi.on('speech-end', () => setStatus('listening'))
      vapi.on('call-end', () => {
        setStatus('idle')
        vapiRef.current = null
        onCallEnd?.({ duration, mode: 'voice' })
      })
      vapi.on('error', () => {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      })

      await vapi.start(assistant.assistantId)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }, [assistant, duration, onCallEnd])

  const endCall = useCallback(() => {
    vapiRef.current?.stop()
    vapiRef.current = null
    setStatus('idle')
    onCallEnd?.({ duration, mode: 'voice' })
  }, [duration, onCallEnd])

  const statusLabels = {
    idle: 'Ready to connect',
    connecting: 'Connecting...',
    connected: 'Connected',
    speaking: 'Agent speaking',
    listening: 'Listening to you...',
    error: 'Connection error',
  }

  const statusColors = {
    idle: 'text-text-muted',
    connecting: 'text-teal',
    connected: 'text-success',
    speaking: 'text-deep-blue',
    listening: 'text-teal',
    error: 'text-error',
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 py-8">
      {/* Audio visualization */}
      {isActive && status !== 'connecting' && (
        <div className="flex items-end justify-center gap-1 h-10">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full sound-bar ${status === 'speaking' ? 'bg-deep-blue' : 'bg-teal/40'}`}
              style={{ minHeight: '4px' }}
            />
          ))}
        </div>
      )}

      {/* Mic button */}
      <div className="relative flex items-center justify-center" style={{ width: '180px', height: '180px' }}>
        {isActive && status !== 'connecting' && (
          <>
            <div className="absolute inset-0 rounded-full bg-teal/15 pulse-ring" />
            <div className="absolute inset-0 rounded-full bg-teal/8 pulse-ring-outer" />
          </>
        )}
        <button
          onClick={isActive ? endCall : startCall}
          disabled={status === 'error'}
          className={`
            relative z-10 w-28 h-28 rounded-full flex items-center justify-center
            transition-all duration-300 cursor-pointer shadow-lg
            focus:outline-none focus:ring-4 focus:ring-teal/20
            ${isActive
              ? 'bg-error text-white hover:bg-red-700 scale-105'
              : 'bg-deep-blue text-white hover:bg-deep-blue-hover hover:scale-105'
            }
            ${status === 'connecting' ? 'breathe' : ''}
            ${status === 'error' ? 'opacity-60 cursor-not-allowed' : ''}
          `}
          aria-label={isActive ? 'End call' : 'Start voice call'}
        >
          {isActive ? (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="2" width="6" height="11" rx="3" />
              <path d="M19 10v1a7 7 0 01-14 0v-1" />
              <line x1="12" y1="19" x2="12" y2="22" />
              <line x1="8" y1="22" x2="16" y2="22" />
            </svg>
          )}
        </button>
      </div>

      {/* Status */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className={`inline-block w-2 h-2 rounded-full ${
            status === 'idle' ? 'bg-text-muted' :
            status === 'error' ? 'bg-error' :
            'bg-teal status-blink'
          }`} />
          <span className={`text-sm font-medium ${statusColors[status]}`}>
            {statusLabels[status]}
          </span>
        </div>
        {isActive && status !== 'connecting' && (
          <span className="text-lg font-mono text-text-primary tabular-nums font-semibold">
            {fmt(duration)}
          </span>
        )}
      </div>

      {/* Hint */}
      <p className="text-xs text-text-muted">
        {isActive ? 'Click the button to end the conversation' : 'Click the microphone to begin'}
      </p>
    </div>
  )
}
