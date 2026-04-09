import { useState } from 'react'
import ModeToggle from '../shared/ModeToggle'
import VoiceMode from './VoiceMode'
import ChatMode from './ChatMode'

export default function ConversationPanel({ assistant, onClose, onCallEnd }) {
  const [mode, setMode] = useState('voice')

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-lg bg-card flex flex-col animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <img
              src={assistant.avatar}
              alt={assistant.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-border"
            />
            <div>
              <h2 className="text-sm font-semibold text-text-primary">{assistant.name}</h2>
              <p className="text-xs text-teal">{assistant.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ModeToggle mode={mode} onChange={setMode} />
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-light-grey transition-colors cursor-pointer"
              aria-label="Close"
            >
              <svg className="w-5 h-5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        {mode === 'voice' ? (
          <VoiceMode assistant={assistant} onCallEnd={onCallEnd} />
        ) : (
          <ChatMode assistant={assistant} />
        )}
      </div>
    </div>
  )
}
