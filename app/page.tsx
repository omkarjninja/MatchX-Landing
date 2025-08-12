'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WaitlistSignup from '@/components/WaitlistSignup'
import Features from '@/components/Features'
import DatingRoom from '@/components/DatingRoom'
import Rules from '@/components/Rules'
import HowItWorks from '@/components/HowItWorks'
import WhyItWorks from '@/components/WhyItWorks'
import NotJustForDating from '@/components/NotJustForDating'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div className={isDarkMode ? 'dark-mode' : ''}>
      <Header onThemeToggle={toggleDarkMode} isDarkMode={isDarkMode} />
      <Hero isDarkMode={isDarkMode} />
      <WaitlistSignup isDarkMode={isDarkMode} />
      <Features isDarkMode={isDarkMode} />
      <DatingRoom isDarkMode={isDarkMode} />
      <Rules isDarkMode={isDarkMode} />
      <HowItWorks isDarkMode={isDarkMode} />
      <WhyItWorks isDarkMode={isDarkMode} />
      <NotJustForDating isDarkMode={isDarkMode} />
      <CTA isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </div>
  )
}
