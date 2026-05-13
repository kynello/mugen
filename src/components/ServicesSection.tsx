'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  {
    num: '[01]',
    name: 'Brand Identity',
    desc: 'Complete brand systems that capture your essence and stand out in market. From strategy to execution, we build identities that resonate and scale.',
    tags: ['Logo Design','Visual Identity','Brand Guidelines','Positioning','Naming','Brand Strategy','Brand Packages'],
    gradient: 'linear-gradient(145deg, #181818 0%, #0d0d0d 100%)',
  },
  {
    num: '[02]',
    name: 'Digital Design',
    desc: 'Websites and digital experiences that convert. We design with purpose, creating user journeys that turn visitors into customers.',
    tags: ['Web Design','Landing Pages','E-commerce','Email Design','Digital Campaigns','Microsites','Web Apps'],
    gradient: 'linear-gradient(145deg, #1a2020 0%, #0d0d0d 100%)',
  },
  {
    num: '[03]',
    name: 'Product Design',
    desc: 'UI/UX that makes complex products feel simple. We balance user needs with business goals to create experiences that just work.',
    tags: ['User Interface','User Experience','Design Systems','Prototypes','Mobile Apps','SaaS Products','Dashboards'],
    gradient: 'linear-gradient(145deg, #201520 0%, #0d0d0d 100%)',
  },
  {
    num: '[04]',
    name: 'Marketing & Growth',
    desc: 'Strategic creative that drives results. From campaigns to pitch decks, we design materials that move your audience to action.',
    tags: ['Campaign Creative','Social Media','Pitch Decks','Sales Materials','Reports','Infographics','Presentations'],
    gradient: 'linear-gradient(145deg, #201a15 0%, #0d0d0d 100%)',
  },
  {
    num: '[05]',
    name: 'Development',
    desc: 'Clean code that brings designs to life. Fast, responsive, and pixel-perfect across all devices.',
    tags: ['Front-end','Webflow','Framer','React','Marketing Sites','Web Apps','CMS Integration','Performance'],
    gradient: 'linear-gradient(145deg, #151520 0%, #0d0d0d 100%)',
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function ServicesSection() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="services"
      className="px-10 py-28"
      style={{ borderBottom: '1px solid #1c1c1c', background: '#050505' }}
    >
      <motion.div {...fadeUp(0)} className="text-xs mb-5" style={{ color: '#555' }}>[03] Services</motion.div>
      <motion.div {...fadeUp(0.05)} className="section-heading mb-4">Services</motion.div>
      <motion.p {...fadeUp(0.1)} className="text-sm mb-16 max-w-lg" style={{ color: '#888', lineHeight: 1.8 }}>
        Full-spectrum design capabilities under one roof. Whether you need a complete brand overhaul or ongoing creative support, we have the expertise to deliver. No outsourcing, no excuses, just exceptional work from our senior team.
      </motion.p>

      <div className="grid gap-12" style={{ gridTemplateColumns: '260px 1fr' }}>
        {/* Tab list */}
        <div className="flex flex-col gap-2 pt-2">
          {services.map((s, i) => (
            <motion.button
              key={s.name}
              {...fadeUp(0.1 + i * 0.05)}
              onClick={() => setActive(i)}
              className="text-left font-bold py-1 transition-colors"
              style={{
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                color: active === i ? '#fff' : '#333',
                letterSpacing: '-0.02em',
              }}
            >
              {s.name}
            </motion.button>
          ))}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="rounded-none mb-6"
              style={{ aspectRatio: '16/7', background: services[active].gradient, position: 'relative' }}
            >
              <span className="absolute top-5 left-5 text-xs" style={{ color: '#555' }}>{services[active].num}</span>
            </div>
            <div className="grid gap-10" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <h3 className="font-bold text-xl mb-3 text-white">
                  {services[active].num} {services[active].name}
                </h3>
                <p className="text-sm leading-loose" style={{ color: '#888' }}>{services[active].desc}</p>
              </div>
              <div>
                <p className="text-xs mb-4" style={{ color: '#555' }}>Categories</p>
                <div className="flex flex-wrap gap-2">
                  {services[active].tags.map(t => (
                    <span key={t} className="tag-chip">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
