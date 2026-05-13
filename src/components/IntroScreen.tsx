'use client'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props { onComplete: () => void }

export default function IntroScreen({ onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, 2800)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: '#050505' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center gap-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-white font-black tracking-tight"
          style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.04em' }}
        >
          MUGEN®
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm"
          style={{ color: '#666' }}
        >
          A design studio, built different.
        </motion.p>
      </div>
    </motion.div>
  )
}
