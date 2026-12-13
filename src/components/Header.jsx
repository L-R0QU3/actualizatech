import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'
import { wa } from '../config'
import { useLang } from '../i18n'

const HREFS = ['#servicios', '#proyectos', '#precios', '#proceso', '#sobre-mi', '#faq']
const useNav = () => {
  const { t } = useLang()
  return HREFS.map((href, i) => ({ href, label: t.nav.items[i] }))
}

// Selector de idioma: muestra el idioma al que cambias
const LangToggle = ({ light }) => {
  const { lang, setLang, t } = useLang()
  return (
    <button
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      aria-label={t.nav.language}
      className={`h-9 px-3 rounded-full text-xs font-bold tracking-wide ring-1 transition ${light ? 'text-white ring-white/30 hover:bg-white/10' : 'text-ink ring-gray-300 hover:bg-gray-100 dark:text-gray-200 dark:ring-white/20 dark:hover:bg-white/10'}`}
    >
      {lang === 'es' ? 'EN' : 'ES'}
    </button>
  )
}

const Logo = ({ isSticky }) => (
  <a href="#inicio" className="flex items-center group relative" aria-label="Actualizatech, inicio">
    <span className={`font-heading text-[1.6rem] font-extrabold tracking-[-0.03em] transition-colors duration-300 ${isSticky ? 'text-ink dark:text-white' : 'text-white'}`}>
      Actualiza<span className={isSticky ? 'text-teal dark:text-amber' : 'text-amber'}>tech</span>
    </span>
  </a>
)

const DesktopNav = ({ isSticky, activeSection }) => {
  const navItems = useNav()
  return (
  <nav className="hidden lg:flex items-center gap-1">
    {navItems.map((item) => {
      const isActive = activeSection === item.href.replace('#', '')
      return (
        <a
          key={item.label}
          href={item.href}
          className={`
            relative px-4 py-2 text-sm font-medium transition-all duration-300
            ${isSticky ? 'text-gray-800 dark:text-gray-200' : 'text-white/90'}
            ${isActive ? 'font-semibold' : ''}
          `}
          style={isActive ? { color: isSticky ? '#0E7C74' : '#F0A81E' } : {}}
        >
          {item.label}
          <span
            className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`}
            style={{ backgroundColor: isSticky ? '#0E7C74' : '#F0A81E' }}
          ></span>
        </a>
      )
    })}
  </nav>
  )
}

const DesktopActions = ({ isSticky, dark, toggleDark }) => {
  const { t } = useLang()
  return (
  <div className="hidden lg:flex items-center gap-3">
    <LangToggle light={!isSticky} />
    <button
      onClick={toggleDark}
      aria-label={t.nav.theme}
      className={`
        p-2 rounded-full transition-all duration-300
        ${isSticky
          ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          : 'text-white hover:bg-white/10'
        }
      `}
    >
      {dark ? (
        <Sun size={18} className={isSticky ? 'text-amber-600 dark:text-amber-400' : 'text-amber-400'} />
      ) : (
        <Moon size={18} />
      )}
    </button>
    <a
      href={wa(t.wa.default)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all duration-300"
      style={{ backgroundColor: '#F0A81E', color: '#0C2740' }}
    >
      <Phone size={16} style={{ color: '#0C2740' }} />
      <span style={{ color: '#0C2740' }}>{t.nav.cta}</span>
    </a>
  </div>
  )
}

const MobileMenu = ({ isOpen, onClose }) => {
  const { t } = useLang()
  const navItems = useNav()
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-navy/95 dark:bg-surface-dark/95 backdrop-blur-xl">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <span className="text-xl font-black text-white">
            Actualiza<span style={{ color: '#F0A81E' }}>tech</span>
          </span>
          <button onClick={onClose} aria-label={t.nav.closeMenu} className="p-2 rounded-full hover:bg-white/10">
            <X size={24} className="text-white" />
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="text-2xl font-semibold text-white/90 hover:text-white hover:scale-105 transition-all duration-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href={wa(t.wa.default)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center gap-3 px-8 py-4 rounded-full text-lg font-bold mt-4"
            style={{ backgroundColor: '#F0A81E', color: '#0C2740' }}
          >
            <Phone size={20} style={{ color: '#0C2740' }} />
            {t.nav.ctaLong}
          </a>
        </nav>
      </div>
    </div>
  )
}

const Header = ({ dark, toggleDark }) => {
  const { t } = useLang()
  const navItems = useNav()
  const [isSticky, setIsSticky] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY >= 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = navItems.map(item => ({
        id: item.href.replace('#', ''),
        element: document.getElementById(item.href.replace('#', ''))
      }))
      let current = ''
      for (const s of sections) {
        if (s.element && s.element.getBoundingClientRect().top <= 150) current = s.id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScrollSpy, { passive: true })
    handleScrollSpy()
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [])

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isSticky ? 'bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl shadow-md' : 'bg-transparent'}`}>
        <div className="container mx-auto max-w-6xl px-5 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Logo isSticky={isSticky} />
            <DesktopNav isSticky={isSticky} activeSection={activeSection} />
            <DesktopActions isSticky={isSticky} dark={dark} toggleDark={toggleDark} />

            {/* Controles móviles */}
            <div className="lg:hidden flex items-center gap-2">
              <LangToggle light={!isSticky} />
              <button
                onClick={toggleDark}
                aria-label={t.nav.theme}
                className={`p-2 rounded-full transition-colors ${isSticky ? 'text-gray-700 dark:text-gray-300' : 'text-white'}`}
              >
                {dark ? (
                  <Sun size={18} className={isSticky ? 'text-amber-600 dark:text-amber-400' : 'text-amber-400'} />
                ) : (
                  <Moon size={18} />
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label={t.nav.openMenu}
                className={`p-2 rounded-lg transition-colors ${isSticky ? 'text-gray-700 dark:text-gray-300' : 'text-white'}`}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  )
}

export default Header