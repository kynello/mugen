'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ paddingTop: '56px', background: '#050505' }}
    >
      {/* Dark radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 65% 45%, rgba(55,55,55,0.18) 0%, transparent 70%)',
        }}
      />
      {/* Triangle/3D shape hint */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: '8%', top: '50%', transform: 'translateY(-45%)',
          width: '45%', height: '70%',
          background: 'radial-gradient(ellipse 55% 75% at 50% 50%, rgba(35,35,35,0.3) 0%, transparent 75%)',
          borderRadius: '50%',
        }}
      />

      {/* Title */}
      <div className="px-10 pt-14 relative">
        <motion.p
          {...fadeUp(0)}
          className="text-xs mb-3"
          style={{ color: '#555', letterSpacing: '0.05em' }}
        >
          © Since — 2016
        </motion.p>
        <motion.div
          {...fadeUp(0.05)}
          className="hero-text text-white select-none"
        >
          MUGEN
        </motion.div>
        <motion.div
          {...fadeUp(0.1)}
          className="hero-sub select-none text-right -mt-3"
          style={{ color: '#2e2e2e' }}
        >
          STUDIO
        </motion.div>
      </div>

      {/* Bottom grid */}
      <div
        className="mt-auto px-10 pb-14 grid gap-10 relative"
        style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'end' }}
      >
        {/* Rating + avatars */}
        <motion.div {...fadeUp(0.2)} className="flex items-center gap-3">
          <div className="flex">
            {['#8b6f6f','#6f8b7a','#7a6f8b','#8b7a6f'].map((c, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 flex-shrink-0"
                style={{
                  background: c,
                  borderColor: '#050505',
                  marginLeft: i === 0 ? 0 : '-6px',
                }}
              />
            ))}
            <div
              className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs flex-shrink-0"
              style={{ background: '#1c1c1c', borderColor: '#050505', marginLeft: '-6px', color: '#888' }}
            >
              ?
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-white">★★★★★ <span style={{ color: '#888' }}>4.9/5</span></div>
            <div className="text-xs" style={{ color: '#555' }}>100+ Happy clients</div>
          </div>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          {...fadeUp(0.25)}
          className="ml-auto"
          style={{
            background: '#0d0d0d',
            border: '1px solid #1c1c1c',
            padding: '24px',
            width: '310px',
          }}
        >
          <div className="flex items-center gap-2 mb-4" style={{ fontSize: '11px', color: '#888' }}>
            <div className="avail-bar">
              {[1,1,1,0,0,0,0,0,0].map((a, i) => (
                <span key={i} className={a ? 'on' : ''} />
              ))}
            </div>
            <span>2 slots open <strong className="text-white">March'26</strong></span>
          </div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
            <div>
              <div className="font-semibold text-sm text-white">Sarah Park</div>
              <div className="text-xs" style={{ color: '#666' }}>Project manager</div>
            </div>
          </div>
          <div
            className="flex justify-between items-center pt-4 mb-3 text-sm"
            style={{ borderTop: '1px solid #1c1c1c', color: '#888' }}
          >
            <span>Plans start at <strong className="text-white">$7,500 / m</strong></span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </div>
          <Link
            href="#pricing"
            className="flex items-center justify-between w-full font-semibold text-sm"
            style={{
              background: '#fff', color: '#000',
              padding: '12px 16px',
              transition: 'opacity 0.2s',
            }}
          >
            Book a 15-Min Call
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Right-side headline */}
      <motion.div
        {...fadeUp(0.3)}
        className="absolute right-10 font-semibold"
        style={{ bottom: '160px', maxWidth: '380px', fontSize: '17px', lineHeight: 1.5 }}
      >
        <span className="text-white">We've reimagined how great design happens. </span>
        <span style={{ color: '#888', fontWeight: 400 }}>
          No pitches. No proposals. No project management theater. Just exceptional work from senior designers who become an extension of your team.
        </span>
      </motion.div>
    </section>
  )
}
