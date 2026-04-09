export default function CallLogsPage({ logs, onClear }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Call Logs</h1>
          <p className="text-text-secondary mt-1">
            {logs.length} conversation{logs.length !== 1 ? 's' : ''} recorded
          </p>
        </div>
        {logs.length > 0 && (
          <button
            onClick={onClear}
            className="text-sm text-text-muted hover:text-error transition-colors cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {logs.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-12 text-center animate-fade-in">
          <div className="w-16 h-16 bg-deep-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-deep-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">No conversations yet</h3>
          <p className="text-sm text-text-secondary max-w-sm mx-auto">
            When you speak with or chat with an assistant, your conversations will appear here for reference.
          </p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden animate-fade-in">
          {/* Table header - desktop */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-off-white border-b border-border text-xs font-semibold text-text-muted uppercase tracking-wider">
            <div className="col-span-4">Assistant</div>
            <div className="col-span-3">Date & Time</div>
            <div className="col-span-2">Mode</div>
            <div className="col-span-2">Duration</div>
            <div className="col-span-1">Status</div>
          </div>

          {/* Log rows */}
          <div className="divide-y divide-border-light">
            {logs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 hover:bg-off-white/60 transition-colors"
              >
                {/* Assistant */}
                <div className="md:col-span-4 flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    log.mode === 'voice' ? 'bg-teal-50' : 'bg-deep-blue-50'
                  }`}>
                    {log.mode === 'voice' ? (
                      <svg className="w-4 h-4 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10v1a7 7 0 01-14 0v-1"/></svg>
                    ) : (
                      <svg className="w-4 h-4 text-deep-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{log.assistantName}</p>
                    <p className="text-xs text-text-muted md:hidden">
                      {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="hidden md:flex md:col-span-3 items-center text-sm text-text-secondary">
                  {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </div>

                {/* Mode */}
                <div className="hidden md:flex md:col-span-2 items-center">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    log.mode === 'voice' ? 'bg-teal-50 text-teal' : 'bg-deep-blue-50 text-deep-blue'
                  }`}>
                    {log.mode === 'voice' ? 'Voice Call' : 'Chat'}
                  </span>
                </div>

                {/* Duration */}
                <div className="hidden md:flex md:col-span-2 items-center text-sm text-text-secondary font-mono">
                  {log.duration ? formatDuration(log.duration) : '—'}
                </div>

                {/* Status */}
                <div className="hidden md:flex md:col-span-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-success" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function formatDuration(seconds) {
  if (!seconds || seconds < 1) return '< 1s'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}
