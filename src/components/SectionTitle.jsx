import React from 'react'

// Encabezado de sección: título y bajada, alineado a la izquierda por defecto.
// "badge" se mantiene por compatibilidad, pero ya no se muestra como etiqueta decorativa.
const SectionTitle = ({ title, highlight, subtitle, align = 'left' }) => (
  <div className={`mb-12 md:mb-16 max-w-2xl ${align === 'center' ? 'text-center mx-auto' : ''}`}>
    <h2 className="h2-section text-ink dark:text-white">
      {title}
      {highlight ? ` ${highlight}` : ''}
    </h2>
    {subtitle && (
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{subtitle}</p>
    )}
  </div>
)

export default SectionTitle
