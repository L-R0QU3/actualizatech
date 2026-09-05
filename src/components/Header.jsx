import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'

// ============================================================
// CONFIGURACIÓN DE NAVEGACIÓN
// ============================================================
const navItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Precios', href: '#precios' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

// ============================================================
// COMPONENTE DE LOGO (ámbar forzado)
// ============================================================
const Logo = ({ isSticky }) => {
  return (
    <a href="/" className="flex items-center group relative">
      <span className={`
        text-2xl font-black tracking-tight transition-colors duration-300
        ${isSticky ? 'text-gray-900 dark:text-white' : 'text-white'}
      `}>
        Actualiza
        <span style={{ color: '#E2A63B' }}>tech</span>
      </span>
      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </a>
  )
}

// ============================================================
// NAVEGACIÓN DESKTOP (contraste mejorado)
// ============================================================
const DesktopNav = ({ isSticky, activeSection }) => {
  return (
    <nav className="hidden lg:flex items-center gap-2">
      {navItems.map((item) => {
        const isActive = activeSection === item.href.replace('#', '')
        return (
          <a
            key={item.label}
            href={item.href}
            className={`
              relative px-4 py-2 text-sm font-medium transition-all duration-300
              ${isSticky 
                ? 'text-gray-800 dark:text-gray-200 hover:text-amber' 
                : 'text-white/90 hover:text-white'}
              ${isActive ? 'text-amber font-semibold' : ''}
              group
            `}
          >
            {item.label}
            <span className={`
              absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300
              ${isActive 
                ? 'w-full bg-amber-500' 
                : 'w-0 group-hover:w-full bg-amber-500'}
            `}></span>
          </a>
        )
      })}
    </nav>
  )
}

// ============================================================
// ACCIONES DESKTOP (WhatsApp sólido + badge corregido)
// ============================================================
const DesktopActions = ({ isSticky, dark, toggleDark }) => {
  return (
    <div className="hidden lg:flex items-center gap-4">
      <button
        onClick={toggleDark}
        className={`
          p-2 rounded-full transition-all duration-300
          ${isSticky 
            ? 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300' 
            : 'hover:bg-white/10 text-white'}
        `}
        aria-label="Cambiar tema"
      >
        {dark ? <Sun size={18} className="text-amber" /> : <Moon size={18} />}
      </button>

      {/* Botón WhatsApp con fondo amarillo sólido FORZADO */}
      <a
        href="https://wa.me/56912345678"
        target="_blank"
        rel="noopener noreferrer"
        className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        style={{ 
          backgroundColor: '#E2A63B',
          color: '#12213B',
          boxShadow: '0 4px 14px rgba(226, 166, 59, 0.35)'
        }}
      >
        <Phone size={16} style={{ color: '#12213B' }} />
        <span style={{ color: '#12213B' }}>WhatsApp</span>
        
        {/* Badge rojo anclado a la esquina del botón */}
        <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-navy">
          1
        </span>
      </a>
    </div>
  )
}

// ============================================================
// MENÚ MÓVIL (contraste mejorado y WhatsApp sólido)
// ============================================================
const MobileMenu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-navy/95 dark:bg-surface-dark/95 backdrop-blur-xl">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <span className="text-xl font-black text-white">
            Actualiza<span style={{ color: '#E2A63B' }}>tech</span>
          </span>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X size={24} className="text-white" />
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
          {navItems.map((item, index) => (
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
            href="https://wa.me/56912345678"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center gap-3 px-8 py-4 rounded-full text-lg font-bold mt-4"
            style={{ 
              backgroundColor: '#E2A63B',
              color: '#12213B',
              boxShadow: '0 4px 14px rgba(226, 166, 59, 0.3)'
            }}
          >
            <Phone size={20} style={{ color: '#12213B' }} />
            <span style={{ color: '#12213B' }}>WhatsApp</span>
          </a>
        </nav>
      </div>
    </div>
  )
}

// ============================================================
// COMPONENTE PRINCIPAL DEL HEADER
// ============================================================
const Header = ({ dark, toggleDark }) => {
  const [isSticky, setIsSticky] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [prevScrollY, setPrevScrollY] = useState(0)
  const [isHidden, setIsHidden] = useState(false)

  // Efecto scroll: sticky y ocultar/mostrar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsSticky(currentScrollY >= 50)
      if (currentScrollY > 100) {
        setIsHidden(currentScrollY > prevScrollY && currentScrollY > 100)
      } else {
        setIsHidden(false)
      }
      setPrevScrollY(currentScrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevScrollY])

  // Scroll spy para sección activa
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = navItems.map(item => ({
        id: item.href.replace('#', ''),
        element: document.getElementById(item.href.replace('#', ''))
      }))
      let currentSection = ''
      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect()
          if (rect.top <= 150) {
            currentSection = section.id
          }
        }
      }
      setActiveSection(currentSection)
    }
    window.addEventListener('scroll', handleScrollSpy, { passive: true })
    handleScrollSpy()
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [])

  return (
    <>
      <header 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${isSticky 
            ? 'bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl shadow-md shadow-black/5' 
            : 'bg-transparent'}
          ${isHidden ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        <div className="container mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Logo isSticky={isSticky} />
            <DesktopNav isSticky={isSticky} activeSection={activeSection} />
            <DesktopActions isSticky={isSticky} dark={dark} toggleDark={toggleDark} />
            
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={toggleDark}
                className={`p-2 rounded-full transition-colors ${isSticky ? 'text-gray-700 dark:text-gray-300' : 'text-white'}`}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 rounded-lg transition-colors ${isSticky ? 'text-gray-700 dark:text-gray-300' : 'text-white'}`}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-500/20 to-transparent" />
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  )
}

export default Header