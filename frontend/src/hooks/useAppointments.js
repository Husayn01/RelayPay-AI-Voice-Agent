import { useState, useEffect, useCallback } from 'react'

const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY || ''
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID || ''
const AIRTABLE_TABLE_ID = import.meta.env.VITE_AIRTABLE_ESCALATIONS_TABLE || ''

function isConfigured() {
  return AIRTABLE_API_KEY && AIRTABLE_API_KEY !== 'YOUR_AIRTABLE_PERSONAL_ACCESS_TOKEN' && AIRTABLE_BASE_ID
}

// Demo data shown when Airtable is not configured
const DEMO_APPOINTMENTS = [
  {
    id: 'demo-1',
    title: 'Payment Dispute Review',
    date: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0],
    time: '10:00 AM',
    assistant: 'Amara Osei',
    status: 'Confirmed',
  },
  {
    id: 'demo-2',
    title: 'Onboarding Walkthrough',
    date: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    time: '2:30 PM',
    assistant: 'Daniel Adeyemi',
    status: 'Confirmed',
  },
  {
    id: 'demo-3',
    title: 'Compliance Document Review',
    date: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
    time: '11:00 AM',
    assistant: 'Fatima Hassan',
    status: 'Pending',
  },
]

function parseAppointmentTime(raw) {
  if (!raw) return { date: '', time: '' }
  // Try ISO format first
  const d = new Date(raw)
  if (!isNaN(d.getTime())) {
    return {
      date: d.toISOString().split('T')[0],
      time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  }
  // If it's a natural string like "Monday at 2pm", return as-is
  return { date: '', time: raw }
}

async function fetchFromAirtable() {
  const tableRef = AIRTABLE_TABLE_ID || 'Escalations'
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(tableRef)}?filterByFormula=AND({Call Booked}=TRUE(),{Appointment Time}!='')&sort[0][field]=Appointment Time&sort[0][direction]=desc`

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}` },
  })
  if (!res.ok) throw new Error(`Airtable API error: ${res.status}`)
  const data = await res.json()

  return data.records.map((rec) => {
    const f = rec.fields
    const { date, time } = parseAppointmentTime(f['Appointment Time'])
    const category = f['Category'] || 'other'
    const statusMap = { 'Open': 'Pending', 'In Progress': 'Confirmed', 'Closed': 'Completed' }

    return {
      id: rec.id,
      title: f['Escalation Reason'] || `${category.charAt(0).toUpperCase() + category.slice(1)} Support Call`,
      date,
      time,
      userName: f['User Name'] || '',
      userEmail: f['User Email'] || '',
      category,
      assistant: 'Support Team',
      status: statusMap[f['Status']] || f['Status'] || 'Pending',
    }
  })
}

export function useAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (isConfigured()) {
        const data = await fetchFromAirtable()
        setAppointments(data)
      } else {
        setAppointments(DEMO_APPOINTMENTS)
      }
    } catch (err) {
      setError(err.message)
      setAppointments(DEMO_APPOINTMENTS)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { appointments, loading, error, refresh }
}
