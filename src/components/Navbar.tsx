'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Navbar() {
  const [time, setTime] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-CA', {
        hour: '2-digit', minute: '2-digit', hour12: false,
        timeZone: 'America/Toronto'
      }))
    }
    updateTime()
    const id = setInterval(updateTime, 10000)
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => { clearInterval(id); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-14 transition-all duration-300"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: scrolled ? 'rgba(5,5,5,0.9)' : 'rgba(5,5,5,0.7)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <Link href="/" className="text-white font-bold text-base tracking-tight" style={{ letterSpacing: '-0.02em' }}>
          MUGEN®
        </Link>
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
          <span className="text-xs" style={{ color: '#555' }}>Toronto (CA)</span>
          <span className="text-xs" style={{ color: '#555' }}>{time}</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="#projects" className="text-sm" style={{ color: '#888' }}>
            Our Work <span style={{ color: '#555' }}>[12]</span>
          </Link>
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="flex flex-col gap-1.5 items-end"
            aria-label="Menu"
          >
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-3.5 bg-white" />
          </button>
        </div>
      </motion.nav>

      {/* Full-screen menu overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'all' : 'none' }}
        className="fixed inset-0 z-[150] flex flex-col justify-center px-16"
        style={{ background: 'rgba(5,5,5,0.97)' }}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-5 right-8 text-white text-2xl font-light"
        >
          ✕
        </button>
        <nav className="flex flex-col gap-6">
          {['Home','Studio','Work','Articles','Pricing','Contact'].map((item, i) => (
            <motion.a
              key={item}
              href={item === 'Home' ? '/' : `#${item.toLowerCase()}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : -20 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setMenuOpen(false)}
              className="font-bold hover:text-white transition-colors"
              style={{ fontSize: 'clamp(32px, 5vw, 64px)', color: '#555', letterSpacing: '-0.03em' }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </>
  )
}
