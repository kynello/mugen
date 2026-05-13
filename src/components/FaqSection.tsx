'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'How do retainers actually work?',
    a: "Think of it as having a dedicated designer on your team for a flat monthly rate. You get a set number of hours each month to use however you need—whether that's one big project or lots of small requests. We sync regularly and work through your priorities systematically.",
  },
  {
    q: "What if I don't use all my hours?",
    a: "Unused hours roll over to the next month (up to 25% of your plan). This gives you flexibility during quiet periods without losing value. We also proactively suggest projects to help you get the most from your retainer.",
  },
  {
    q: 'How fast can you start?',
    a: "For retainers, we can typically kick off within 3-5 business days. Project work usually begins within a week of signing. We don't do lengthy onboarding—we ask the right questions, then get straight to work.",
  },
  {
    q: 'Who will be working on my account?',
    a: 'Every account is led by a senior designer with 10+ years of experience. For larger retainers and projects, you may work with a small team, but you always have a dedicated point of contact who knows your brand inside out.',
  },
  {
    q: 'Can I switch between retainers and projects?',
    a: "Absolutely. Many clients use retainers for ongoing needs and projects for major initiatives. Retainer clients also get priority scheduling and discounts on project work, so it often makes sense to do both.",
  },
  {
    q: 'What\'s included in "unlimited revisions"?',
    a: "For retainer work, we'll refine until you're happy. For projects, we include two formal revision rounds within scope, then work by the hour beyond that. In practice, we rarely hit revision limits because we align on direction early.",
  },
  {
    q: 'Do you work with international clients?',
    a: "Yes! About 40% of our clients are outside North America. We structure our days to overlap with different time zones, and we use async tools to keep work moving between check-ins.",
  },
  {
    q: 'What if we need to pause or cancel?',
    a: "Life happens. You can pause or cancel your retainer with 30 days notice. When you're ready to return, we prioritize getting you back in the queue. We've had clients pause and return multiple times—it's a long-term relationship, not a contract trap.",
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[07] Answers</motion.div>

      <div className="grid gap-16" style={{ gridTemplateColumns: '280px 1fr' }}>
        <div>
          <motion.div {...fadeUp(0.05)} className="section-heading mb-5">FAQ</motion.div>
          <motion.p {...fadeUp(0.1)} className="text-sm mb-8" style={{ color: '#888' }}>
            Everything else you're wondering.
          </motion.p>
          <motion.div
            {...fadeUp(0.15)}
            className="p-6"
            style={{ background: '#0d0d0d', border: '1px solid #1c1c1c' }}
          >
            <p className="font-semibold text-sm text-white mb-2">Have a question?</p>
            <p className="text-xs leading-loose mb-5" style={{ color: '#777' }}>
              Reach out anytime. We're happy to answer any questions before you commit to working together.
            </p>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
              <div>
                <div className="text-sm font-semibold text-white">Sarah Park</div>
                <div className="text-xs" style={{ color: '#666' }}>Project Manager</div>
              </div>
            </div>
            <a
              href="#"
              className="flex items-center justify-between font-semibold text-sm"
              style={{ background: '#fff', color: '#000', padding: '11px 16px' }}
            >
              Ask a question
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </a>
          </motion.div>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              {...fadeUp(0.05 + i * 0.04)}
              style={{ borderBottom: '1px solid #1c1c1c' }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-5 text-left"
              >
                <span
                  className="font-medium text-sm pr-8"
                  style={{ color: open === i ? '#fff' : '#888' }}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center"
                  style={{ border: '1px solid #333', borderRadius: '50%' }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-sm leading-loose" style={{ color: '#777' }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
