'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  { num: '[01]', name: 'Quantum', year: '2025', cat: 'Brand Strategy & Product Design', gradient: 'linear-gradient(145deg, #2a1f40 0%, #0d0d0d 80%)' },
  { num: '[02]', name: 'Cubekit', year: '2024', cat: 'Brand Identity & Product Design', gradient: 'linear-gradient(145deg, #1a2a2e 0%, #0d0d0d 80%)' },
  { num: '[03]', name: 'Ephemeral', year: '2024', cat: 'Brand Identity & Product Design', gradient: 'linear-gradient(145deg, #2a2520 0%, #0d0d0d 80%)' },
  { num: '[04]', name: 'Warpspeed', year: '2024', cat: 'Brand Identity & Product Design', gradient: 'linear-gradient(145deg, #151a2a 0%, #0d0d0d 80%)' },
  { num: '[05]', name: 'Magnolia', year: '2024', cat: 'Brand Strategy & Web Design', gradient: 'linear-gradient(145deg, #2a1a10 0%, #0d0d0d 80%)' },
  { num: '[06]', name: 'Global Bank', year: '2024', cat: 'Digital Transformation & Design System', gradient: 'linear-gradient(145deg, #0d1520 0%, #050505 80%)' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function CaseStudies() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section
      id="projects"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="flex items-baseline gap-3 mb-4">
        <span className="text-xs" style={{ color: '#555' }}>[01] Projects</span>
      </motion.div>
      <motion.div {...fadeUp(0.05)} className="section-heading mb-2">
        Case studies
      </motion.div>
      <motion.p {...fadeUp(0.1)} className="text-xs mb-14" style={{ color: '#555' }}>
        © 2016 - 2025
      </motion.p>

      <div className="grid gap-4 mb-12" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            {...fadeUp(i * 0.06)}
            className="overflow-hidden cursor-pointer"
            style={{ background: '#0d0d0d' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', background: p.gradient }}>
              <motion.div
                className="absolute inset-0"
                animate={{ scale: hovered === i ? 1.04 : 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ background: p.gradient }}
              />
              <span
                className="absolute top-4 left-4 text-xs"
                style={{ color: '#555' }}
              >
                {p.num}
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-lg" style={{ color: 'rgba(255,255,255,0.15)' }}>{p.name}</span>
              </div>
              <div
                className="absolute bottom-3 right-3 w-6 h-6 flex items-center justify-center"
                style={{ background: '#fff', color: '#000' }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                </svg>
              </div>
            </div>
            <div
              className="flex justify-between items-end px-5 py-4"
              style={{ background: '#0d0d0d', borderTop: '1px solid #1c1c1c' }}
            >
              <div>
                <div className="font-bold text-lg text-white">{p.name}</div>
                <div className="text-xs mt-1" style={{ color: '#666' }}>{p.cat}</div>
              </div>
              <span className="text-sm" style={{ color: '#555' }}>{p.year}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp(0.4)} className="flex justify-end">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-medium text-white"
        >
          <span style={{ color: '#555' }}>[12]</span> All Case Studies
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
        </a>
      </motion.div>
    </section>
  )
}
