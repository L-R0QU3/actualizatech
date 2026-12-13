import { useLang } from '../i18n'
import React, { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

const BackToTop = () => {
  const { lang } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label={lang === 'en' ? 'Back to top' : 'Volver arriba'}
      className={`
        fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full
        flex items-center justify-center
        transition-all duration-300
        hover:scale-110
        ${visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
        }
      `}
      style={{
        backgroundColor: '#0C2740',
        boxShadow: '0 4px 14px rgba(18, 48, 92, 0.35)',
      }}
    >
      <ArrowUp size={20} className="text-white" />
    </button>
  )
}

export default BackToTop