import { useState, useEffect, useCallback } from 'react'
import { Clock, Zap, Target, TrendingUp, Coffee, MonitorSpeaker } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import StatsCard from '../components/StatsCard'
import { TimeTooltip } from '../components/CustomTooltip'
import { formatDuration, getFocusScore, CATEGORY_CONFIG } from '../utils'

function FocusRing({ score }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const dash = (score / 100) * circumference

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="128" height="128">
        <circle
          cx="64" cy="64" r={radius}
          fill="none"
          stroke="rgba(44,38,32,0.7)"
          strokeWidth="7"
        />
        <circle
          cx="64" cy="64" r={radius}
          fill="none"
          stroke="url(#focusGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
        <defs>
          <linearGradient id="focusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <p className="text-3xl font-bold gradient-text">{score}</p>
        <p className="text-[10px] text-text-muted mt-0.5 uppercase tracking-widest">Score</p>
      </div>
    </div>
  )
}

function AppRow({ app, rank, maxTime }) {
  const pct = maxTime ? (app.totalTime / maxTime) * 100 : 0
  const cfg = CATEGORY_CONFIG[app.category] || CATEGORY_CONFIG.other

  return (
    <div className="flex items-center gap-3 group">
      <span className="text-xs text-text-muted w-4 text-right font-mono">{rank}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-text-primary font-medium truncate">{app.displayName}</span>
          <span className="text-xs text-text-secondary ml-2 shrink-0 font-mono">{formatDuration(app.totalTime)}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%`, background: cfg.color }} />
        </div>
      </div>
      <span
        className="text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0"
        style={{ background: `${cfg.color}18`, color: cfg.color }}
      >
        {cfg.label}
      </span>
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!window.focusflow) { setLoading(false); return }
    try {
      const result = await window.focusflow.data.today()
      setData(result)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const interval = setInterval(load, 30000)
    if (window.focusflow) window.focusflow.tracking.onSessionEnded(() => load())
    return () => clearInterval(interval)
  }, [load])

  const now = new Date()
  const greeting =
    now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening'

  const totalTime = data?.totalTime || 0
  const focusTime = data?.focusTime || 0
  const focusScore = data?.categoryBreakdown ? getFocusScore(data.categoryBreakdown) : 0
  const topApps = data?.topApps || []
  const maxAppTime = topApps[0]?.totalTime || 1

  const hourlyData = (data?.hourlyBreakdown || [])
    .filter((h) => h.hour >= 7 && h.hour <= 22)
    .map((h) => ({
      hour: `${h.hour % 12 || 12}${h.hour < 12 ? 'a' : 'p'}`,
      time: h.totalTime
    }))

  const catData = Object.entries(data?.categoryBreakdown || {})
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_CONFIG[key]?.label || key,
      value,
      color: CATEGORY_CONFIG[key]?.color || '#6B7280'
    }))
    .sort((a, b) => b.value - a.value)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-3">
          <div className="w-7 h-7 rounded-full border-2 border-accent-amber border-t-transparent animate-spin" />
          <p className="text-text-muted text-sm">Loading your data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-text-primary">{greeting}</h1>
          <p className="text-sm text-text-muted mt-0.5">
            {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        {totalTime > 0 && (
          <div className="glass-card px-3.5 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-ring" />
            <span className="text-xs text-text-secondary">
              <span className="text-text-primary font-semibold font-mono">{formatDuration(totalTime)}</span> tracked today
            </span>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3">
        <StatsCard icon={Clock}         label="Total time today"     value={formatDuration(totalTime)} color="#F59E0B" />
        <StatsCard icon={Zap}           label="Deep focus time"      value={formatDuration(focusTime)} color="#0D9488" />
        <StatsCard icon={MonitorSpeaker} label="Apps used"           value={topApps.length}            color="#3B82F6" />
        <StatsCard icon={Target}        label="Sessions completed"   value={data?.focusSessions?.filter((s) => s.completed).length || 0} color="#22C55E" />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-3 gap-4">
        {/* Hourly activity */}
        <div className="col-span-2 glass-card p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-text-primary">Activity Today</h2>
            <p className="text-xs text-text-muted mt-0.5">Tracked time per hour</p>
          </div>
          {hourlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={170}>
              <BarChart data={hourlyData} barSize={12}>
                <XAxis
                  dataKey="hour"
                  tick={{ fill: '#57534E', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  content={<TimeTooltip />}
                  cursor={{ fill: 'rgba(245,158,11,0.07)', radius: 6 }}
                />
                <Bar dataKey="time" radius={[4, 4, 0, 0]}>
                  {hourlyData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.time > 0 ? 'url(#barGrad)' : 'rgba(44,38,32,0.5)'}
                    />
                  ))}
                </Bar>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#F59E0B50" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-44 flex flex-col items-center justify-center text-text-muted">
              <TrendingUp size={22} className="mb-2 opacity-30" />
              <p className="text-sm">No activity yet</p>
              <p className="text-xs mt-1 opacity-60">Start using your computer to see data</p>
            </div>
          )}
        </div>

        {/* Focus ring + category breakdown */}
        <div className="glass-card p-5 flex flex-col items-center gap-4">
          <div className="text-center">
            <h2 className="text-sm font-semibold text-text-primary">Focus Score</h2>
            <p className="text-xs text-text-muted mt-0.5">Based on today's activity</p>
          </div>
          <FocusRing score={focusScore} />
          <div className="w-full flex flex-col gap-1.5">
            {catData.slice(0, 4).map((cat) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: cat.color }} />
                <span className="text-xs text-text-secondary flex-1 truncate">{cat.name}</span>
                <span className="text-xs text-text-primary font-mono">{formatDuration(cat.value)}</span>
              </div>
            ))}
            {catData.length === 0 && (
              <p className="text-xs text-text-muted text-center py-2">No data yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Top Apps */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Top Apps Today</h2>
            <p className="text-xs text-text-muted mt-0.5">{topApps.length} apps tracked</p>
          </div>
        </div>
        {topApps.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {topApps.slice(0, 10).map((app, i) => (
              <AppRow key={app.appName} app={app} rank={i + 1} maxTime={maxAppTime} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-20 text-text-muted">
            <Coffee size={18} className="mb-2 opacity-30" />
            <p className="text-sm">No apps tracked yet today</p>
          </div>
        )}
      </div>
    </div>
  )
}
