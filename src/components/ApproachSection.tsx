'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function ApproachSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const words = [
    { text: 'Traditional', color: '#444' },
    { text: 'agencies', color: '#444' },
    { text: 'perfected', color: '#444' },
    { text: 'the', color: '#444' },
    { text: 'art', color: '#444' },
    { text: 'of', color: '#444' },
    { text: 'the', color: '#444' },
    { text: 'pitch.', color: '#888' },
    { text: 'We', color: '#fff' },
    { text: 'perfected', color: '#fff' },
    { text: 'the', color: '#fff' },
    { text: 'art', color: '#fff' },
    { text: 'of', color: '#fff' },
    { text: 'the', color: '#fff' },
    { text: 'work.', color: '#fff' },
    { text: 'When', color: '#888' },
    { text: 'you', color: '#888' },
    { text: 'need', color: '#888' },
    { text: 'design', color: '#888' },
    { text: 'that', color: '#888' },
    { text: 'moves', color: '#888' },
    { text: 'at', color: '#888' },
    { text: 'the', color: '#888' },
    { text: 'speed', color: '#888' },
    { text: 'of', color: '#888' },
    { text: 'your', color: '#888' },
    { text: 'ambition,', color: '#888' },
    { text: 'you', color: '#555' },
    { text: 'need', color: '#555' },
    { text: 'a', color: '#555' },
    { text: 'different', color: '#555' },
    { text: 'kind', color: '#555' },
    { text: 'of', color: '#555' },
    { text: 'studio.', color: '#555' },
  ]

  return (
    <section
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.span {...fadeUp(0)} className="text-xs block mb-6" style={{ color: '#555', letterSpacing: '0.06em' }}>
        [Our Approach]
      </motion.span>

      <div ref={ref} className="approach-heading mb-20 max-w-[1200px] leading-none">
        {words.map((w, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.025, ease: [0.16, 1, 0.3, 1] }}
            style={{ color: w.color, marginRight: '0.25em', display: 'inline-block' }}
          >
            {w.text}
          </motion.span>
        ))}
      </div>

      {/* Founder card */}
      <div className="grid gap-14" style={{ gridTemplateColumns: '280px 1fr' }}>
        <motion.div
          {...fadeUp(0.1)}
          style={{ background: '#0d0d0d', border: '1px solid #1c1c1c' }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{ aspectRatio: '1/1', background: 'linear-gradient(145deg, #181818 0%, #0d0d0d 100%)' }}
          >
            <div className="w-20 h-20 rounded-full" style={{ background: '#2a2a2a' }} />
            <div
              className="absolute bottom-3 right-3 w-6 h-6 flex items-center justify-center cursor-pointer"
              style={{ background: '#fff', color: '#000' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="font-semibold text-white">Alex West</div>
            <div className="text-xs mt-0.5" style={{ color: '#666' }}>Founder & Creative Director</div>
          </div>
        </motion.div>

        <div className="flex flex-col gap-8">
          <motion.div {...fadeUp(0.15)}>
            <p className="text-2xl font-bold leading-relaxed" style={{ color: '#888' }}>
              "
            </p>
            <p className="text-xl font-semibold leading-relaxed text-white" style={{ maxWidth: '640px' }}>
              After 15 years in traditional agencies, I saw the same problems repeatedly. Talented designers spending more time in meetings than creating. Clients paying for process instead of progress. Great ideas dying in revision purgatory.
            </p>
          </motion.div>

          <div className="grid gap-8" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <motion.p {...fadeUp(0.2)} className="text-sm leading-loose" style={{ color: '#888' }}>
              So I built Mugen differently. No endless meetings, no office politics, no pitches that promise everything. Just talented designers doing what they do best.
            </motion.p>
            <motion.div {...fadeUp(0.25)}>
              <p className="text-sm leading-loose" style={{ color: '#888' }}>
                We create design that actually solves problems. We're obsessive about the details because that's what our clients pay us for. To care as much as they do.
              </p>
              <p className="text-sm mt-4" style={{ color: '#555' }}>
                That's the Mugen way. <em style={{ color: '#777' }}>Simple, but not easy.</em>
              </p>
            </motion.div>
          </div>

          <motion.a
            {...fadeUp(0.3)}
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-white w-fit"
            style={{ borderBottom: '1px solid #333', paddingBottom: '4px' }}
          >
            The studio
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
