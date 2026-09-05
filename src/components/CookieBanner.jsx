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
        Usamos cookies para mejorar tu experiencia. Al continuar, aceptas su uso.
      </p>
      <button
        onClick={accept}
        className="mt-3 bg-teal text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-teal/90 transition"
      >
        Entendido
      </button>
    </div>
  )
}

export default CookieBanner