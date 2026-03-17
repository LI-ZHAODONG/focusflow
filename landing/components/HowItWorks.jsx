'use client'
import { useEffect, useRef } from 'react'
import { Download, Monitor, BarChart3, ArrowRight } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: Download,
    color: '#7C3AED',
    title: 'Download & install',
    desc: 'One click install for Windows. No configuration, no accounts, no nonsense. The app starts tracking immediately after launch.'
  },
  {
    number: '02',
    icon: Monitor,
    color: '#06B6D4',
    title: 'Work like normal',
    desc: 'FocusFlow runs silently in your system tray. Switch between apps, work on projects — it quietly records everything in the background.'
  },
  {
    number: '03',
    icon: BarChart3,
    color: '#10B981',
    title: 'See your insights',
    desc: 'Open the dashboard at any time to see how your day is going — focus score, top apps, hourly breakdown, and weekly trends.'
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
    <section id="how-it-works" ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-[0.04] blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #7C3AED 0%, #06B6D4 100%)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="tag inline-flex mb-4 reveal">How it works</div>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight" style={{ transitionDelay: '0.1s' }}>
            Up and running in
            <span className="gradient-text"> 60 seconds</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-14 left-[calc(33%+20px)] right-[calc(33%+20px)] h-px"
            style={{ background: 'linear-gradient(90deg, #7C3AED40, #06B6D440)' }} />

          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="reveal flex flex-col items-center text-center gap-5"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Icon circle */}
              <div className="relative">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center border"
                  style={{
                    background: `${step.color}15`,
                    borderColor: `${step.color}30`,
                    boxShadow: `0 0 32px ${step.color}20`
                  }}
                >
                  <step.icon size={24} style={{ color: step.color }} />
                </div>
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                  style={{ background: step.color }}
                >
                  {i + 1}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm max-w-xs mx-auto">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
