import React, { useState, useEffect, lazy, Suspense } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import HowWeWork from './components/HowWeWork'
import Pricing from './components/Pricing'
import About from './components/About'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import BackToTop from './components/BackToTop'
import WhatsAppFloat from './components/WhatsAppFloat'
import { LangProvider, useLang } from './i18n'

// El panel admin se descarga solo cuando entras a /admin
const Admin = lazy(() => import('./admin/Admin'))

function useTheme() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    let saved = null
    try { saved = localStorage.getItem('actualizatech-theme') } catch { /* sin acceso */ }
    const isDark = saved === 'dark'
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])
  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('actualizatech-theme', next ? 'dark' : 'light') } catch { /* sin acceso */ }
  }
  return [dark, toggleDark]
}

const SkipLink = () => {
  const { t } = useLang()
  return (
    <a href="#servicios" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-white px-4 py-2 rounded">
      {t.nav.skip}
    </a>
  )
}

function App() {
  const [dark, toggleDark] = useTheme()

  if (window.location.pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<div className="min-h-screen grid place-items-center text-gray-500">Cargando panel…</div>}>
        <Admin />
      </Suspense>
    )
  }

  return (
    <LangProvider>
      <SkipLink />
      <Header dark={dark} toggleDark={toggleDark} />
      <main>
        <Hero />
        <Services />
        <Projects />
        <HowWeWork />
        <Pricing />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
      <BackToTop />
      <WhatsAppFloat />
    </LangProvider>
  )
}

export default App
