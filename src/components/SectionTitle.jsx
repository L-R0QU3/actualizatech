import React from 'react'

// Encabezado de sección reutilizable: raya ámbar, etiqueta, título y bajada
const SectionTitle = ({ badge, title, highlight, subtitle, align = 'center' }) => (
  <div className={`mb-14 ${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl`}>
    <div className={`flex mb-2 ${align === 'center' ? 'justify-center' : ''}`}>
      <span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }} />
    </div>
    {badge && <span className="badge-soft">{badge}</span>}
    <h2 className="h2-section text-[#1A1A1A] dark:text-white mt-2">
      {title}
      {highlight && (
        <>
          {' '}
          <span style={{ color: '#D99A35' }}>{highlight}</span>
        </>
      )}
    </h2>
    {subtitle && (
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg font-light">{subtitle}</p>
    )}
  </div>
)

export default SectionTitle
