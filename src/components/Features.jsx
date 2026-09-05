import React from 'react'
import MockupPanel from './MockupPanel'
import MockupDashboard from './MockupDashboard'

const Features = () => {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-6 space-y-24">
        {/* Bloque 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="badge-soft mb-4 inline-block">📊 Gestión intuitiva</span>
            <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
              Panel de administración <span className="text-amber">simple</span>
            </h3>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              Gestiona noticias, galerías y contenido sin necesidad de conocimientos técnicos. Todo desde una interfaz limpia y pensada para usuarios finales.
            </p>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700">
              <MockupPanel />
            </div>
          </div>
        </div>

        {/* Bloque 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700">
              <MockupDashboard />
            </div>
          </div>
          <div>
            <span className="badge-soft mb-4 inline-block">⚙️ A tu medida</span>
            <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
              Sistemas a <span className="text-amber">medida</span>
            </h3>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              Inventarios, ventas, tiendas online o cualquier flujo de trabajo específico de tu negocio. Construimos lo que necesitas, sin limitaciones.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features