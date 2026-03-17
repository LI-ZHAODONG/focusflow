'use client'
import { useEffect, useRef } from 'react'
import {
  Activity, Clock, BarChart3, Target, Shield,
  Zap, TrendingUp, Layout
} from 'lucide-react'

const FEATURES = [
  {
    icon: Activity,
    color: '#F59E0B',
    bg: '#FEF3C7',
    title: 'Automatic tracking',
    desc: 'Runs silently in the background. No manual timers, no friction — just use your computer.'
  },
  {
    icon: Target,
    color: '#EA580C',
    bg: '#FEE2E2',
    title: 'Focus score',
    desc: 'A real-time score based on how deep your work sessions are, updated every few seconds.'
  },
  {
    icon: BarChart3,
    color: '#0D9488',
    bg: '#CCFBF1',
    title: 'Rich dashboards',
    desc: 'Hourly activity charts, category breakdowns, and top apps — all in one beautiful view.'
  },
  {
    icon: Clock,
    color: '#3B82F6',
    bg: '#DBEAFE',
    title: 'Timeline view',
    desc: 'A color-coded hour-by-hour timeline of your day. See exactly where the time went.'
  },
  {
    icon: Zap,
    color: '#D97706',
    bg: '#FDE68A',
    title: 'Pomodoro timer',
    desc: 'Built-in focus sessions with customizable work/break intervals and session history.'
  },
  {
    icon: TrendingUp,
    color: '#22C55E',
    bg: '#DCFCE7',
    title: 'Weekly reports',
    desc: 'Detailed 7-day and 30-day trends. Spot your most productive days and double down.'
  },
  {
    icon: Layout,
    color: '#8B5CF6',
    bg: '#EDE9FE',
    title: 'App categorization',
    desc: 'Apps are auto-tagged as Coding, Browsing, Communication, Entertainment and more.'
  },
  {
    icon: Shield,
    color: '#57534E',
    bg: '#F5F5F4',
    title: '100% private',
    desc: 'No cloud sync, no servers, no accounts. Your data never leaves your machine.'
  }
]

function FeatureCard({ feature, delay }) {
  return (
    <div
      className="reveal card card-hover p-6 flex flex-col gap-4"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: feature.bg }}
      >
        <feature.icon size={18} style={{ color: feature.color }} />
      </div>
      <div>
        <h3 className="font-semibold text-ink mb-1.5 text-[15px]">{feature.title}</h3>
        <p className="text-sm text-ink-secondary leading-relaxed">{feature.desc}</p>
      </div>
    </div>
  )
}

export default function Features() {
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="features" ref={ref} className="py-24 px-6" style={{ background: '#FAFAF8' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <p className="reveal section-label mb-3">Features</p>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight text-ink leading-tight"
            style={{ transitionDelay: '0.1s' }}>
            Everything you need
            <br />
            <span className="gradient-text">to work smarter.</span>
          </h2>
          <p className="reveal text-lg text-ink-secondary mt-4 leading-relaxed"
            style={{ transitionDelay: '0.2s' }}>
            No bloat. No subscription walls for the basics. Just clear, honest insight.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}
