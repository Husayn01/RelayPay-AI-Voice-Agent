import { assistants } from '../data/assistants'
import AssistantCard from '../components/shared/AssistantCard'

export default function AssistantsPage({ onStartVoice, onStartChat }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-text-primary">Support Assistants</h1>
        <p className="text-text-secondary mt-1">Choose an assistant to start a conversation</p>
      </div>

      {/* Assistant grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        {assistants.map((assistant) => (
          <AssistantCard
            key={assistant.id}
            assistant={assistant}
            onStartVoice={onStartVoice}
            onStartChat={onStartChat}
          />
        ))}
      </div>

      {/* Info section */}
      <div className="mt-10 bg-card rounded-xl border border-border p-6 animate-fade-in">
        <h3 className="text-sm font-semibold text-deep-blue mb-3">About Our AI Assistants</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InfoItem
            title="Knowledge-Based"
            description="Responses are grounded in approved RelayPay documentation for accuracy and consistency."
          />
          <InfoItem
            title="Escalation Support"
            description="If a question is too complex or sensitive, the assistant will escalate to a human agent."
          />
          <InfoItem
            title="Available 24/7"
            description="Our AI assistants are available around the clock to help with your questions."
          />
        </div>
      </div>
    </div>
  )
}

function InfoItem({ title, description }) {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20,6 9,17 4,12" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-medium text-text-primary">{title}</p>
        <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
