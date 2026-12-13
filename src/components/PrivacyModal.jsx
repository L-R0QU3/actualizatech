import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { SITE } from '../config'
import { useLang } from '../i18n'

const PrivacyModal = ({ isOpen, onClose }) => {
  const { t } = useLang()
  const P = t.privacy
  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(11, 18, 32, 0.7)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-surface-dark rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          aria-label={P.close}
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <X size={20} className="text-gray-500 dark:text-gray-400" />
        </button>

        {/* Encabezado */}
        <div className="mb-6">
          <h2 className="h2-section text-ink dark:text-white">{P.title}</h2>
        </div>

        {/* Contenido */}
        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
          {P.blocks.map(([h, text]) => (
            <p key={h}><strong className="font-semibold text-ink dark:text-white">{h}:</strong> {text(SITE.email)}</p>
          ))}
          <p className="text-sm text-gray-400 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">{P.updated}</p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyModal