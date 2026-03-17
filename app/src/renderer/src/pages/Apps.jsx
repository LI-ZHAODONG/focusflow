import { useState, useEffect } from 'react'
import { Search, AppWindow, ChevronDown } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { formatDuration, formatPercent, CATEGORY_CONFIG } from '../utils'

const CATEGORIES = ['all', ...Object.keys(CATEGORY_CONFIG)]

export default function Apps() {
  const [data, setData] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('time')

  useEffect(() => {
    if (!window.focusflow) return
    window.focusflow.data.today().then(setData)
    const interval = setInterval(() => {
      window.focusflow.data.today().then(setData)
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const allApps = data?.topApps || []
  const totalTime = data?.totalTime || 1

  const filtered = allApps
    .filter((a) => {
      if (filter !== 'all' && a.category !== filter) return false
      if (search && !a.displayName.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'time') return b.totalTime - a.totalTime
      if (sortBy === 'sessions') return b.sessionCount - a.sessionCount
      return a.displayName.localeCompare(b.displayName)
    })

  const catData = Object.entries(data?.categoryBreakdown || {})
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_CONFIG[key]?.label || key,
      value,
      color: CATEGORY_CONFIG[key]?.color || '#6B7280'
    }))
    .sort((a, b) => b.value - a.value)

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-text-primary">Apps</h1>
        <p className="text-sm text-text-secondary mt-0.5">Application usage breakdown</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Pie chart */}
        <div className="glass-card p-5 flex flex-col">
          <h2 className="text-sm font-semibold text-text-primary mb-3">By Category</h2>
          {catData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={catData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {catData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => formatDuration(v)}
                    contentStyle={{
                      background: '#1A1612',
                      border: '1px solid #3D3530',
                      borderRadius: 8,
                      fontSize: 12
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1.5 mt-2">
                {catData.map((c) => (
                  <div key={c.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: c.color }} />
                    <span className="text-xs text-text-secondary flex-1">{c.name}</span>
                    <span className="text-xs text-text-primary font-medium">{formatDuration(c.value)}</span>
                    <span className="text-xs text-text-muted">{formatPercent(c.value, totalTime)}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted text-sm">
              No data yet
            </div>
          )}
        </div>

        {/* Apps table */}
        <div className="col-span-2 glass-card p-5 flex flex-col gap-4">
          {/* Filters */}
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2 bg-bg-card border border-border-subtle rounded-xl px-3 py-2">
              <Search size={13} className="text-text-muted shrink-0" />
              <input
                type="text"
                placeholder="Search apps..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-card border border-border-subtle rounded-xl px-3 py-2 text-sm text-text-primary outline-none"
            >
              <option value="time">Sort: Time</option>
              <option value="sessions">Sort: Sessions</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>

          {/* Category filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.slice(0, 6).map((cat) => {
              const cfg = CATEGORY_CONFIG[cat]
              const isAll = cat === 'all'
              const active = filter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all border ${
                    active
                      ? 'text-white border-transparent'
                      : 'text-text-secondary border-border-subtle hover:border-border bg-transparent'
                  }`}
                  style={
                    active
                      ? { background: isAll ? '#F59E0B' : cfg?.color, borderColor: 'transparent' }
                      : {}
                  }
                >
                  {isAll ? 'All' : cfg?.label}
                </button>
              )
            })}
          </div>

          {/* App list */}
          <div className="flex flex-col gap-1 overflow-y-auto max-h-80">
            {filtered.length > 0 ? (
              filtered.map((app, i) => {
                const cfg = CATEGORY_CONFIG[app.category] || CATEGORY_CONFIG.other
                const pct = formatPercent(app.totalTime, totalTime)
                return (
                  <div
                    key={app.appName}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bg-hover transition-colors group"
                  >
                    <span className="text-xs text-text-muted w-5 text-right font-mono">{i + 1}</span>
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
                      style={{ background: `${cfg.color}20`, color: cfg.color }}
                    >
                      {app.displayName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-primary font-medium truncate">{app.displayName}</span>
                        <span className="text-sm font-semibold text-text-primary ml-4">{formatDuration(app.totalTime)}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="progress-bar flex-1">
                          <div
                            className="progress-fill"
                            style={{ width: `${pct}%`, background: cfg.color }}
                          />
                        </div>
                        <span className="text-[10px] text-text-muted">{pct}%</span>
                        <span className="text-[10px] text-text-muted">{app.sessionCount} sessions</span>
                      </div>
                    </div>
                    <span
                      className="text-[10px] px-2 py-1 rounded-md font-medium shrink-0"
                      style={{ background: `${cfg.color}15`, color: cfg.color }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                )
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-text-muted">
                <AppWindow size={20} className="mb-2 opacity-40" />
                <p className="text-sm">No apps match your filter</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
