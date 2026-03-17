'use client'
import { useEffect, useRef } from 'react'
import { Download } from 'lucide-react'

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
    <section id="download" ref={ref} className="py-24 px-6" style={{ background: '#F3F1EC' }}>
      <div className="max-w-4xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden p-14 text-center"
          style={{
            background: '#1A1614',
            boxShadow: '0 32px 64px rgba(26,22,20,0.15)'
          }}
        >
          {/* Warm glow */}
          <div className="absolute top-0 left-1/3 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }} />
          <div className="absolute bottom-0 right-1/3 w-56 h-56 rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #EA580C, transparent)' }} />

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Flame icon */}
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)',
                boxShadow: '0 8px 32px rgba(245,158,11,0.5)' }}>
              <svg width="20" height="22" viewBox="0 0 14 15" fill="none">
                <path d="M7.5 1.5L3 8.5h5L6 13.5l6-8H7.5L8.5 1.5z" fill="white"/>
              </svg>
            </div>

            <div className="reveal">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-3 leading-tight">
                Start tracking your
                <br />
                <span className="gradient-text">focus today.</span>
              </h2>
              <p className="text-lg max-w-md mx-auto" style={{ color: '#A8A29E' }}>
                Free forever. No account needed. Installs in seconds and runs quietly in your tray.
              </p>
            </div>

            <div className="reveal flex flex-col sm:flex-row items-center gap-3"
              style={{ transitionDelay: '0.1s' }}>
              <a href="#" className="btn-amber text-base px-10 py-4">
                <Download size={17} />
                Download for Windows — Free
              </a>
              <span className="text-sm" style={{ color: '#57534E' }}>Windows 10 / 11 · 64-bit</span>
            </div>

            <div className="reveal flex items-center gap-6 text-sm" style={{ transitionDelay: '0.2s', color: '#57534E' }}>
              {['No account', 'No cloud', 'No ads', 'Open source soon'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-amber" />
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
