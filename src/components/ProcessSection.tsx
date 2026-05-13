'use client'
import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Listen & Learn',
    desc: "Every engagement starts with understanding. We dive deep into your business, your challenges, and where you want to go. No assumptions, just questions that matter.",
  },
  {
    num: '02',
    title: 'Strategy First',
    desc: "Before any pixels are pushed, we align on direction. Whether it's a brand identity or product redesign, strategy drives every decision we make.",
  },
  {
    num: '03',
    title: 'Design in Sprints',
    desc: "We work in focused cycles with regular check-ins. You'll see progress weekly, not monthly. No big reveals, just continuous collaboration.",
  },
  {
    num: '04',
    title: 'Refine Until Right',
    desc: "Your feedback shapes the work. We iterate based on what's working and what isn't, refining until every detail is exactly right.",
  },
  {
    num: '05',
    title: 'Launch & Learn',
    desc: "We stick around for implementation and measure what matters. Every project teaches us something that makes the next one better.",
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[04] Process</motion.div>

      <div className="grid gap-10 mb-16" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        <div>
          <motion.div {...fadeUp(0.05)} className="section-heading">
            A <span style={{ color: '#888' }}>proven</span> <span style={{ color: '#888' }}>process</span><br/>
            that <span style={{ color: '#888' }}>delivers</span><br/>
            <span style={{ color: '#888' }}>results,</span> not<br/>
            <span style={{ color: '#555' }}>surprises.</span>
          </motion.div>
        </div>
        <div className="pt-4 flex flex-col gap-6">
          <motion.p {...fadeUp(0.1)} className="text-sm leading-loose" style={{ color: '#888', maxWidth: '400px' }}>
            We've refined our approach over hundreds of projects. Every step is designed to minimize friction and maximize output — without sacrificing quality.
          </motion.p>
          <div className="flex flex-col gap-4">
            {[
              { label: '3-5 Days', sub: 'To kick off after signing. No lengthy onboarding, just straight to work.' },
              { label: '48 Hour', sub: 'turnaround on most requests. Complex projects broken into manageable sprints.' },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp(0.15 + i * 0.08)} className="flex items-start gap-4">
                <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full mt-0.5" style={{ border: '1px solid #2a2a2a' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-lg text-white">{item.label}</div>
                  <p className="text-sm" style={{ color: '#666' }}>{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Steps row */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            {...fadeUp(0.1 + i * 0.07)}
            className="flex flex-col p-6"
            style={{ background: '#0d0d0d', border: '1px solid #1c1c1c' }}
          >
            <div
              className="font-black mb-4"
              style={{ fontSize: 'clamp(28px, 3vw, 48px)', color: '#1c1c1c', letterSpacing: '-0.03em' }}
            >
              {step.num}
            </div>
            <div className="font-bold text-sm text-white mb-2">{step.title}</div>
            <p className="text-xs leading-loose" style={{ color: '#666' }}>{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
