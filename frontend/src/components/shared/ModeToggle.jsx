export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="inline-flex items-center bg-light-grey rounded-full p-1 relative">
      {/* Sliding indicator */}
      <div
        className={`
          absolute top-1 bottom-1 w-[calc(50%-4px)] bg-deep-blue rounded-full
          transition-transform duration-300 ease-in-out
          ${mode === 'chat' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0.5'}
        `}
      />

      <button
        onClick={() => onChange('voice')}
        className={`
          relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium
          transition-colors duration-300 cursor-pointer
          ${mode === 'voice' ? 'text-white' : 'text-text-secondary'}
        `}
      >
        <MicSmallIcon className="w-3.5 h-3.5" />
        Voice
      </button>
      <button
        onClick={() => onChange('chat')}
        className={`
          relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium
          transition-colors duration-300 cursor-pointer
          ${mode === 'chat' ? 'text-white' : 'text-text-secondary'}
        `}
      >
        <ChatSmallIcon className="w-3.5 h-3.5" />
        Chat
      </button>
    </div>
  )
}

function MicSmallIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M19 10v1a7 7 0 01-14 0v-1" />
    </svg>
  )
}

function ChatSmallIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  )
}
