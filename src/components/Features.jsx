import React from 'react'
import { Check } from 'lucide-react'
import MockupPanel from './MockupPanel'
import MockupDashboard from './MockupDashboard'
import MockupChat from './MockupChat'

const Features = () => {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        {/* Encabezado general */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }}></span>
          </div>
          <span className="badge-soft">Servicios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
            Lo que puedo construir para ti
          </h2>
        </div>

        <div className="space-y-24">
          {/* Bloque 1: Panel de administración simple (mockup a la derecha) */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="badge-soft mb-4 inline-block">📊 Gestión intuitiva</span>
              <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
                Panel de administración <span style={{ color: '#D99A35' }}>simple</span>
              </h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                Gestiona noticias, galerías y contenido sin necesidad de conocimientos técnicos. Todo desde una interfaz limpia y pensada para usuarios finales.
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  'Gestión de noticias y comunicados',
                  'Galería de fotos ilimitada',
                  'Actualización de datos de contacto y horarios',
                  'Cambios en segundos, sin instalar nada'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Check size={16} style={{ color: '#1F6F63' }} className="flex-shrink-0" />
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

          {/* Bloque 2: Sistemas a medida (mockup a la izquierda) */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700">
                <MockupDashboard />
              </div>
            </div>
            <div>
              <span className="badge-soft mb-4 inline-block">⚙️ A tu medida</span>
              <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
                Sistemas a <span style={{ color: '#D99A35' }}>medida</span>
              </h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                Inventarios, ventas, tiendas online o cualquier flujo de trabajo específico de tu negocio. Construimos lo que necesitas, sin limitaciones.
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  'Control de inventario en tiempo real',
                  'Reportes de ventas automáticos',
                  'Integración con pagos (Webpay, Mercado Pago)',
                  'Escalable según el crecimiento del negocio'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Check size={16} style={{ color: '#1F6F63' }} className="flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bloque 3: Automatización e IA (mockup a la derecha) */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="badge-soft mb-4 inline-block">🤖 Inteligencia Artificial</span>
              <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
                Automatización e <span style={{ color: '#D99A35' }}>Inteligencia Artificial</span>
              </h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                Chatbots, respuestas automáticas y flujos de trabajo con IA integrados a tu sitio o WhatsApp. Formación certificada en desarrollo de aplicaciones con IA (IBM, Python/Flask, Java/Spring).
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  'Chatbots de atención al cliente',
                  'Automatización de tareas repetitivas',
                  'Integración de IA en tus sistemas existentes'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Check size={16} style={{ color: '#1F6F63' }} className="flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700">
                <MockupChat />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features