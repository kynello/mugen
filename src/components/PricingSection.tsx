'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

const plans = [
  {
    name: 'Growth',
    tag: null,
    desc: 'Perfect for growing businesses with steady design needs.',
    monthly: 7500,
    quarterly: 6750,
    unit: '/ month',
    cta: 'Start Now',
    note: 'For ongoing requests.',
    features: [
      '45 hours of dedicated design time',
      'Two active projects at a time',
      'Twice-weekly syncs',
      '24-hour response time',
      'Unused hours roll over (up to 10)',
      '15% discount on additional projects',
    ],
  },
  {
    name: 'Scale',
    tag: 'Popular',
    desc: 'For teams that need to move fast and ship often.',
    monthly: 15000,
    quarterly: 13500,
    unit: '/ month',
    cta: 'Start Now',
    note: 'For ongoing requests.',
    features: [
      '100 hours of dedicated design time',
      'Unlimited active projects',
      'Daily syncs available',
      'Same-day response time',
      'Unused hours roll over (up to 20)',
      '20% discount on additional projects',
    ],
  },
]

export default function PricingSection() {
  const [billing, setBilling] = useState<'monthly' | 'quarterly'>('monthly')

  return (
    <section
      id="pricing"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[05] Pricing</motion.div>
      <motion.div {...fadeUp(0.05)} className="section-heading mb-5">Built to scale</motion.div>
      <motion.p {...fadeUp(0.1)} className="text-sm mb-16 max-w-lg" style={{ color: '#888', lineHeight: 1.8 }}>
        Choose the engagement model that works for your business. Start small and grow with confidence, or jump straight into transformative projects. No hidden fees, no surprises, just transparent pricing that makes sense.
      </motion.p>

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            {...fadeUp(0.1 + i * 0.1)}
            className="flex flex-col"
            style={{
              background: '#0d0d0d',
              border: plan.tag ? '1px solid #333' : '1px solid #1c1c1c',
              padding: '32px',
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-black text-2xl text-white" style={{ letterSpacing: '-0.03em' }}>{plan.name}</h3>
              {plan.tag && (
                <span
                  className="text-xs font-semibold px-2 py-0.5"
                  style={{ background: '#fff', color: '#000' }}
                >
                  {plan.tag}
                </span>
              )}
            </div>
            <p className="text-sm mb-6" style={{ color: '#666' }}>{plan.desc}</p>

            {/* Toggle */}
            <div
              className="flex mb-8 text-sm"
              style={{ border: '1px solid #2a2a2a', width: 'fit-content' }}
            >
              {(['monthly', 'quarterly'] as const).map(b => (
                <button
                  key={b}
                  onClick={() => setBilling(b)}
                  className="px-4 py-1.5 font-medium capitalize transition-all"
                  style={{
                    background: billing === b ? '#fff' : 'transparent',
                    color: billing === b ? '#000' : '#555',
                  }}
                >
                  {b.charAt(0).toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>

            {/* Price */}
            <AnimatePresence mode="wait">
              <motion.div
                key={billing + plan.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mb-1"
              >
                <span className="text-sm align-top mt-3 mr-0.5" style={{ color: '#888' }}>$</span>
                <span
                  className="font-black"
                  style={{ fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing: '-0.03em' }}
                >
                  {billing === 'monthly' ? plan.monthly.toLocaleString() : plan.quarterly.toLocaleString()}
                </span>
              </motion.div>
            </AnimatePresence>
            <p className="text-xs mb-1" style={{ color: '#555' }}>{plan.unit}</p>
            <p className="text-xs mb-8" style={{ color: '#555' }}>{plan.note}</p>

            <a
              href="#"
              className="flex items-center justify-between font-semibold text-sm mb-8"
              style={{
                background: '#fff',
                color: '#000',
                padding: '12px 16px',
              }}
            >
              {plan.cta}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </a>

            <p className="text-xs mb-4 font-semibold" style={{ color: '#888' }}>What's included.</p>
            <ul className="flex flex-col gap-2.5">
              {plan.features.map(f => (
                <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: '#888' }}>
                  <span className="text-white mt-0.5 flex-shrink-0">+</span>
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Custom Project card */}
        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-col"
          style={{ background: '#0d0d0d', border: '1px solid #1c1c1c', padding: '32px' }}
        >
          <h3 className="font-black text-2xl text-white mb-2" style={{ letterSpacing: '-0.03em' }}>Custom Project</h3>
          <p className="text-sm mb-8" style={{ color: '#666' }}>Clear scope, fixed timeline, no surprises.</p>

          <div className="mt-4 mb-6">
            <p className="text-xs mb-1" style={{ color: '#555' }}>Starts at</p>
            <div>
              <span className="text-sm align-top mt-3 mr-0.5" style={{ color: '#888' }}>$</span>
              <span className="font-black" style={{ fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing: '-0.03em' }}>10,000</span>
            </div>
          </div>

          <a
            href="#"
            className="flex items-center justify-between font-semibold text-sm mb-8"
            style={{ border: '1px solid #333', color: '#fff', padding: '12px 16px' }}
          >
            Get Quote
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </a>

          <div
            className="mt-auto pt-5"
            style={{ borderTop: '1px solid #1c1c1c' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
              <div>
                <div className="text-sm font-semibold text-white">Sarah Park</div>
                <div className="text-xs" style={{ color: '#666' }}>Project Manager</div>
              </div>
            </div>
            <p className="text-xs mb-6" style={{ color: '#666', lineHeight: 1.7 }}>
              Tell us about your design needs, team size, and project volume. We'll help you choose the right plan and get you started within 3-5 days.
            </p>
            <div className="flex items-center gap-2 mb-4" style={{ fontSize: '11px', color: '#888' }}>
              <div className="avail-bar">
                {[1,1,1,0,0,0,0,0,0].map((a, i) => <span key={i} className={a ? 'on' : ''} />)}
              </div>
              <span>2 slots open <strong className="text-white">July'25</strong></span>
            </div>
            <a
              href="#"
              className="flex items-center justify-between font-semibold text-sm"
              style={{ background: '#fff', color: '#000', padding: '11px 16px' }}
            >
              Book Call
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
