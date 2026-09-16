import React, { useEffect } from 'react'
import { X } from 'lucide-react'

const PrivacyModal = ({ isOpen, onClose }) => {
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
          aria-label="Cerrar"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <X size={20} className="text-gray-500 dark:text-gray-400" />
        </button>

        {/* Encabezado */}
        <div className="mb-6">
          <span className="badge-soft">Legal</span>
          <h2 className="h2-section text-[#1A1A1A] dark:text-white mt-2">
            Política de privacidad
          </h2>
        </div>

        {/* Contenido */}
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
            <strong style={{ color: '#D99A35' }}>
              Este sitio opera en cumplimiento de la Ley N° 21.719 sobre Protección de Datos Personales de Chile, vigente desde el 1 de diciembre de 2026.
            </strong>
          </p>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
            En Actualizatech respetamos tu privacidad. Los datos que nos proporcionas a través de este sitio web (nombre, correo electrónico, mensaje) son utilizados únicamente para responder a tus consultas y brindarte información sobre nuestros servicios. No compartimos tus datos con terceros, ni los utilizamos para fines de marketing sin tu consentimiento explícito.
          </p>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
            Puedes solicitar la eliminación de tus datos en cualquier momento escribiendo a{' '}
            <a href="mailto:hola@actualizatech.cl" className="underline" style={{ color: '#1F6F63' }}>
              hola@actualizatech.cl
            </a>.
          </p>

          <p className="text-sm text-gray-400 dark:text-gray-500 font-light pt-4 border-t border-gray-100 dark:border-gray-800">
            Última actualización: {new Date().toLocaleDateString('es-CL')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyModal