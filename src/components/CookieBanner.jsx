import React, { useState, useEffect } from 'react'
import PrivacyModal from './PrivacyModal.jsx'
import { useLang } from '../i18n'

const CookieBanner = () => {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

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
    <>
      <div className="fixed bottom-4 left-4 max-w-xs mr-4 bg-white dark:bg-surface-dark shadow-2xl rounded-2xl p-4 border border-gray-200 dark:border-gray-700 z-50">
        <p className="text-sm text-ink dark:text-white">
          {t.cookie.text}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={accept}
            className="text-white px-4 py-2 rounded-full text-sm font-bold transition"
            style={{ backgroundColor: '#0E7C74' }}
          >
            {t.cookie.ok}
          </button>
          <button
            onClick={() => setShowPrivacy(true)}
            className="text-sm font-medium hover:underline text-teal dark:text-amber"
          >
            {t.cookie.more}
          </button>
        </div>
      </div>

      {/* Modal de privacidad */}
      <PrivacyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
    </>
  )
}

export default CookieBanner