import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Calendar, Download } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts'
import { formatDuration, getLast7Days, getLast30Days, CATEGORY_CONFIG } from '../utils'
import { TimeTooltip } from '../components/CustomTooltip'

const RANGE_OPTIONS = [
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' }
]

export default function Reports() {
  const [range, setRange] = useState('7d')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!window.focusflow) { setLoading(false); return }
    setLoading(true)
    const days = range === '7d' ? getLast7Days() : getLast30Days()
    const startDate = days[0]
    const endDate = days[days.length - 1]
    window.focusflow.data.range(startDate, endDate).then((result) => {
      setData(result)
      setLoading(false)
    })
  }, [range])

  const days = range === '7d' ? getLast7Days() : getLast30Days()

  const dailyData = days.map((d) => {
    const dayData = data?.byDate?.[d] || { totalTime: 0, sessions: 0, categoryBreakdown: {} }
    const shortDate = new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
    return {
      date: shortDate,
      fullDate: d,
      total: dayData.totalTime,
      coding: dayData.categoryBreakdown?.coding || 0,
      browsing: dayData.categoryBreakdown?.browsing || 0,
      communication: dayData.categoryBreakdown?.communication || 0,
      productivity: dayData.categoryBreakdown?.productivity || 0,
      entertainment: dayData.categoryBreakdown?.entertainment || 0,
      other: dayData.categoryBreakdown?.other || 0
    }
  })

  const totalTime = data?.totalTime || 0
  const avgDaily = days.length ? Math.round(totalTime / days.length) : 0
  const peakDay = [...dailyData].sort((a, b) => b.total - a.total)[0]

  const topApps = (data?.topApps || []).slice(0, 8)
  const maxAppTime = topApps[0]?.totalTime || 1

  // Category totals for the period
  const catTotals = {}
  for (const d of dailyData) {
    for (const cat of Object.keys(CATEGORY_CONFIG)) {
      catTotals[cat] = (catTotals[cat] || 0) + (d[cat] || 0)
    }
  }

  const catData = Object.entries(catTotals)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_CONFIG[key]?.label || key,
      value,
      color: CATEGORY_CONFIG[key]?.color || '#6B7280'
    }))
    .sort((a, b) => b.value - a.value)

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Reports</h1>
          <p className="text-sm text-text-secondary mt-0.5">Trends and insights over time</p>
        </div>
        <div className="flex items-center gap-2">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setRange(opt.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                range === opt.id
                  ? 'bg-accent-amber text-bg-primary border-accent-amber'
                  : 'bg-bg-card text-text-secondary border-border-subtle hover:text-text-primary hover:border-border'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <p className="text-xs text-text-muted uppercase tracking-wider">Total tracked</p>
          <p className="text-3xl font-bold gradient-text mt-2">{formatDuration(totalTime)}</p>
          <p className="text-xs text-text-secondary mt-1">{range === '7d' ? '7-day' : '30-day'} total</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-text-muted uppercase tracking-wider">Daily average</p>
          <p className="text-3xl font-bold text-text-primary mt-2">{formatDuration(avgDaily)}</p>
          <p className="text-xs text-text-secondary mt-1">per day</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-text-muted uppercase tracking-wider">Peak day</p>
          <p className="text-3xl font-bold text-text-primary mt-2">{formatDuration(peakDay?.total || 0)}</p>
          <p className="text-xs text-text-secondary mt-1">{peakDay?.date || '—'}</p>
        </div>
      </div>

      {/* Daily bar chart */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Daily Activity</h2>
            <p className="text-xs text-text-muted mt-0.5">Time tracked per day</p>
          </div>
        </div>
        {loading ? (
          <div className="h-48 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-accent-amber border-t-transparent animate-spin" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData} barSize={range === '7d' ? 24 : 12}>
              <XAxis
                dataKey="date"
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                content={<TimeTooltip />}
                cursor={{ fill: 'rgba(245,158,11,0.06)', radius: 6 }}
              />
              <Bar dataKey="total" radius={[5, 5, 0, 0]}>
                {dailyData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={
                      entry.fullDate === new Date().toISOString().split('T')[0]
                        ? 'url(#todayGradient)'
                        : entry.total > 0
                          ? 'url(#dayGradient)'
                          : 'rgba(44,38,32,0.4)'
                    }
                  />
                ))}
              </Bar>
              <defs>
                <linearGradient id="dayGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#F59E0B50" />
                </linearGradient>
                <linearGradient id="todayGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FCD34D" />
                  <stop offset="100%" stopColor="#FCD34D50" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Category stacked chart + top apps */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold text-text-primary mb-4">Category Breakdown</h2>
          {catData.length > 0 ? (
            <div className="flex flex-col gap-3">
              {catData.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                      <span className="text-sm text-text-primary">{cat.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-text-primary">{formatDuration(cat.value)}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${(cat.value / totalTime) * 100}%`,
                        background: cat.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-32 text-text-muted text-sm">
              No data for this period
            </div>
          )}
        </div>

        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold text-text-primary mb-4">Top Apps This Period</h2>
          {topApps.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {topApps.map((app, i) => {
                const cfg = CATEGORY_CONFIG[app.category] || CATEGORY_CONFIG.other
                return (
                  <div key={app.appName} className="flex items-center gap-3">
                    <span className="text-xs text-text-muted w-4 text-right font-mono">{i + 1}</span>
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0"
                      style={{ background: `${cfg.color}20`, color: cfg.color }}
                    >
                      {app.displayName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-text-primary truncate">{app.displayName}</span>
                        <span className="text-xs text-text-secondary ml-2">{formatDuration(app.totalTime)}</span>
                      </div>
                      <div className="progress-bar mt-1">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${(app.totalTime / maxAppTime) * 100}%`,
                            background: cfg.color
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-32 text-text-muted text-sm">
              No data for this period
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
