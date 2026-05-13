'use client'
import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "From day one, they got what we were trying to do—make solar feel accessible, human, and forward-looking. The rebrand has completely transformed how prospects perceive us.",
    name: 'James Ortiz',
    title: 'Director of Comms',
    company: 'Solaris Energy',
    stats: [
      { val: '$12M', label: 'Investment funding secured' },
      { val: '4.8x', label: 'Social media engagement boost' },
      { val: '94%', label: 'Customer retention rate' },
    ],
  },
  {
    quote: "Our product was always strong under the hood, but we struggled to express that clearly. Now, the platform feels as powerful as it actually is. The design system alone saved us months.",
    name: 'Julian Singh',
    title: 'COO',
    company: 'Boltshift',
    stats: [
      { val: '60%', label: 'Training time reduction' },
      { val: '$2.3M', label: 'Annual efficiency savings' },
    ],
    caseStudy: 'Read case study',
  },
  {
    quote: "We knew our tech was solid, but the brand didn't reflect that. After the redesign, everything just clicked. Developers trust us, CTOs love us, and our conversion rate is through the roof.",
    name: 'Aisha Clark',
    title: 'CEO',
    company: 'Warpspeed',
    stats: [
      { val: '500x', label: 'Github stars gained post-rebrand' },
      { val: '95%', label: 'Developer-to-CTO approval rate' },
    ],
    caseStudy: 'Read case study',
  },
  {
    quote: "We came in with a fuzzy idea and left with a brand that feels completely aligned with our mission. The team really pushed us to think bigger—and the work reflects that.",
    name: 'Linh Tran',
    title: 'VP of Product',
    company: 'Ephemeral',
    stats: [
      { val: '4.6x', label: 'Conversation frequency' },
      { val: '0.8 sec', label: 'Avg response time' },
    ],
    caseStudy: 'Read case study',
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[06] Testimonials</motion.div>
      <div className="grid gap-8 mb-16" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <motion.div {...fadeUp(0.05)} className="section-heading">
            <span style={{ color: '#fff' }}>Trusted</span>{' '}
            <span style={{ color: '#555' }}>by the most<br/>innovative teams.</span>
          </motion.div>
        </div>
        <motion.p {...fadeUp(0.1)} className="text-sm pt-4" style={{ color: '#888' }}>
          Results speak louder than promises.
        </motion.p>
      </div>

      {/* Featured testimonial */}
      <motion.div
        {...fadeUp(0.15)}
        className="grid gap-8 mb-6"
        style={{ gridTemplateColumns: '280px 1fr', background: '#0d0d0d', border: '1px solid #1c1c1c', padding: '32px' }}
      >
        <div>
          <div
            className="mb-5"
            style={{ aspectRatio: '3/4', background: 'linear-gradient(145deg, #1c1c1c 0%, #0d0d0d 100%)' }}
          />
          <div>
            <div className="font-bold text-white">{testimonials[0].name}</div>
            <div className="text-xs mt-0.5" style={{ color: '#666' }}>{testimonials[0].title}</div>
            <div className="text-xs" style={{ color: '#444' }}>{testimonials[0].company}</div>
          </div>
        </div>
        <div className="flex flex-col gap-6 pt-2">
          <p className="text-xl font-semibold leading-relaxed" style={{ color: '#888' }}>
            <span style={{ color: '#fff' }}>They brought so much nuance to the brand—mystery, elegance, and a really rich visual language.</span>{' '}
            {testimonials[0].quote.split(' ').slice(15).join(' ')}
          </p>
          <div className="grid gap-4 mt-auto" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {testimonials[0].stats.map((s, i) => (
              <div key={i} style={{ borderTop: '1px solid #1c1c1c', paddingTop: '16px' }}>
                <div className="font-black text-3xl text-white" style={{ letterSpacing: '-0.03em' }}>{s.val}</div>
                <div className="text-xs mt-1" style={{ color: '#666' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 3 column testimonials */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {testimonials.slice(1).map((t, i) => (
          <motion.div
            key={t.name}
            {...fadeUp(0.2 + i * 0.08)}
            className="flex flex-col"
            style={{ background: '#0d0d0d', border: '1px solid #1c1c1c', padding: '28px' }}
          >
            <div className="flex items-center gap-3 mb-5" style={{ borderBottom: '1px solid #1c1c1c', paddingBottom: '20px' }}>
              <div className="w-9 h-9 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
              <div>
                <div className="font-semibold text-sm text-white">{t.name}</div>
                <div className="text-xs" style={{ color: '#666' }}>
                  {t.title} <span style={{ color: '#444' }}>{t.company}</span>
                </div>
              </div>
            </div>
            <p className="text-sm leading-loose mb-6" style={{ color: '#777' }}>"{t.quote}"</p>
            {t.caseStudy && (
              <a
                href="#"
                className="flex items-center gap-1.5 text-xs font-medium mt-auto text-white w-fit"
                style={{ borderBottom: '1px solid #333', paddingBottom: '3px' }}
              >
                {t.caseStudy}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
              </a>
            )}
            <div className="grid gap-3 mt-5" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {t.stats.map((s, j) => (
                <div key={j} style={{ borderTop: '1px solid #1c1c1c', paddingTop: '12px' }}>
                  <div className="font-black text-2xl text-white" style={{ letterSpacing: '-0.03em' }}>{s.val}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#666' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
