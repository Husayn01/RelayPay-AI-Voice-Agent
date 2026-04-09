export default function AssistantCard({ assistant, onStartVoice, onStartChat }) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 card-hover group">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={assistant.avatar}
            alt={assistant.name}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-border"
          />
          {assistant.available && (
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-success rounded-full ring-2 ring-white" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-text-primary truncate">{assistant.name}</h3>
          <p className="text-sm text-teal font-medium mt-0.5">{assistant.role}</p>
          <p className="text-sm text-text-secondary mt-2 leading-relaxed line-clamp-2">{assistant.description}</p>

          {/* Specialties */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {assistant.specialties.map((s) => (
              <span
                key={s}
                className="inline-block px-2 py-0.5 text-[11px] font-medium bg-deep-blue-50 text-deep-blue rounded-full"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-5">
        <button
          onClick={() => onStartVoice(assistant)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-deep-blue text-white text-sm font-medium rounded-lg hover:bg-deep-blue-hover transition-colors cursor-pointer"
        >
          <MicIcon className="w-4 h-4" />
          Voice Call
        </button>
        <button
          onClick={() => onStartChat(assistant)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-light-grey transition-colors cursor-pointer"
        >
          <ChatIcon className="w-4 h-4" />
          Chat
        </button>
      </div>
    </div>
  )
}

function MicIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M19 10v1a7 7 0 01-14 0v-1" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  )
}

function ChatIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  )
}
