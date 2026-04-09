import { assistants } from '../data/assistants'
import AssistantCard from '../components/shared/AssistantCard'

export default function HomePage({ logs, onNavigate, onStartVoice, onStartChat }) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const recentLogs = logs.slice(0, 3)

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-text-primary">{greeting}</h1>
        <p className="text-text-secondary mt-1">How can we help you today?</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 stagger-children">
        <StatCard label="Available Agents" value={assistants.filter(a => a.available).length} icon="users" color="teal" />
        <StatCard label="Total Conversations" value={logs.length} icon="chat" color="deep-blue" />
        <StatCard label="Voice Calls" value={logs.filter(l => l.mode === 'voice').length} icon="mic" color="teal" />
        <StatCard label="Chat Sessions" value={logs.filter(l => l.mode === 'chat').length} icon="message" color="deep-blue" />
      </div>

      {/* Assistants preview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Support Assistants</h2>
          <button
            onClick={() => onNavigate('assistants')}
            className="text-sm text-teal font-medium hover:text-teal-hover transition-colors cursor-pointer"
          >
            View all
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger-children">
          {assistants.map((a) => (
            <AssistantCard
              key={a.id}
              assistant={a}
              onStartVoice={onStartVoice}
              onStartChat={onStartChat}
            />
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
          {logs.length > 0 && (
            <button
              onClick={() => onNavigate('logs')}
              className="text-sm text-teal font-medium hover:text-teal-hover transition-colors cursor-pointer"
            >
              View all
            </button>
          )}
        </div>
        {recentLogs.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-8 text-center animate-fade-in">
            <div className="w-12 h-12 bg-deep-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-deep-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <circle cx="12" cy="12" r="10" />
                <polyline points="12,6 12,12 16,14" />
              </svg>
            </div>
            <p className="text-sm text-text-secondary">No conversations yet. Start by speaking with one of our assistants.</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden animate-fade-in">
            {recentLogs.map((log, i) => (
              <div key={log.id} className={`flex items-center gap-4 px-5 py-3.5 ${i < recentLogs.length - 1 ? 'border-b border-border-light' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${log.mode === 'voice' ? 'bg-teal-50 text-teal' : 'bg-deep-blue-50 text-deep-blue'}`}>
                  {log.mode === 'voice' ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10v1a7 7 0 01-14 0v-1"/></svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{log.assistantName}</p>
                  <p className="text-xs text-text-muted">{new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${log.mode === 'voice' ? 'bg-teal-50 text-teal' : 'bg-deep-blue-50 text-deep-blue'}`}>
                  {log.mode === 'voice' ? 'Voice' : 'Chat'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }) {
  const bg = color === 'teal' ? 'bg-teal-50' : 'bg-deep-blue-50'
  const text = color === 'teal' ? 'text-teal' : 'text-deep-blue'

  return (
    <div className="bg-card rounded-xl border border-border p-5 card-hover">
      <p className="text-xs text-text-muted font-medium uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${text}`}>{value}</p>
    </div>
  )
}
