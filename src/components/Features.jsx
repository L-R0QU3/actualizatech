import React from 'react'
import { Check } from 'lucide-react'
import MockupPanel from './MockupPanel'
import MockupDashboard from './MockupDashboard'

const Features = () => {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 space-y-24">
        {/* Bloque 1: Panel de administración simple */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="badge-soft mb-4 inline-block">📊 Gestión intuitiva</span>
            <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
              Panel de administración <span className="text-amber">simple</span>
            </h3>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              Gestiona noticias, galerías y contenido sin necesidad de conocimientos técnicos. Todo desde una interfaz limpia y pensada para usuarios finales.
            </p>
            {/* Lista de funciones */}
            <ul className="mt-4 space-y-2">
              {[
                'Gestión de noticias y comunicados',
                'Galería de fotos ilimitada',
                'Actualización de datos de contacto y horarios',
                'Cambios en segundos, sin instalar nada'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <Check size={16} className="text-teal-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700">
              <MockupPanel />
            </div>
          </div>
        </div>

        {/* Bloque 2: Sistemas a medida */}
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
            {/* Lista de funciones */}
            <ul className="mt-4 space-y-2">
              {[
                'Control de inventario en tiempo real',
                'Reportes de ventas automáticos',
                'Integración con pagos (Webpay, Mercado Pago)',
                'Escalable según el crecimiento del negocio'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <Check size={16} className="text-teal-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features