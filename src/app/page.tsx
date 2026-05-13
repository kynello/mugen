'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import IntroScreen from '@/components/IntroScreen'
import HeroSection from '@/components/HeroSection'
import Ticker from '@/components/Ticker'
import ApproachSection from '@/components/ApproachSection'
import CaseStudies from '@/components/CaseStudies'
import WhyChooseUs from '@/components/WhyChooseUs'
import ServicesSection from '@/components/ServicesSection'
import ProcessSection from '@/components/ProcessSection'
import PricingSection from '@/components/PricingSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FaqSection from '@/components/FaqSection'
import ArticlesSection from '@/components/ArticlesSection'
import Footer from '@/components/Footer'

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => {
    document.body.style.overflow = introComplete ? 'auto' : 'hidden'
    return () => { document.body.style.overflow = 'auto' }
  }, [introComplete])

  return (
    <main>
      <AnimatePresence>
        {!introComplete && (
          <IntroScreen onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />
        <HeroSection />
        <Ticker />
        <ApproachSection />
        <CaseStudies />
        <WhyChooseUs />
        <ServicesSection />
        <ProcessSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <ArticlesSection />
        <Footer />
      </motion.div>
    </main>
  )
}
