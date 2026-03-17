'use client'
import { useEffect, useRef, useState } from 'react'
import { Zap, Clock, BarChart3, Target, Monitor } from 'lucide-react'

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: Zap },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'apps', label: 'Apps', icon: Monitor },
  { id: 'focus', label: 'Focus', icon: Target }
]

function DashboardPreview() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="grid grid-cols-4 gap-2">
        {[
          { l: 'Total time', v: '6h 42m', c: '#7C3AED' },
          { l: 'Focus time', v: '4h 18m', c: '#06B6D4' },
          { l: 'Apps used', v: '12', c: '#10B981' },
          { l: 'Sessions', v: '6', c: '#F59E0B' }
        ].map((s) => (
          <div key={s.l} className="rounded-xl p-3" style={{ background: `${s.c}12`, border: `1px solid ${s.c}25` }}>
            <div className="text-lg font-bold" style={{ color: s.c }}>{s.v}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-xl p-3 border border-white/5 bg-white/[0.02]">
          <div className="text-[10px] text-slate-500 mb-2">Activity Today</div>
          <div className="flex items-end gap-0.5" style={{ height: '64px' }}>
            {[1,0,2,5,9,8,7,10,9,7,8,6,9,8,7,5,4,3].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm"
                style={{
                  height: `${h * 10}%`,
                  background: h === 0 ? 'rgba(42,42,85,0.3)'
                    : i >= 14 ? 'linear-gradient(to top,#06B6D4,#22D3EE)'
                    : 'linear-gradient(to top,#7C3AED,#9F67FF)'
                }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-xl p-3 border border-white/5 bg-white/[0.02] flex flex-col items-center justify-center gap-1">
          <div className="text-2xl font-black" style={{
            background: 'linear-gradient(135deg,#9F67FF,#06B6D4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>87</div>
          <div className="text-[9px] text-slate-500 uppercase tracking-wider">Focus Score</div>
        </div>
      </div>

      <div className="rounded-xl p-3 border border-white/5 bg-white/[0.02]">
        <div className="text-[10px] text-slate-500 mb-2">Top Apps Today</div>
        {[
          { n: 'VS Code', t: '3h 12m', p: 78, c: '#7C3AED' },
          { n: 'Chrome', t: '1h 45m', p: 43, c: '#F59E0B' },
          { n: 'Slack', t: '42m', p: 17, c: '#06B6D4' },
          { n: 'Figma', t: '28m', p: 11, c: '#EC4899' },
        ].map((a) => (
          <div key={a.n} className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] text-slate-400 w-14 truncate">{a.n}</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/5">
              <div className="h-full rounded-full" style={{ width: `${a.p}%`, background: a.c }} />
            </div>
            <span className="text-[10px] text-slate-500 font-mono w-10 text-right">{a.t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TimelinePreview() {
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17]
  const blocks = [
    { hour: 9, start: 0, dur: 0.7, color: '#7C3AED', name: 'VS Code' },
    { hour: 9, start: 0.75, dur: 0.25, color: '#F59E0B', name: 'Chrome' },
    { hour: 10, start: 0, dur: 1, color: '#7C3AED', name: 'VS Code' },
    { hour: 11, start: 0, dur: 0.5, color: '#7C3AED', name: 'VS Code' },
    { hour: 11, start: 0.55, dur: 0.45, color: '#06B6D4', name: 'Slack' },
    { hour: 12, start: 0, dur: 0.9, color: '#F59E0B', name: 'Chrome' },
    { hour: 13, start: 0, dur: 0.6, color: '#10B981', name: 'Notion' },
    { hour: 13, start: 0.65, dur: 0.35, color: '#7C3AED', name: 'VS Code' },
    { hour: 14, start: 0, dur: 1, color: '#7C3AED', name: 'VS Code' },
    { hour: 15, start: 0.1, dur: 0.8, color: '#7C3AED', name: 'VS Code' },
    { hour: 16, start: 0, dur: 0.4, color: '#F59E0B', name: 'Chrome' },
    { hour: 16, start: 0.45, dur: 0.55, color: '#7C3AED', name: 'VS Code' },
    { hour: 17, start: 0, dur: 0.5, color: '#06B6D4', name: 'Slack' },
  ]
  return (
    <div className="p-4 flex flex-col gap-1.5">
      {hours.map((h) => {
        const hBlocks = blocks.filter((b) => b.hour === h)
        const label = `${h > 12 ? h - 12 : h}:00 ${h < 12 ? 'AM' : 'PM'}`
        return (
          <div key={h} className="flex items-center gap-3">
            <span className="text-[10px] text-slate-600 font-mono w-14 text-right shrink-0">{label}</span>
            <div className="flex-1 h-5 rounded-md bg-white/[0.03] relative overflow-hidden border border-white/[0.04]">
              {hBlocks.map((b, i) => (
                <div
                  key={i}
                  className="absolute top-0.5 bottom-0.5 rounded-sm"
                  style={{
                    left: `${b.start * 100}%`,
                    width: `${b.dur * 100}%`,
                    background: `${b.color}80`,
                    border: `1px solid ${b.color}`,
                  }}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function AppsPreview() {
  const apps = [
    { n: 'VS Code', cat: 'Coding', t: '3h 12m', p: 100, c: '#7C3AED' },
    { n: 'Chrome', cat: 'Browsing', t: '1h 45m', p: 55, c: '#F59E0B' },
    { n: 'Slack', cat: 'Communication', t: '42m', p: 22, c: '#06B6D4' },
    { n: 'Figma', cat: 'Productivity', t: '28m', p: 15, c: '#EC4899' },
    { n: 'Notion', cat: 'Productivity', t: '18m', p: 9, c: '#10B981' },
    { n: 'Spotify', cat: 'Entertainment', t: '6h 12m', p: 5, c: '#EF4444' },
  ]
  return (
    <div className="p-4 flex flex-col gap-2">
      {apps.map((a, i) => (
        <div key={a.n} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.03] transition-colors">
          <span className="text-[11px] text-slate-600 w-4 font-mono">{i+1}</span>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0"
            style={{ background: `${a.c}20`, color: a.c }}>
            {a.n[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-xs text-white font-medium">{a.n}</span>
              <span className="text-xs text-slate-400">{a.t}</span>
            </div>
            <div className="h-1 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${a.p}%`, background: a.c }} />
            </div>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 rounded-md font-medium shrink-0"
            style={{ background: `${a.c}15`, color: a.c }}>
            {a.cat}
          </span>
        </div>
      ))}
    </div>
  )
}

function FocusPreview() {
  const progress = 0.62
  const r = 70
  const circ = 2 * Math.PI * r
  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <div className="flex gap-2">
        {['Focus · 25m', 'Short Break', 'Long Break'].map((m, i) => (
          <div key={m} className={`px-3 py-1.5 rounded-xl text-[11px] font-medium ${i === 0 ? 'bg-violet text-white' : 'text-slate-500'}`}>
            {m}
          </div>
        ))}
      </div>
      <div className="relative w-40 h-40">
        <svg className="-rotate-90" width="160" height="160">
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(42,42,85,0.6)" strokeWidth="8" />
          <circle cx="80" cy="80" r={r} fill="none" stroke="url(#timerGrad)" strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${progress * circ} ${circ}`} />
          <defs>
            <linearGradient id="timerGrad">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold font-mono" style={{ color: '#7C3AED' }}>15:30</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Focusing</span>
        </div>
      </div>
      <p className="text-xs text-slate-400 italic">"Build the landing page"</p>
      <div className="flex gap-1.5">
        {[1,2,3,4].map((d) => (
          <div key={d} className="w-2.5 h-2.5 rounded-full"
            style={{ background: d <= 2 ? '#7C3AED' : 'rgba(42,42,85,0.6)' }} />
        ))}
        <span className="text-[10px] text-slate-500 ml-1">2 of 4 today</span>
      </div>
    </div>
  )
}

const PREVIEW_MAP = {
  dashboard: DashboardPreview,
  timeline: TimelinePreview,
  apps: AppsPreview,
  focus: FocusPreview
}

export default function AppPreview() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (e) => e.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const Preview = PREVIEW_MAP[activeTab]

  return (
    <section id="preview" ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="tag inline-flex mb-4 reveal">App preview</div>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight" style={{ transitionDelay: '0.1s' }}>
            Beautiful by default.
            <br />
            <span className="gradient-text">Powerful underneath.</span>
          </h2>
        </div>

        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          {/* Window chrome */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl blur-2xl opacity-20"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }} />
            <div className="relative glass-bright rounded-3xl overflow-hidden border border-violet/20"
              style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}>

              {/* Title bar */}
              <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05] bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-1 flex items-center gap-1.5 justify-center">
                  <div className="w-4 h-4 rounded-md bg-gradient-to-br from-violet to-cyan-brand flex items-center justify-center">
                    <Zap size={8} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-white/60">FocusFlow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-slate-500">Tracking</span>
                </div>
              </div>

              {/* App layout */}
              <div className="flex" style={{ minHeight: '380px' }}>
                {/* Sidebar */}
                <div className="w-[130px] border-r border-white/[0.04] p-3 flex flex-col gap-1">
                  {TABS.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-[11px] font-medium w-full text-left transition-all ${
                        activeTab === tab.id
                          ? 'bg-violet/20 text-white border border-violet/30'
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <tab.icon size={12} />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden">
                  <Preview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
