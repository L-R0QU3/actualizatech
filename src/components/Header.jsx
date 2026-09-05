import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'

const Header = ({ dark, toggleDark }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY >= 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky
          ? 'bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm shadow-md'
          : 'bg-white/80 dark:bg-surface-dark/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-6">
        <a href="/" className="flex items-center">
          <span className="text-2xl font-heading font-bold text-[#1A1A1A] dark:text-white">
            Actualiza<span className="text-amber">tech</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {['Servicios', 'Precios', 'FAQ', 'Contacto'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-semibold text-gray-600 hover:text-amber dark:text-gray-300 dark:hover:text-amber transition duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/56912345678"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-amber text-navy px-5 py-2 rounded-full text-sm font-bold shadow-amber hover:bg-amber/90 hover:-translate-y-0.5 transition duration-300"
          >
            <Phone size={16} />
            WhatsApp
          </a>
          <button
            onClick={toggleDark}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition"
            aria-label="Cambiar tema"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 transition"
            aria-label="Menú"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm border-t dark:border-gray-700 py-4">
          <div className="container mx-auto flex flex-col gap-4 px-4">
            {['Servicios', 'Precios', 'FAQ', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="text-gray-700 dark:text-gray-300 hover:text-amber dark:hover:text-amber transition"
              >
                {item}
              </a>
            ))}
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber text-navy px-4 py-2 rounded-full text-center font-bold shadow-amber"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header