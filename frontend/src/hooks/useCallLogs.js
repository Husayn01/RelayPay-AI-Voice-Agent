import { useState, useEffect, useCallback } from 'react'

const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY || ''
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID || ''
const AIRTABLE_TABLE_ID = import.meta.env.VITE_AIRTABLE_CALL_LOGS_TABLE || ''
const STORAGE_KEY = 'relaypay_call_logs'

function isAirtableConfigured() {
  return AIRTABLE_API_KEY && AIRTABLE_API_KEY !== 'YOUR_AIRTABLE_PERSONAL_ACCESS_TOKEN' && AIRTABLE_BASE_ID && AIRTABLE_TABLE_ID
}

function loadLocalLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveLocalLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
}

async function fetchFromAirtable() {
  const tableRef = AIRTABLE_TABLE_ID || 'Call Logs'
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableRef)}?sort[0][field]=Timestamp&sort[0][direction]=desc&maxRecords=50`

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}` },
  })
  if (!res.ok) throw new Error(`Airtable API error: ${res.status}`)
  const data = await res.json()

  return data.records.map((rec) => {
    const f = rec.fields
    return {
      id: rec.id,
      callId: f['Call ID'] || '',
      timestamp: rec.createdTime || '',
      assistantName: 'Support Agent',
      customerName: f['Customer Name'] || '',
      customerEmail: f['Customer Email'] || '',
      mode: 'voice',
      duration: f['Call Duration'] || 0,
      summary: f['Call Summary'] || '',
      outcome: f['Call Outcome'] || '',
      sentiment: f['User Sentiment'] || '',
      recordingUrl: f['Recording URL'] || '',
      status: f['Call Outcome'] || 'completed',
    }
  })
}

export function useCallLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(false)
  const [source, setSource] = useState('local') // 'airtable' or 'local'

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      if (isAirtableConfigured()) {
        const data = await fetchFromAirtable()
        setLogs(data)
        setSource('airtable')
      } else {
        setLogs(loadLocalLogs())
        setSource('local')
      }
    } catch {
      // Fallback to localStorage
      setLogs(loadLocalLogs())
      setSource('local')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const addLog = useCallback((log) => {
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      ...log,
    }
    setLogs((prev) => {
      const updated = [entry, ...prev].slice(0, 50)
      saveLocalLogs(updated)
      return updated
    })
    return entry
  }, [])

  const clearLogs = useCallback(() => {
    setLogs([])
    saveLocalLogs([])
  }, [])

  return { logs, loading, source, addLog, clearLogs, refresh }
}
