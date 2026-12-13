import React from 'react'
import { wa } from '../config'
import { useLang } from '../i18n'

// Botón flotante de WhatsApp visible en todo el sitio
const WhatsAppFloat = () => {
  const { t, lang } = useLang()
  return (
  <a
    href={wa(t.wa.default)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={lang === 'en' ? 'Message me on WhatsApp' : 'Escríbeme por WhatsApp'}
    className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
    style={{ backgroundColor: '#25D366' }}
  >
    <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true">
      <path d="M16.04 3C8.9 3 3.1 8.8 3.1 15.94c0 2.28.6 4.5 1.73 6.46L3 29l6.77-1.78a12.9 12.9 0 0 0 6.27 1.6h.01c7.13 0 12.93-5.8 12.94-12.94A12.93 12.93 0 0 0 16.04 3Zm0 23.64h-.01c-1.93 0-3.82-.52-5.47-1.5l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.7 10.7 0 0 1-1.64-5.7c0-5.93 4.83-10.75 10.76-10.75a10.76 10.76 0 0 1 10.74 10.76c0 5.93-4.83 10.69-10.79 10.69Zm5.9-8.05c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.8-2.22-.18-.32-.02-.5.14-.65.15-.15.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.67 0 1.58 1.15 3.1 1.31 3.32.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.47.2 2.02.12.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  </a>
  )
}

export default WhatsAppFloat
