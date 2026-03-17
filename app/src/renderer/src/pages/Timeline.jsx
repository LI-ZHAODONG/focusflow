import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { formatTime, formatDuration, getDateLabel, CATEGORY_CONFIG } from '../utils'

function TimelineBlock({ session, totalDaySeconds, dayStart }) {
  const startSec = (new Date(session.startTime) - dayStart) / 1000
  const pct = (startSec / totalDaySeconds) * 100
  const widthPct = ((session.duration || 0) / totalDaySeconds) * 100
  const cfg = CATEGORY_CONFIG[session.category] || CATEGORY_CONFIG.other
  const minWidth = Math.max(widthPct, 0.3)

  return (
    <div
      className="absolute top-0 bottom-0 rounded-sm group cursor-default"
      style={{
        left: `${pct}%`,
        width: `${minWidth}%`,
        background: `${cfg.color}80`,
        border: `1px solid ${cfg.color}`,
        minWidth: '4px'
      }}
      title={`${session.displayName} — ${formatDuration(session.duration)}\n${formatTime(session.startTime)}`}
    >
      {widthPct > 3 && (
        <span className="absolute inset-0 flex items-center px-1 text-[9px] text-white font-medium truncate">
          {session.displayName || session.appName}
        </span>
      )}
      {/* Tooltip */}
      <div className="absolute bottom-full left-0 mb-1 hidden group-hover:flex flex-col glass-card px-2 py-1.5 text-xs whitespace-nowrap z-10 pointer-events-none">
        <span className="font-medium text-text-primary">{session.displayName || session.appName}</span>
        <span className="text-text-secondary">{formatTime(session.startTime)} — {formatTime(session.endTime)}</span>
        <span style={{ color: cfg.color }}>{formatDuration(session.duration)}</span>
      </div>
    </div>
  )
}

function HourRow({ hour, sessions, dayStart }) {
  const rowStart = new Date(dayStart.getTime() + hour * 3600 * 1000)
  const rowEnd = new Date(rowStart.getTime() + 3600 * 1000)
  const rowSessions = sessions.filter((s) => {
    if (!s.startTime) return false
    const st = new Date(s.startTime)
    const en = s.endTime ? new Date(s.endTime) : new Date(st.getTime() + (s.duration || 0) * 1000)
    return st < rowEnd && en > rowStart
  })

  const label = `${hour % 12 || 12}:00 ${hour < 12 ? 'AM' : 'PM'}`
  const totalHourTime = rowSessions.reduce((a, s) => a + (s.duration || 0), 0)

  return (
    <div className="flex items-stretch gap-3 min-h-[36px] group">
      <div className="w-16 shrink-0 text-right text-[11px] text-text-muted font-mono pt-2">
        {label}
      </div>
      <div className="flex-1 relative border-t border-border-subtle mt-2">
        <div className="absolute inset-0 flex items-center">
          {rowSessions.map((s) => {
            const relStart = Math.max(new Date(s.startTime) - rowStart, 0) / 1000
            const dur = Math.min(s.duration || 0, 3600 - relStart)
            const left = (relStart / 3600) * 100
            const width = (dur / 3600) * 100
            const cfg = CATEGORY_CONFIG[s.category] || CATEGORY_CONFIG.other
            return (
              <div
                key={s.id}
                className="absolute h-6 rounded-sm group/block cursor-default"
                style={{
                  left: `${left}%`,
                  width: `${Math.max(width, 0.5)}%`,
                  background: `${cfg.color}70`,
                  border: `1px solid ${cfg.color}90`,
                  minWidth: '3px'
                }}
                title={`${s.displayName || s.appName}\n${formatTime(s.startTime)} — ${formatDuration(s.duration)}`}
              >
                {width > 5 && (
                  <span className="absolute inset-0 flex items-center px-1 text-[9px] text-white truncate">
                    {s.displayName || s.appName}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className="w-14 shrink-0 text-xs text-text-muted pt-2 font-mono">
        {totalHourTime > 60 && formatDuration(totalHourTime)}
      </div>
    </div>
  )
}

export default function Timeline() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!window.focusflow) { setLoading(false); return }
    setLoading(true)
    window.focusflow.data.date(selectedDate).then((result) => {
      setData(result)
      setLoading(false)
    })
  }, [selectedDate])

  const changeDate = (delta) => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + delta)
    const str = d.toISOString().split('T')[0]
    if (str <= new Date().toISOString().split('T')[0]) {
      setSelectedDate(str)
    }
  }

  const sessions = data?.sessions || []
  const dayStart = new Date(`${selectedDate}T00:00:00`)
  const workHours = Array.from({ length: 17 }, (_, i) => i + 6) // 6am - 10pm

  // Find active hours
  const activeHours = new Set(
    sessions.map((s) => s.startTime ? new Date(s.startTime).getHours() : -1)
  )

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Timeline</h1>
          <p className="text-sm text-text-secondary mt-0.5">Hour-by-hour activity breakdown</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => changeDate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-card border border-border-subtle hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          <div className="glass-card px-4 py-2 flex items-center gap-2 min-w-[140px] justify-center">
            <Calendar size={13} className="text-accent-violet" />
            <span className="text-sm font-medium text-text-primary">{getDateLabel(selectedDate)}</span>
          </div>
          <button
            onClick={() => changeDate(1)}
            disabled={selectedDate >= new Date().toISOString().split('T')[0]}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-card border border-border-subtle hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Stats for the day */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4">
          <p className="text-xs text-text-muted">Total tracked</p>
          <p className="text-xl font-bold text-text-primary mt-1">
            {formatDuration(data?.totalTime || 0)}
          </p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs text-text-muted">Sessions</p>
          <p className="text-xl font-bold text-text-primary mt-1">{sessions.length}</p>
        </div>
        <div className="glass-card p-4">
          <p className="text-xs text-text-muted">Most used</p>
          <p className="text-xl font-bold text-text-primary mt-1 truncate">
            {data?.topApps?.[0]?.displayName || '—'}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-text-primary">Activity Timeline</h2>
          {/* Legend */}
          <div className="flex items-center gap-3">
            {Object.entries(CATEGORY_CONFIG)
              .filter(([k]) => sessions.some((s) => s.category === k))
              .slice(0, 5)
              .map(([key, cfg]) => (
                <div key={key} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: cfg.color }} />
                  <span className="text-[10px] text-text-muted">{cfg.label}</span>
                </div>
              ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 rounded-full border-2 border-accent-violet border-t-transparent animate-spin" />
          </div>
        ) : sessions.length > 0 ? (
          <div className="flex flex-col gap-0">
            {workHours.map((h) => (
              <HourRow
                key={h}
                hour={h}
                sessions={sessions}
                dayStart={dayStart}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <Calendar size={24} className="mb-2 opacity-40" />
            <p className="text-sm">No activity recorded for this day</p>
          </div>
        )}
      </div>
    </div>
  )
}
