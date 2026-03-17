'use client'
import { useEffect, useRef } from 'react'
import { Check, Zap, Crown } from 'lucide-react'

const PLANS = [
  {
    name: 'Free',
    icon: Zap,
    price: '$0',
    period: 'forever',
    desc: 'Everything you need to start tracking your focus.',
    color: '#7C3AED',
    cta: 'Download Free',
    ctaStyle: 'secondary',
    features: [
      'Automatic app tracking',
      'Daily dashboard',
      'Timeline view',
      'App categorization',
      '7-day history',
      'System tray',
      'Focus timer (Pomodoro)',
      'Local data storage'
    ]
  },
  {
    name: 'Pro',
    icon: Crown,
    price: '$7',
    period: 'per month',
    desc: 'Deep insights and unlimited history for power users.',
    color: '#06B6D4',
    cta: 'Start Free Trial',
    ctaStyle: 'primary',
    popular: true,
    features: [
      'Everything in Free',
      'Unlimited history',
      'Weekly & monthly reports',
      'Goal tracking',
      'Productivity trends',
      'Data export (CSV)',
      'App blocking (soon)',
      'Priority support'
    ]
  }
]

export default function Pricing() {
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
    <section id="pricing" ref={ref} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="tag inline-flex mb-4 reveal">Pricing</div>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight" style={{ transitionDelay: '0.1s' }}>
            Simple, honest
            <span className="gradient-text"> pricing</span>
          </h2>
          <p className="reveal text-lg text-slate-500 mt-4" style={{ transitionDelay: '0.2s' }}>
            Start free. Upgrade only when you need more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-3xl p-8 flex flex-col gap-6 transition-all ${
                plan.popular ? 'glass-bright' : 'glass'
              }`}
              style={{
                transitionDelay: `${i * 120}ms`,
                border: plan.popular ? '1px solid rgba(6,182,212,0.3)' : '1px solid rgba(31,31,66,0.8)',
                boxShadow: plan.popular ? '0 0 60px rgba(6,182,212,0.08)' : 'none'
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
                    style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}>
                    Most Popular
                  </span>
                </div>
              )}

              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}30` }}>
                    <plan.icon size={15} style={{ color: plan.color }} />
                  </div>
                  <span className="font-bold text-white">{plan.name}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black" style={{ color: plan.color }}>{plan.price}</span>
                  <span className="text-slate-500 text-sm">/{plan.period}</span>
                </div>
                <p className="text-sm text-slate-500">{plan.desc}</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${plan.color}20` }}>
                      <Check size={10} style={{ color: plan.color }} />
                    </div>
                    <span className="text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#download"
                className={plan.ctaStyle === 'primary' ? 'btn-primary justify-center' : 'btn-secondary justify-center'}
                style={plan.ctaStyle === 'primary' ? {
                  background: `linear-gradient(135deg, #7C3AED, #06B6D4)`,
                  borderColor: 'transparent'
                } : {}}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="reveal text-center text-sm text-slate-600 mt-8" style={{ transitionDelay: '0.3s' }}>
          No credit card required for free plan · Cancel anytime · 14-day money-back guarantee on Pro
        </p>
      </div>
    </section>
  )
}
