import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'
import { wa } from '../config'

const navItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Precios', href: '#precios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'FAQ', href: '#faq' },
]

const Logo = ({ isSticky }) => (
  <a href="#inicio" className="flex items-center group relative" aria-label="Actualizatech, inicio">
    <span className={`text-2xl font-black tracking-tight transition-colors duration-300 ${isSticky ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
      Actualiza<span style={{ color: '#D99A35' }}>tech</span>
    </span>
  </a>
)

const DesktopNav = ({ isSticky, activeSection }) => (
  <nav className="hidden lg:flex items-center gap-2">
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
          style={isActive ? { color: '#D99A35' } : {}}
        >
          {item.label}
          <span
            className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`}
            style={{ backgroundColor: '#D99A35' }}
          ></span>
        </a>
      )
    })}
  </nav>
)

const DesktopActions = ({ isSticky, dark, toggleDark }) => (
  <div className="hidden lg:flex items-center gap-4">
    <button
      onClick={toggleDark}
      aria-label="Cambiar tema"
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
      href={wa()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all duration-300"
      style={{ backgroundColor: '#D99A35', color: '#12305C' }}
    >
      <Phone size={16} style={{ color: '#12305C' }} />
      <span style={{ color: '#12305C' }}>Cotiza gratis</span>
    </a>
  </div>
)

const MobileMenu = ({ isOpen, onClose }) => {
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
            Actualiza<span style={{ color: '#D99A35' }}>tech</span>
          </span>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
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
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center gap-3 px-8 py-4 rounded-full text-lg font-bold mt-4"
            style={{ backgroundColor: '#D99A35', color: '#12305C' }}
          >
            <Phone size={20} style={{ color: '#12305C' }} />
            Cotiza gratis por WhatsApp
          </a>
        </nav>
      </div>
    </div>
  )
}

const Header = ({ dark, toggleDark }) => {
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
        <div className="container mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Logo isSticky={isSticky} />
            <DesktopNav isSticky={isSticky} activeSection={activeSection} />
            <DesktopActions isSticky={isSticky} dark={dark} toggleDark={toggleDark} />

            {/* Controles móviles */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={toggleDark}
                aria-label="Cambiar tema"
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
                aria-label="Abrir menú"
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