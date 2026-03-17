'use client'
import { useEffect, useRef } from 'react'
import { Download, ArrowRight, Zap } from 'lucide-react'

export default function CTA() {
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

  return (
    <section id="download" ref={ref} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden p-12 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)',
            border: '1px solid rgba(124,58,237,0.25)',
            boxShadow: '0 0 80px rgba(124,58,237,0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}>

          {/* Background glows */}
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #7C3AED, transparent)' }} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet to-cyan-brand flex items-center justify-center glow-violet">
              <Zap size={24} className="text-white" fill="white" />
            </div>

            <div className="reveal">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
                Start tracking your
                <br />
                <span className="gradient-text">focus today</span>
              </h2>
              <p className="text-lg text-slate-400 max-w-lg mx-auto">
                Free forever. No account needed. Installs in seconds and runs quietly in your tray.
              </p>
            </div>

            <div className="reveal flex flex-col sm:flex-row items-center gap-3" style={{ transitionDelay: '0.1s' }}>
              <a href="#" className="btn-primary text-base px-10 py-4"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', boxShadow: '0 8px 40px rgba(124,58,237,0.4)' }}>
                <Download size={17} />
                Download for Windows — Free
              </a>
              <span className="text-xs text-slate-600">Windows 10 / 11 · 64-bit</span>
            </div>

            <div className="reveal flex items-center gap-6 text-sm text-slate-600" style={{ transitionDelay: '0.2s' }}>
              {['No account', 'No cloud', 'No ads', 'Open source soon'].map((t, i) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-violet" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
