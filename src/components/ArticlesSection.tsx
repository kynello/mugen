'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const articles = [
  {
    category: 'Trends',
    date: 'Feb 3, 2025',
    title: "Beyond minimalism: what's next in web design.",
    readTime: '4 min read',
    excerpt: 'After a decade of stark minimalism, web design is evolving. Discover the emerging trends in typography, motion, and interactivity.',
    author: 'Emma Wright',
    role: 'Project Manager',
    gradient: 'linear-gradient(145deg, #1a1e2a 0%, #0d1018 100%)',
  },
  {
    category: 'Strategy',
    date: 'Apr 16, 2025',
    title: 'Building brands that scale.',
    readTime: '4 min read',
    excerpt: "The brand that gets you to $1M will strangle you at $100M. Learn how to build flexible brand systems that grow with your business, not against it.",
    author: 'Alex West',
    role: 'Creative Director',
    gradient: 'linear-gradient(145deg, #1a1620 0%, #0d0d0d 100%)',
  },
  {
    category: 'Trends',
    date: 'Apr 1, 2025',
    title: 'Designing for human connection.',
    readTime: '4 min read',
    excerpt: 'Learn how emotional design drives 30% higher retention. Explore micro-interactions, animation, and purposeful UI patterns.',
    author: 'Emma Wright',
    role: 'Project Manager',
    gradient: 'linear-gradient(145deg, #201515 0%, #100808 100%)',
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function ArticlesSection() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section
      id="articles"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[08] Articles</motion.div>
      <div className="grid gap-8 mb-14" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        <motion.div {...fadeUp(0.05)} className="section-heading">
          <span style={{ color: '#fff' }}>Strategies</span>{' '}
          <span style={{ color: '#555' }}>& insights<br/>from the team.</span>
        </motion.div>
        <motion.p {...fadeUp(0.1)} className="text-sm pt-3" style={{ color: '#888', lineHeight: 1.8 }}>
          We share what we've learned building brands that matter. Deep dives into design thinking, creative process, and the intersection of business and aesthetics. No fluff, just honest perspectives from the trenches of client work.
        </motion.p>
      </div>

      <div className="grid gap-4 mb-10" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {articles.map((a, i) => (
          <motion.div
            key={a.title}
            {...fadeUp(0.1 + i * 0.07)}
            className="overflow-hidden cursor-pointer"
            style={{ background: '#0d0d0d', border: '1px solid #1c1c1c' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', background: a.gradient }}>
              <div className="absolute top-4 left-4 flex gap-2 items-center">
                <span
                  className="text-xs font-medium px-2.5 py-1"
                  style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)', color: '#ccc' }}
                >
                  {a.category}
                </span>
                <span className="text-xs" style={{ color: '#888' }}>{a.date}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3
                  className="font-bold text-lg leading-tight text-white"
                  style={{ fontSize: 'clamp(16px, 2vw, 22px)' }}
                >
                  {a.title}
                </h3>
              </div>
              <motion.div
                className="absolute bottom-4 right-4 w-7 h-7 flex items-center justify-center"
                animate={{ opacity: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ background: '#fff', color: '#000' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
              </motion.div>
            </div>
            <motion.div
              animate={{ height: hovered === i ? 'auto' : '0px', opacity: hovered === i ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden px-5"
            >
              <div className="py-5">
                <p className="text-xs mb-3" style={{ color: '#888' }}>{a.readTime}</p>
                <p className="text-sm leading-loose mb-4" style={{ color: '#777' }}>{a.excerpt}</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full flex-shrink-0" style={{ background: '#2a2a2a' }} />
                  <div>
                    <div className="text-xs font-semibold text-white">{a.author}</div>
                    <div className="text-xs" style={{ color: '#666' }}>{a.role} · MUGEN®</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp(0.4)} className="flex justify-end">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-medium text-white"
        >
          <span style={{ color: '#555' }}>[10]</span> All Articles
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
        </a>
      </motion.div>
    </section>
  )
}
