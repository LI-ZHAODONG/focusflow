'use client'
import { useEffect, useRef } from 'react'
import { Download, ArrowRight, Zap, Activity, TrendingUp } from 'lucide-react'

/* Mini app mockup rendered inside the hero */
function AppMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Subtle shadow beneath */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-16 rounded-full blur-2xl opacity-20"
        style={{ background: 'radial-gradient(ellipse, #F59E0B, transparent)' }} />

      {/* Main frame */}
      <div className="app-frame overflow-hidden shadow-2xl"
        style={{ boxShadow: '0 32px 64px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05)' }}>

        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: '#2C2620', background: '#0C0A07' }}>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)' }}>
              <svg width="9" height="10" viewBox="0 0 9 10" fill="none">
                <path d="M4.5 1L2 5.5h2.5L3.5 9l3.5-5H4.5L5 1z" fill="white"/>
              </svg>
            </div>
            <span className="text-xs font-semibold" style={{ color: '#A8A29E' }}>FocusFlow</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px]" style={{ color: '#57534E' }}>Tracking · VS Code</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: '#2C2620' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#2C2620' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#EF444440' }} />
          </div>
        </div>

        <div className="flex" style={{ minHeight: '320px' }}>
          {/* Sidebar */}
          <div className="w-36 border-r flex flex-col gap-0.5 p-2.5"
            style={{ borderColor: '#2C2620', background: '#131009' }}>
            {[
              { icon: '⚡', label: 'Dashboard', active: true },
              { icon: '🕐', label: 'Timeline' },
              { icon: '📱', label: 'Apps' },
              { icon: '🎯', label: 'Focus' },
              { icon: '📊', label: 'Reports' },
            ].map((item) => (
              <div key={item.label}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium transition-all`}
                style={item.active
                  ? { background: 'rgba(245,158,11,0.12)', color: '#FCD34D', border: '1px solid rgba(245,158,11,0.2)' }
                  : { color: '#57534E' }
                }
              >
                <span>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col gap-3 overflow-hidden"
            style={{ background: '#0C0A07' }}>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Today', value: '6h 42m', color: '#F59E0B' },
                { label: 'Focus', value: '4h 18m', color: '#0D9488' },
                { label: 'Score', value: '87', color: '#22C55E' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl p-2.5 border"
                  style={{ background: `${s.color}10`, borderColor: `${s.color}22` }}>
                  <div className="text-base font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-[9px] mt-0.5" style={{ color: '#57534E' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="rounded-xl border p-3" style={{ background: '#131009', borderColor: '#2C2620' }}>
              <div className="text-[10px] mb-2" style={{ color: '#57534E' }}>Activity Today</div>
              <div className="flex items-end gap-0.5" style={{ height: '52px' }}>
                {[1, 2, 4, 7, 9, 6, 10, 8, 11, 9, 7, 5, 8, 10, 6, 4].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm"
                    style={{
                      height: `${h * 9}%`,
                      background: i === 13
                        ? 'linear-gradient(to top, #FCD34D, #F97316)'
                        : h > 8
                        ? 'linear-gradient(to top, #F59E0B, #F59E0B80)'
                        : 'rgba(245,158,11,0.2)'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Top apps */}
            <div className="flex flex-col gap-1.5">
              {[
                { name: 'VS Code', time: '3h 12m', pct: 82, color: '#F59E0B' },
                { name: 'Chrome', time: '1h 45m', pct: 45, color: '#3B82F6' },
                { name: 'Slack',  time: '42m',    pct: 18, color: '#0D9488' },
              ].map((app) => (
                <div key={app.name} className="flex items-center gap-2">
                  <span className="text-[10px] w-14 truncate" style={{ color: '#A8A29E' }}>{app.name}</span>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ height: '4px', background: 'rgba(44,38,32,0.6)' }}>
                    <div className="h-full rounded-full" style={{ width: `${app.pct}%`, background: app.color }} />
                  </div>
                  <span className="text-[10px] w-10 text-right font-mono" style={{ color: '#57534E' }}>{app.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-6 overflow-hidden"
      style={{ background: '#FAFAF8' }}>

      {/* Subtle warm texture */}
      <div className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(245,158,11,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(13,148,136,0.06) 0%, transparent 40%)'
        }}
      />

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: 'radial-gradient(circle, #D6D0C8 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Badge */}
        <div className="reveal tag">
          <Activity size={10} />
          Now available for Windows
        </div>

        {/* Headline */}
        <h1 className="reveal text-5xl md:text-7xl font-black tracking-tight leading-[1.05] text-ink"
          style={{ transitionDelay: '0.1s' }}>
          Stop guessing.
          <br />
          <span className="gradient-text">Start knowing.</span>
        </h1>

        {/* Subheadline */}
        <p className="reveal max-w-lg text-lg md:text-xl text-ink-secondary leading-relaxed"
          style={{ transitionDelay: '0.2s' }}>
          FocusFlow silently tracks every app you use, scores your focus, and surfaces beautiful
          insights so you can work with intention — not just effort.
        </p>

        {/* CTAs */}
        <div className="reveal flex flex-col sm:flex-row items-center gap-3"
          style={{ transitionDelay: '0.3s' }}>
          <a href="#download" className="btn-amber text-base px-8 py-4">
            <Download size={16} />
            Download Free — Windows
          </a>
          <a href="#preview" className="btn-secondary text-base px-8 py-4">
            See it in action
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Trust line */}
        <p className="reveal text-sm text-ink-muted" style={{ transitionDelay: '0.4s' }}>
          Free forever · No account needed · Data stays on your machine
        </p>

        {/* Stats strip */}
        <div className="reveal flex items-center gap-8 pt-2" style={{ transitionDelay: '0.45s' }}>
          {[
            { value: '10K+', label: 'downloads' },
            { value: '4.8★', label: 'avg rating' },
            { value: '0', label: 'data sent to cloud' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-xl font-black text-ink">{s.value}</p>
              <p className="text-xs text-ink-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* App mockup */}
        <div className="reveal w-full mt-4" style={{ transitionDelay: '0.5s' }}>
          <AppMockup />
        </div>
      </div>
    </section>
  )
}
