import { useState, useCallback } from 'react'
import Layout from './components/layout/Layout'
import ConversationPanel from './components/conversation/ConversationPanel'
import HomePage from './pages/HomePage'
import AssistantsPage from './pages/AssistantsPage'
import CalendarPage from './pages/CalendarPage'
import CallLogsPage from './pages/CallLogsPage'
import { useCallLogs } from './hooks/useCallLogs'

export default function App() {
  const [page, setPage] = useState('home')
  const [conversation, setConversation] = useState(null) // { assistant, mode }
  const { logs, loading: logsLoading, addLog, clearLogs, refresh: refreshLogs } = useCallLogs()

  const openConversation = useCallback((assistant, mode) => {
    setConversation({ assistant, mode })
  }, [])

  const handleStartVoice = useCallback((assistant) => {
    openConversation(assistant, 'voice')
  }, [openConversation])

  const handleStartChat = useCallback((assistant) => {
    openConversation(assistant, 'chat')
  }, [openConversation])

  const handleCallEnd = useCallback((data) => {
    if (conversation) {
      addLog({
        assistantId: conversation.assistant.id,
        assistantName: conversation.assistant.name,
        mode: data?.mode || conversation.mode,
        duration: data?.duration || 0,
      })
    }
  }, [conversation, addLog])

  const handleCloseConversation = useCallback(() => {
    setConversation(null)
  }, [])

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <HomePage
            logs={logs}
            onNavigate={setPage}
            onStartVoice={handleStartVoice}
            onStartChat={handleStartChat}
          />
        )
      case 'assistants':
        return (
          <AssistantsPage
            onStartVoice={handleStartVoice}
            onStartChat={handleStartChat}
          />
        )
      case 'calendar':
        return <CalendarPage />
      case 'logs':
        return <CallLogsPage logs={logs} loading={logsLoading} onClear={clearLogs} onRefresh={refreshLogs} />
      default:
        return null
    }
  }

  return (
    <>
      <Layout activePage={page} onNavigate={setPage}>
        {renderPage()}
      </Layout>

      {conversation && (
        <ConversationPanel
          assistant={conversation.assistant}
          onClose={handleCloseConversation}
          onCallEnd={handleCallEnd}
        />
      )}
    </>
  )
}
