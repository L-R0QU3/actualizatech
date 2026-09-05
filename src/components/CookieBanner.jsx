import React, { useState, useEffect } from 'react'

const CookieBanner = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('actualizatech-cookies')
    if (!accepted) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('actualizatech-cookies', 'true')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-4 left-4 max-w-xs bg-white dark:bg-surface-dark shadow-2xl rounded-2xl p-4 border border-gray-200 dark:border-gray-700 z-50">
      <p className="text-sm text-[#1A1A1A] dark:text-white font-light">
        Usamos cookies esenciales para que este sitio funcione correctamente. No utilizamos cookies de seguimiento ni publicidad. Este sitio cumple con la Ley N° 21.719 de Protección de Datos Personales de Chile, vigente desde el 1 de diciembre de 2026.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          onClick={accept}
          className="bg-teal text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-teal/90 transition"
        >
          Entendido
        </button>
        <a 
          href="#privacidad" 
          className="text-sm text-amber hover:underline font-medium"
        >
          Más información
        </a>
      </div>
    </div>
  )
}

export default CookieBanner