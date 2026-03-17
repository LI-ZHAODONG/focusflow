'use client'
import { useEffect, useRef } from 'react'
import { Download, Play, ArrowRight, Zap, Activity, Clock } from 'lucide-react'

function MiniDashboard() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Glow behind card */}
      <div className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, #7C3AED 0%, #06B6D4 60%, transparent 100%)' }}
      />

      {/* Main card */}
      <div className="relative glass-bright rounded-3xl overflow-hidden border border-violet/20"
        style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)' }}>

        {/* Fake title bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-violet to-cyan-brand flex items-center justify-center">
              <Zap size={10} className="text-white" />
            </div>
            <span className="text-xs font-semibold text-white/70">FocusFlow</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-slate-400">Tracking · VS Code</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-red-500/40" />
          </div>
        </div>

        <div className="flex" style={{ minHeight: '340px' }}>
          {/* Sidebar */}
          <div className="w-[140px] border-r border-white/5 p-3 flex flex-col gap-1 bg-white/[0.01]">
            {[
              { icon: '⚡', label: 'Dashboard', active: true },
              { icon: '🕐', label: 'Timeline' },
              { icon: '📱', label: 'Apps' },
              { icon: '🎯', label: 'Focus' },
              { icon: '📊', label: 'Reports' },
            ].map((item) => (
              <div key={item.label}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-[11px] font-medium transition-all ${
                  item.active
                    ? 'bg-violet/20 text-white border border-violet/30'
                    : 'text-slate-500'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col gap-3 overflow-hidden">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Today', value: '6h 42m', color: '#7C3AED' },
                { label: 'Focus', value: '4h 18m', color: '#06B6D4' },
                { label: 'Score', value: '87', color: '#10B981' },
              ].map((s) => (
                <div key={s.label}
                  className="rounded-xl p-2.5 border"
                  style={{
                    background: `${s.color}12`,
                    borderColor: `${s.color}25`,
                  }}
                >
                  <div className="text-base font-bold" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="rounded-xl border border-white/5 p-3 bg-white/[0.02]">
              <div className="text-[10px] text-slate-500 mb-2">Activity Today</div>
              <div className="flex items-end gap-1" style={{ height: '60px' }}>
                {[2, 1, 3, 6, 8, 5, 9, 7, 10, 8, 6, 4, 7, 9, 5, 3].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h * 10}%`,
                      background: i === 14 ? 'linear-gradient(to top, #06B6D4, #22D3EE)'
                        : h > 7 ? 'linear-gradient(to top, #7C3AED, #9F67FF)'
                        : 'rgba(124,58,237,0.3)'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Top apps */}
            <div className="flex flex-col gap-1.5">
              {[
                { name: 'VS Code', time: '3h 12m', pct: 82, color: '#7C3AED' },
                { name: 'Chrome', time: '1h 45m', pct: 45, color: '#F59E0B' },
                { name: 'Slack', time: '42m', pct: 18, color: '#06B6D4' },
              ].map((app) => (
                <div key={app.name} className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 w-14 truncate">{app.name}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${app.pct}%`, background: app.color }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 w-10 text-right font-mono">{app.time}</span>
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
    <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.07] blur-3xl animate-blob"
        style={{ background: 'radial-gradient(circle, #7C3AED, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-[0.07] blur-3xl animate-blob"
        style={{ background: 'radial-gradient(circle, #06B6D4, transparent)', animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-3xl"
        style={{ background: 'radial-gradient(circle, #7C3AED 0%, #06B6D4 50%, transparent 100%)' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#7C3AED 1px, transparent 1px), linear-gradient(90deg, #7C3AED 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6">

        {/* Badge */}
        <div className="reveal tag">
          <Activity size={11} />
          Now available for Windows
        </div>

        {/* Headline */}
        <h1 className="reveal text-5xl md:text-7xl font-black tracking-tight leading-[1.05]"
          style={{ transitionDelay: '0.1s' }}>
          Know exactly where
          <br />
          <span className="gradient-text">your time goes.</span>
        </h1>

        {/* Subheadline */}
        <p className="reveal max-w-xl text-lg md:text-xl text-slate-400 leading-relaxed"
          style={{ transitionDelay: '0.2s' }}>
          FocusFlow runs silently in the background, tracks every app you use,
          scores your focus, and shows you beautiful insights — automatically.
        </p>

        {/* CTAs */}
        <div className="reveal flex flex-col sm:flex-row items-center gap-3"
          style={{ transitionDelay: '0.3s' }}>
          <a href="#download" className="btn-primary text-base px-8 py-4">
            <Download size={16} />
            Download Free — Windows
          </a>
          <a href="#preview" className="btn-secondary text-base px-8 py-4">
            <Play size={14} fill="currentColor" />
            See it in action
          </a>
        </div>

        {/* Trust line */}
        <p className="reveal text-sm text-slate-600" style={{ transitionDelay: '0.4s' }}>
          Free forever · No account needed · Data stays on your machine
        </p>

        {/* App mockup */}
        <div className="reveal w-full mt-6" style={{ transitionDelay: '0.5s' }}>
          <MiniDashboard />
        </div>
      </div>
    </section>
  )
}
