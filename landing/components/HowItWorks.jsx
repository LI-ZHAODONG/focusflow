'use client'
import { useEffect, useRef } from 'react'
import { Download, Monitor, BarChart3 } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: Download,
    color: '#F59E0B',
    bg: '#FEF3C7',
    title: 'Download & install',
    desc: 'One-click install for Windows. No configuration, no accounts, no nonsense. Starts tracking immediately after launch.'
  },
  {
    number: '02',
    icon: Monitor,
    color: '#0D9488',
    bg: '#CCFBF1',
    title: 'Work like normal',
    desc: 'FocusFlow runs silently in your system tray. Switch apps, work on projects — it quietly records everything in the background.'
  },
  {
    number: '03',
    icon: BarChart3,
    color: '#3B82F6',
    bg: '#DBEAFE',
    title: 'See your insights',
    desc: 'Open the dashboard anytime to see your focus score, top apps, hourly breakdown, and weekly trends.'
  }
]

export default function HowItWorks() {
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
    <section id="how-it-works" ref={ref} className="py-24 px-6" style={{ background: '#FAFAF8' }}>
      <div className="max-w-6xl mx-auto">
        <div className="max-w-lg mb-16">
          <p className="reveal section-label mb-3">How it works</p>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight text-ink leading-tight"
            style={{ transitionDelay: '0.1s' }}>
            Up and running in
            <br />
            <span className="gradient-text">60 seconds.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector */}
          <div className="hidden md:block absolute top-[26px] left-[calc(33%+24px)] right-[calc(33%+24px)] h-px border-t-2 border-dashed border-border" />

          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="reveal flex flex-col gap-5"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Icon + number */}
              <div className="relative w-14 h-14">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: step.bg }}
                >
                  <step.icon size={22} style={{ color: step.color }} />
                </div>
                <div
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                  style={{ background: step.color }}
                >
                  {i + 1}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: step.color }}>
                  Step {step.number}
                </p>
                <h3 className="text-xl font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-ink-secondary leading-relaxed text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
