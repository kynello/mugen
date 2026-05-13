'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function Footer() {
  const [time, setTime] = useState('')
  const [emailCopied, setEmailCopied] = useState(false)

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-CA', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Toronto'
    }))
    update()
    const id = setInterval(update, 10000)
    return () => clearInterval(id)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('contact@mugen.design')
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2000)
  }

  return (
    <footer
      style={{
        background: 'radial-gradient(ellipse 100% 80% at 50% 100%, rgba(30,30,30,0.3) 0%, transparent 70%), #050505',
        borderTop: '1px solid #1c1c1c',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="px-10 pt-16 pb-8">
        {/* Top row */}
        <div className="grid gap-10 mb-12" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-4">
              <div className="font-bold text-sm text-white">MUGEN®</div>
              <div className="text-xs" style={{ color: '#555' }}>
                Based in <span style={{ color: '#888' }}>Toronto (CA)</span>
              </div>
              <div className="text-xs" style={{ color: '#555' }}>{time}</div>
            </motion.div>

            <motion.button
              {...fadeUp(0.05)}
              onClick={copyEmail}
              className="flex items-center gap-3 mb-6 group"
            >
              <span className="text-xl font-semibold text-white">contact@mugen.design</span>
              <span
                className="text-xs px-2 py-0.5 transition-opacity"
                style={{
                  border: '1px solid #2a2a2a',
                  color: emailCopied ? '#fff' : '#555',
                  opacity: emailCopied ? 1 : 0.6,
                }}
              >
                {emailCopied ? 'email copied' : '+'}
              </span>
            </motion.button>

            <motion.div
              {...fadeUp(0.1)}
              className="flex items-start gap-4 p-6"
              style={{ background: '#0d0d0d', border: '1px solid #1c1c1c', maxWidth: '460px' }}
            >
              <span className="text-xl" style={{ color: '#444', lineHeight: 1 }}>"</span>
              <div>
                <p className="text-sm leading-loose" style={{ color: '#888' }}>
                  <strong className="text-white">Your next project deserves world-class design.</strong>{' '}
                  Stop settling for mediocre and start working with designers who care as much as you do.
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-7 h-7 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
                  <div>
                    <div className="text-sm font-semibold text-white">Alex West</div>
                    <div className="text-xs" style={{ color: '#666' }}>Creative Director</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col items-end gap-8">
            <motion.div {...fadeUp(0.05)}>
              <p className="text-xs mb-3 text-right" style={{ color: '#555' }}>Subscribe to our newsletter.</p>
              <div
                className="flex items-center"
                style={{ border: '1px solid #2a2a2a', background: '#0d0d0d', width: '300px' }}
              >
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-4 py-3 text-sm bg-transparent outline-none text-white placeholder-gray-600"
                />
                <button
                  className="px-4 py-3 flex items-center justify-center transition-colors"
                  style={{ borderLeft: '1px solid #2a2a2a', color: '#888' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              </div>
            </motion.div>

            {/* Nav links */}
            <motion.nav {...fadeUp(0.1)} className="flex flex-col items-end gap-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'Studio', href: '#' },
                { label: 'Work [12]', href: '#projects' },
                { label: 'Articles [10]', href: '#articles' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'Contact', href: '#' },
              ].map(item => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="font-bold transition-colors hover:text-white"
                  style={{ fontSize: 'clamp(22px, 3vw, 40px)', color: '#2a2a2a', letterSpacing: '-0.02em' }}
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          {...fadeUp(0.15)}
          className="flex items-center justify-between pt-6"
          style={{ borderTop: '1px solid #1c1c1c' }}
        >
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs transition-colors hover:text-white" style={{ color: '#555' }}>
              Terms of Service ↗
            </a>
            <a href="#" className="text-xs transition-colors hover:text-white" style={{ color: '#555' }}>
              Privacy Policy ↗
            </a>
          </div>
          <div className="flex items-center gap-4">
            {[
              { label: 'X', href: 'https://x.com', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Z' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                className="transition-colors hover:text-white"
                style={{ color: '#444' }}
                aria-label={s.label}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.icon}/>
                </svg>
              </a>
            ))}
            <a href="https://instagram.com" className="transition-colors hover:text-white" style={{ color: '#444' }} aria-label="Instagram">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="https://dribbble.com" className="transition-colors hover:text-white" style={{ color: '#444' }} aria-label="Dribbble">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
              </svg>
            </a>
            <a href="https://linkedin.com" className="transition-colors hover:text-white" style={{ color: '#444' }} aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Big footer logo */}
      <div
        className="px-10 pb-6 select-none overflow-hidden"
        style={{ marginTop: '-10px' }}
      >
        <div
          className="text-white font-black leading-none"
          style={{ fontSize: 'clamp(60px, 11vw, 160px)', letterSpacing: '-0.04em', color: '#111' }}
        >
          MUGEN
        </div>
        <div
          className="font-black leading-none"
          style={{ fontSize: 'clamp(60px, 11vw, 160px)', letterSpacing: '-0.04em', color: '#0d0d0d', textAlign: 'right', marginTop: '-0.1em' }}
        >
          STUDIO
        </div>
      </div>
    </footer>
  )
}
