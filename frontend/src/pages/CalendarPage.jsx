import { useState, useMemo } from 'react'
import { useAppointments } from '../hooks/useAppointments'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function CalendarPage() {
  const { appointments, loading, refresh } = useAppointments()
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState(null)

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay()
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate()

    const days = []

    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, inMonth: false, date: null })
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      days.push({ day: d, inMonth: true, date: dateStr })
    }

    // Next month padding
    const remaining = 42 - days.length
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, inMonth: false, date: null })
    }

    return days
  }, [currentMonth, currentYear])

  const appointmentsByDate = useMemo(() => {
    const map = {}
    appointments.forEach((a) => {
      if (!map[a.date]) map[a.date] = []
      map[a.date].push(a)
    })
    return map
  }, [appointments])

  const selectedAppts = selectedDate ? (appointmentsByDate[selectedDate] || []) : []
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1) }
    else setCurrentMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1) }
    else setCurrentMonth(m => m + 1)
  }

  // Upcoming appointments
  const upcoming = appointments
    .filter(a => a.date >= todayStr && a.status !== 'Completed')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5)

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Calendar</h1>
          <p className="text-text-secondary mt-1">View your booked appointments and upcoming calls</p>
        </div>
        <button
          onClick={refresh}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-deep-blue border border-border rounded-lg hover:bg-light-grey transition-colors cursor-pointer"
        >
          <svg className={`w-4 h-4 ${loading ? 'spin-slow' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="23,4 23,10 17,10" />
            <polyline points="1,20 1,14 7,14" />
            <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
          </svg>
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar grid */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6 animate-fade-in">
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-light-grey transition-colors cursor-pointer">
              <svg className="w-5 h-5 text-text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="15,18 9,12 15,6"/></svg>
            </button>
            <h2 className="text-lg font-semibold text-text-primary">
              {MONTHS[currentMonth]} {currentYear}
            </h2>
            <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-light-grey transition-colors cursor-pointer">
              <svg className="w-5 h-5 text-text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-text-muted uppercase tracking-wider py-2">
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((cell, i) => {
              const hasAppts = cell.date && appointmentsByDate[cell.date]
              const isToday = cell.date === todayStr
              const isSelected = cell.date === selectedDate

              return (
                <button
                  key={i}
                  onClick={() => cell.date && setSelectedDate(cell.date === selectedDate ? null : cell.date)}
                  disabled={!cell.inMonth}
                  className={`
                    relative h-12 md:h-14 rounded-lg flex flex-col items-center justify-center
                    transition-all duration-150 cursor-pointer text-sm
                    ${!cell.inMonth ? 'text-text-muted/40 cursor-default' : 'text-text-primary hover:bg-light-grey'}
                    ${isToday ? 'font-bold' : 'font-medium'}
                    ${isSelected ? 'bg-deep-blue text-white hover:bg-deep-blue' : ''}
                    ${isToday && !isSelected ? 'ring-2 ring-teal ring-inset' : ''}
                  `}
                >
                  <span>{cell.day}</span>
                  {hasAppts && (
                    <div className="flex gap-0.5 mt-0.5">
                      {appointmentsByDate[cell.date].slice(0, 3).map((_, j) => (
                        <span
                          key={j}
                          className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-teal'}`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sidebar: selected date details or upcoming */}
        <div className="space-y-6">
          {/* Selected date appointments */}
          {selectedDate && (
            <div className="bg-card rounded-xl border border-border p-5 animate-scale-in">
              <h3 className="text-sm font-semibold text-text-primary mb-3">
                {new Date(selectedDate + 'T00:00:00').toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              {selectedAppts.length === 0 ? (
                <p className="text-sm text-text-muted py-4 text-center">No appointments on this day</p>
              ) : (
                <div className="space-y-3">
                  {selectedAppts.map((appt) => (
                    <AppointmentCard key={appt.id} appointment={appt} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Upcoming appointments */}
          <div className="bg-card rounded-xl border border-border p-5 animate-fade-in">
            <h3 className="text-sm font-semibold text-text-primary mb-3">Upcoming Appointments</h3>
            {upcoming.length === 0 ? (
              <div className="py-6 text-center">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <p className="text-sm text-text-muted">No upcoming appointments</p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcoming.map((appt) => (
                  <AppointmentCard key={appt.id} appointment={appt} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function AppointmentCard({ appointment }) {
  const statusStyles = {
    Confirmed: 'bg-success-light text-success',
    Pending: 'bg-warning-light text-warning',
    Completed: 'bg-deep-blue-50 text-deep-blue',
    Cancelled: 'bg-error-light text-error',
  }

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-off-white hover:bg-light-grey transition-colors">
      <div className="w-1 h-full min-h-[40px] rounded-full bg-teal flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-primary truncate">{appointment.title}</p>
        <div className="flex items-center gap-2 mt-1">
          <svg className="w-3 h-3 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
          </svg>
          <span className="text-xs text-text-muted">{appointment.time}</span>
          <span className="text-xs text-text-muted">with {appointment.assistant}</span>
        </div>
      </div>
      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${statusStyles[appointment.status] || statusStyles.Pending}`}>
        {appointment.status}
      </span>
    </div>
  )
}
