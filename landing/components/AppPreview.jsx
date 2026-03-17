'use client'
import { useEffect, useRef, useState } from 'react'
import { Clock, BarChart3, Target, Monitor, LayoutDashboard } from 'lucide-react'

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'apps', label: 'Apps', icon: Monitor },
  { id: 'focus', label: 'Focus', icon: Target }
]

const APP_DARK = '#0C0A07'
const CARD_DARK = '#131009'
const BORDER_DARK = '#2C2620'
const TEXT_MUTED = '#57534E'
const TEXT_SEC = '#A8A29E'

function DashboardPreview() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="grid grid-cols-4 gap-2">
        {[
          { l: 'Total time', v: '6h 42m', c: '#F59E0B' },
          { l: 'Focus time', v: '4h 18m', c: '#0D9488' },
          { l: 'Apps used', v: '12',     c: '#3B82F6' },
          { l: 'Sessions',  v: '6',      c: '#22C55E' }
        ].map((s) => (
          <div key={s.l} className="rounded-xl p-2.5" style={{ background: `${s.c}12`, border: `1px solid ${s.c}25` }}>
            <div className="text-base font-bold font-mono" style={{ color: s.c }}>{s.v}</div>
            <div className="text-[9px] mt-0.5" style={{ color: TEXT_MUTED }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-xl p-3" style={{ background: CARD_DARK, border: `1px solid ${BORDER_DARK}` }}>
          <div className="text-[10px] mb-2" style={{ color: TEXT_MUTED }}>Activity Today</div>
          <div className="flex items-end gap-0.5" style={{ height: '56px' }}>
            {[1,0,2,5,9,8,7,10,9,7,8,6,9,8,7,5,4,3].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm"
                style={{
                  height: `${h * 10}%`,
                  background: h === 0 ? 'rgba(44,38,32,0.4)'
                    : i >= 14 ? 'linear-gradient(to top,#FCD34D,#F97316)'
                    : 'linear-gradient(to top,#F59E0B,#F59E0B70)'
                }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-xl p-3 flex flex-col items-center justify-center gap-1" style={{ background: CARD_DARK, border: `1px solid ${BORDER_DARK}` }}>
          <div className="text-2xl font-black" style={{
            background: 'linear-gradient(135deg,#FCD34D,#F97316)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>87</div>
          <div className="text-[9px] uppercase tracking-wider" style={{ color: TEXT_MUTED }}>Score</div>
        </div>
      </div>

      <div className="rounded-xl p-3" style={{ background: CARD_DARK, border: `1px solid ${BORDER_DARK}` }}>
        <div className="text-[10px] mb-2" style={{ color: TEXT_MUTED }}>Top Apps Today</div>
        {[
          { n: 'VS Code', t: '3h 12m', p: 78, c: '#F59E0B' },
          { n: 'Chrome', t: '1h 45m', p: 43, c: '#3B82F6' },
          { n: 'Slack',  t: '42m',    p: 17, c: '#0D9488' },
          { n: 'Figma',  t: '28m',    p: 11, c: '#22C55E' },
        ].map((a) => (
          <div key={a.n} className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] w-14 truncate" style={{ color: TEXT_SEC }}>{a.n}</span>
            <div className="flex-1 rounded-full overflow-hidden" style={{ height: '3px', background: 'rgba(44,38,32,0.5)' }}>
              <div className="h-full rounded-full" style={{ width: `${a.p}%`, background: a.c }} />
            </div>
            <span className="text-[10px] font-mono w-10 text-right" style={{ color: TEXT_MUTED }}>{a.t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TimelinePreview() {
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17]
  const blocks = [
    { hour: 9,  start: 0,    dur: 0.7,  color: '#F59E0B', name: 'VS Code' },
    { hour: 9,  start: 0.75, dur: 0.25, color: '#3B82F6', name: 'Chrome' },
    { hour: 10, start: 0,    dur: 1,    color: '#F59E0B', name: 'VS Code' },
    { hour: 11, start: 0,    dur: 0.5,  color: '#F59E0B', name: 'VS Code' },
    { hour: 11, start: 0.55, dur: 0.45, color: '#0D9488', name: 'Slack' },
    { hour: 12, start: 0,    dur: 0.9,  color: '#3B82F6', name: 'Chrome' },
    { hour: 13, start: 0,    dur: 0.6,  color: '#22C55E', name: 'Notion' },
    { hour: 13, start: 0.65, dur: 0.35, color: '#F59E0B', name: 'VS Code' },
    { hour: 14, start: 0,    dur: 1,    color: '#F59E0B', name: 'VS Code' },
    { hour: 15, start: 0.1,  dur: 0.8,  color: '#F59E0B', name: 'VS Code' },
    { hour: 16, start: 0,    dur: 0.4,  color: '#3B82F6', name: 'Chrome' },
    { hour: 16, start: 0.45, dur: 0.55, color: '#F59E0B', name: 'VS Code' },
    { hour: 17, start: 0,    dur: 0.5,  color: '#0D9488', name: 'Slack' },
  ]
  return (
    <div className="p-4 flex flex-col gap-1.5">
      {hours.map((h) => {
        const hBlocks = blocks.filter((b) => b.hour === h)
        const label = `${h > 12 ? h - 12 : h}:00 ${h < 12 ? 'AM' : 'PM'}`
        return (
          <div key={h} className="flex items-center gap-3">
            <span className="text-[10px] font-mono w-14 text-right shrink-0" style={{ color: TEXT_MUTED }}>{label}</span>
            <div className="flex-1 h-5 rounded-md relative overflow-hidden" style={{ background: 'rgba(44,38,32,0.4)', border: `1px solid ${BORDER_DARK}` }}>
              {hBlocks.map((b, i) => (
                <div key={i} className="absolute top-0.5 bottom-0.5 rounded-sm"
                  style={{ left: `${b.start * 100}%`, width: `${b.dur * 100}%`,
                    background: `${b.color}70`, border: `1px solid ${b.color}` }}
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
    { n: 'VS Code', cat: 'Coding',        t: '3h 12m', p: 100, c: '#F59E0B' },
    { n: 'Chrome', cat: 'Browsing',       t: '1h 45m', p: 55,  c: '#3B82F6' },
    { n: 'Slack',  cat: 'Communication',  t: '42m',    p: 22,  c: '#0D9488' },
    { n: 'Figma',  cat: 'Productivity',   t: '28m',    p: 15,  c: '#22C55E' },
    { n: 'Notion', cat: 'Productivity',   t: '18m',    p: 9,   c: '#22C55E' },
    { n: 'Spotify',cat: 'Entertainment',  t: '12m',    p: 5,   c: '#EF4444' },
  ]
  return (
    <div className="p-4 flex flex-col gap-1">
      {apps.map((a, i) => (
        <div key={a.n} className="flex items-center gap-3 px-2.5 py-2 rounded-xl transition-colors"
          style={{ hover: { background: 'rgba(44,38,32,0.3)' } }}>
          <span className="text-[11px] font-mono w-4" style={{ color: TEXT_MUTED }}>{i+1}</span>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0"
            style={{ background: `${a.c}18`, color: a.c }}>
            {a.n[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-xs font-medium" style={{ color: '#FAF9F6' }}>{a.n}</span>
              <span className="text-xs" style={{ color: TEXT_SEC }}>{a.t}</span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: '3px', background: 'rgba(44,38,32,0.5)' }}>
              <div className="h-full rounded-full" style={{ width: `${a.p}%`, background: a.c }} />
            </div>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 rounded font-medium shrink-0"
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
  const r = 68
  const circ = 2 * Math.PI * r
  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: CARD_DARK, border: `1px solid ${BORDER_DARK}` }}>
        {['Focus · 25m', 'Short Break', 'Long Break'].map((m, i) => (
          <div key={m}
            className="px-3 py-1.5 rounded-lg text-[11px] font-medium"
            style={i === 0
              ? { background: '#F59E0B', color: '#0C0A07' }
              : { color: TEXT_MUTED }
            }
          >
            {m}
          </div>
        ))}
      </div>
      <div className="relative w-40 h-40">
        <svg className="-rotate-90" width="160" height="160">
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(44,38,32,0.6)" strokeWidth="8" />
          <circle cx="80" cy="80" r={r} fill="none" stroke="url(#timerGradPrev)" strokeWidth="8"
            strokeLinecap="round" strokeDasharray={`${progress * circ} ${circ}`} />
          <defs>
            <linearGradient id="timerGradPrev">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold font-mono" style={{ color: '#F59E0B' }}>15:30</span>
          <span className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: TEXT_MUTED }}>Focusing</span>
        </div>
      </div>
      <p className="text-xs italic" style={{ color: TEXT_SEC }}>"Build the landing page"</p>
      <div className="flex gap-1.5 items-center">
        {[1,2,3,4].map((d) => (
          <div key={d} className="w-2 h-2 rounded-full"
            style={{ background: d <= 2 ? '#F59E0B' : 'rgba(44,38,32,0.6)',
              boxShadow: d <= 2 ? '0 0 6px #F59E0B80' : 'none' }} />
        ))}
        <span className="text-[10px] ml-1" style={{ color: TEXT_MUTED }}>2 of 4 today</span>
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
    <section id="preview" ref={ref} className="py-24 px-6" style={{ background: '#F3F1EC' }}>
      <div className="max-w-5xl mx-auto">
        <div className="max-w-lg mb-12">
          <p className="reveal section-label mb-3">App preview</p>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight text-ink leading-tight"
            style={{ transitionDelay: '0.1s' }}>
            Beautiful by default.
            <br />
            <span className="gradient-text">Powerful underneath.</span>
          </h2>
        </div>

        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          {/* Subtle glow */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl blur-3xl opacity-15 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, #F59E0B 0%, transparent 70%)' }} />

            <div className="relative rounded-3xl overflow-hidden"
              style={{ background: APP_DARK, border: `1px solid ${BORDER_DARK}`,
                boxShadow: '0 32px 64px rgba(0,0,0,0.2)' }}>

              {/* Title bar */}
              <div className="flex items-center gap-3 px-5 py-3 border-b"
                style={{ borderColor: BORDER_DARK, background: CARD_DARK }}>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: '#EF444450' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#F59E0B50' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#22C55E50' }} />
                </div>
                <div className="flex-1 flex items-center gap-1.5 justify-center">
                  <div className="w-4 h-4 rounded-md flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)' }}>
                    <svg width="8" height="9" viewBox="0 0 9 10" fill="none">
                      <path d="M4.5 1L2 5.5h2.5L3.5 9l3.5-5H4.5L5 1z" fill="white"/>
                    </svg>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: '#A8A29E60' }}>FocusFlow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px]" style={{ color: TEXT_MUTED }}>Tracking</span>
                </div>
              </div>

              {/* App layout */}
              <div className="flex" style={{ minHeight: '380px' }}>
                {/* Sidebar */}
                <div className="w-[130px] border-r flex flex-col gap-0.5 p-3"
                  style={{ borderColor: BORDER_DARK, background: CARD_DARK }}>
                  {TABS.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium w-full text-left transition-all"
                      style={activeTab === tab.id
                        ? { background: 'rgba(245,158,11,0.12)', color: '#FCD34D', border: '1px solid rgba(245,158,11,0.2)' }
                        : { color: TEXT_MUTED, border: '1px solid transparent' }
                      }
                    >
                      <tab.icon size={12} />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden" style={{ background: APP_DARK }}>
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
