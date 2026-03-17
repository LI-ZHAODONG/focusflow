'use client'
import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Alex Rivera',
    role: 'Senior Software Engineer',
    company: 'Stripe',
    avatar: 'AR',
    color: '#7C3AED',
    stars: 5,
    text: "I've tried every time tracker out there. FocusFlow is the first one I've stuck with past week one. The focus score actually changed how I structure my mornings."
  },
  {
    name: 'Sarah Kim',
    role: 'Product Designer',
    company: 'Figma',
    avatar: 'SK',
    color: '#06B6D4',
    stars: 5,
    text: "The timeline view is addictive. I love seeing exactly where my day went in color. It made me realize how much time I was spending in meetings vs actual design work."
  },
  {
    name: 'Marcus Chen',
    role: 'Freelance Developer',
    company: 'Self-employed',
    avatar: 'MC',
    color: '#10B981',
    stars: 5,
    text: "As a freelancer, knowing exactly how many hours I worked on what is huge. FocusFlow replaced three different tools I was using before. Highly recommend."
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist',
    company: 'Anthropic',
    avatar: 'PS',
    color: '#F59E0B',
    stars: 5,
    text: "I love that it's completely local. No cloud, no subscription required, no worrying about what data is being uploaded. Just clean, private insights."
  },
  {
    name: 'Tom Nakamura',
    role: 'Engineering Manager',
    company: 'Vercel',
    avatar: 'TN',
    color: '#EC4899',
    stars: 5,
    text: "FocusFlow helped me realize I was interrupting myself every 8 minutes on average. Now I use the Pomodoro timer and my output has genuinely doubled."
  },
  {
    name: 'Emma Walsh',
    role: 'UX Researcher',
    company: 'Linear',
    avatar: 'EW',
    color: '#8B5CF6',
    stars: 5,
    text: "The weekly reports are my favourite part. Every Sunday I review my week, see what worked, and adjust. It's like a mirror for your productivity habits."
  }
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} fill="#F59E0B" className="text-amber-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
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
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="tag inline-flex mb-4 reveal">Testimonials</div>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight" style={{ transitionDelay: '0.1s' }}>
            Loved by focused
            <span className="gradient-text"> professionals</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="reveal glass rounded-2xl p-6 flex flex-col gap-4 hover:border-white/10 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Stars count={t.stars} />
              <p className="text-slate-400 text-sm leading-relaxed flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/[0.05]">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
