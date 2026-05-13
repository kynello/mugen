'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function useCounter(target: number, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!shouldStart) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, shouldStart])
  return count
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
})

function StatCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#0d0d0d', border: '1px solid #1c1c1c', padding: '28px' }}>
      {children}
    </div>
  )
}

export default function WhyChooseUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const revenue = useCounter(50, 2000, inView)
  const projects = useCounter(200, 2000, inView)
  const clients = useCounter(100, 2000, inView)

  return (
    <section
      id="why"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>
        [02] Why choose us
      </motion.div>

      <div className="grid gap-10 mb-16" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        <div>
          <motion.div {...fadeUp(0.05)} className="section-heading" style={{ color: '#3a3a3a' }}>
            We deliver<br/>more than<br/>design.
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="section-heading" style={{ color: '#fff' }}>
            We deliver<br/>momentum.
          </motion.div>
        </div>
        <motion.p {...fadeUp(0.15)} className="text-sm leading-loose mt-4" style={{ color: '#888', maxWidth: '420px' }}>
          Great design accelerates everything. It shortens sales cycles, increases conversions, and builds trust before you say a word. We're not just making things pretty—we're creating competitive advantages that compound over time.
        </motion.p>
      </div>

      {/* Stats */}
      <div ref={ref} className="grid gap-4 mb-14" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <motion.div {...fadeUp(0.2)}>
          <StatCard>
            <div className="flex items-end gap-0.5 h-16 mb-4">
              {[2016,2018,2020,2022,2024,2026].map((y, i) => (
                <div key={y} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={inView ? { height: `${(i + 1) * 10}px` } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full"
                    style={{ background: '#fff', opacity: 0.3 + i * 0.1, minHeight: '2px' }}
                  />
                  <span className="text-[9px]" style={{ color: '#444' }}>{y}</span>
                </div>
              ))}
            </div>
            <div className="text-5xl font-black tracking-tight">{revenue}M +</div>
            <div className="text-sm mt-1" style={{ color: '#666' }}>Revenue generated for our clients.</div>
          </StatCard>
        </motion.div>

        <div className="grid gap-4" style={{ gridTemplateRows: '1fr 1fr' }}>
          <motion.div {...fadeUp(0.25)}>
            <StatCard>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid #333' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-black tracking-tight">3x</div>
              <div className="text-sm mt-1" style={{ color: '#666' }}>Faster than other agencies.</div>
            </StatCard>
          </motion.div>
          <motion.div {...fadeUp(0.3)}>
            <StatCard>
              <div className="text-4xl font-black tracking-tight">{projects} +</div>
              <div className="text-sm mt-1" style={{ color: '#666' }}>Projects shipped worldwide, helping our clients achieve their goals.</div>
            </StatCard>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.35)}>
          <StatCard>
            <div className="flex justify-between items-start mb-4">
              <span className="font-bold text-sm">MUGEN®</span>
              <div>
                <div className="text-sm font-bold">4.9 / 5</div>
                <div className="text-xs" style={{ color: '#888' }}>★★★★★</div>
              </div>
            </div>
            <div className="text-5xl font-black tracking-tight">{clients} +</div>
            <div className="text-sm mt-1" style={{ color: '#666' }}>Happy clients and counting.</div>
          </StatCard>
        </motion.div>
      </div>

      {/* Speed/Flexible */}
      <div className="grid gap-10" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <motion.div {...fadeUp(0.2)}>
          <div className="section-heading" style={{ fontSize: 'clamp(32px, 4vw, 64px)' }}>
            Fast to launch.<br/>
            <span style={{ color: '#555' }}>Easy to scale.</span>
          </div>
        </motion.div>
        <div className="grid gap-8 pt-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {[
            { title: 'Speed without sacrifice', desc: "We ship in days, not months. Our streamlined process cuts through the typical agency theater while maintaining the craft and attention to detail your brand deserves." },
            { title: 'Flexible engagement', desc: "Choose monthly retainers for ongoing work or project-based engagements for specific needs. Scale up or down as your business evolves." }
          ].map((item, i) => (
            <motion.div key={i} {...fadeUp(0.3 + i * 0.1)}>
              <div className="text-base font-bold mb-3 text-white">{item.title}</div>
              <p className="text-sm leading-loose" style={{ color: '#777' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
