export default function CallLogsPage({ logs, loading, onClear, onRefresh }) {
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
        <div className="flex items-center gap-3">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="text-sm text-teal hover:text-teal-hover transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          )}
          {logs.length > 0 && onClear && (
            <button
              onClick={onClear}
              className="text-sm text-text-muted hover:text-error transition-colors cursor-pointer"
            >
              Clear local
            </button>
          )}
        </div>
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
            <div className="col-span-3">Caller</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2">Duration</div>
            <div className="col-span-2">Outcome</div>
            <div className="col-span-2">Sentiment</div>
            <div className="col-span-1">Status</div>
          </div>

          {/* Log rows */}
          <div className="divide-y divide-border-light">
            {logs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 hover:bg-off-white/60 transition-colors"
              >
                {/* Caller */}
                <div className="md:col-span-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-teal-50">
                    <svg className="w-4 h-4 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10v1a7 7 0 01-14 0v-1"/></svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{log.customerName || log.assistantName || 'Unknown'}</p>
                    {log.customerEmail && (
                      <p className="text-xs text-text-muted truncate max-w-[180px]">{log.customerEmail}</p>
                    )}
                    {/* Mobile date */}
                    <p className="text-xs text-text-muted md:hidden">
                      {log.timestamp ? new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="hidden md:flex md:col-span-2 items-center text-sm text-text-secondary">
                  {log.timestamp ? new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                </div>

                {/* Duration */}
                <div className="hidden md:flex md:col-span-2 items-center text-sm text-text-secondary font-mono">
                  {log.duration ? formatDuration(log.duration) : '—'}
                </div>

                {/* Outcome */}
                <div className="hidden md:flex md:col-span-2 items-center">
                  {log.outcome && (
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${outcomeStyle(log.outcome)}`}>
                      {log.outcome}
                    </span>
                  )}
                </div>

                {/* Sentiment */}
                <div className="hidden md:flex md:col-span-2 items-center">
                  {log.sentiment && (
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${sentimentStyle(log.sentiment)}`}>
                      {log.sentiment}
                    </span>
                  )}
                </div>

                {/* Status dot */}
                <div className="hidden md:flex md:col-span-1 items-center">
                  <span className={`w-2 h-2 rounded-full ${
                    log.outcome === 'Resolved' ? 'bg-success' :
                    log.outcome === 'Escalated' ? 'bg-warning' :
                    log.outcome === 'Abandoned' ? 'bg-error' :
                    'bg-text-muted'
                  }`} />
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

function outcomeStyle(outcome) {
  switch (outcome) {
    case 'Resolved': return 'bg-green-50 text-success'
    case 'Escalated': return 'bg-amber-50 text-warning'
    case 'Abandoned': return 'bg-red-50 text-error'
    default: return 'bg-gray-100 text-text-secondary'
  }
}

function sentimentStyle(sentiment) {
  switch (sentiment) {
    case 'Happy':
    case 'Satisfied': return 'bg-green-50 text-success'
    case 'Neutral': return 'bg-gray-100 text-text-secondary'
    case 'Frustrated':
    case 'Angry': return 'bg-red-50 text-error'
    default: return 'bg-gray-100 text-text-secondary'
  }
}
