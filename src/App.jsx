import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Comparison from './components/Comparison'
import Features from './components/Features'
import CTA from './components/CTA'
import HowWeWork from './components/HowWeWork'
import Pricing from './components/Pricing'
import WhyUs from './components/WhyUs'
import About from './components/About'
import Trust from './components/Trust'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('actualizatech-theme')
    if (saved === 'dark') {
      setDark(true)
      document.documentElement.classList.add('dark')
    } else if (saved === 'light') {
      setDark(false)
      document.documentElement.classList.remove('dark')
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setDark(prefersDark)
      if (prefersDark) document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDark = () => {
    const newDark = !dark
    setDark(newDark)
    if (newDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('actualizatech-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('actualizatech-theme', 'light')
    }
  }

  return (
    <>
      <Header dark={dark} toggleDark={toggleDark} />
      <main>
        <Hero />
        <Services />
        <Comparison />
        <Features />
        <CTA />
        <HowWeWork />
        <Pricing />
        <WhyUs />
        <About />
        <Trust />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}

export default App