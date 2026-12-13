import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { SITE } from '../config'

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
        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed font-light">
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Responsable:</strong> Luis Roque (Actualizatech). Contacto: <a href={`mailto:${SITE.email}`} className="underline" style={{ color: '#1F6F63' }}>{SITE.email}</a>.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Qué datos recojo:</strong> solo los que escribes en el formulario de contacto (nombre, negocio, WhatsApp o correo y tu mensaje), o los que me envías por WhatsApp.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Para qué:</strong> responder tu consulta y, si lo deseas, enviarte una propuesta. No vendo ni comparto tus datos, y no los uso para publicidad.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Dónde se guardan:</strong> en una base de datos protegida (Supabase) a la que solo yo tengo acceso.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Por cuánto tiempo:</strong> hasta 12 meses si no llegamos a trabajar juntos; si eres cliente, mientras dure la relación comercial.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Tus derechos:</strong> puedes pedir acceder, corregir o borrar tus datos, u oponerte a su uso, escribiendo al correo indicado.</p>
          <p><strong className="font-semibold text-[#1A1A1A] dark:text-white">Cookies:</strong> este sitio no usa cookies de seguimiento ni de publicidad. Solo guarda en tu navegador preferencias como el modo de color.</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">
            Última actualización: diciembre de 2026. Esta política sigue la Ley 19.628 y se ajustará a la Ley 21.719 antes de su entrada en vigencia.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyModal