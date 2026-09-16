import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: '¿El dominio es mío o de la agencia?',
    a: 'El dominio siempre se registra a tu nombre. Tú eres el propietario legal y puedes transferirlo, renovarlo o cambiarlo cuando quieras. Yo solo te ayudo con la configuración inicial.'
  },
  {
    q: '¿Qué incluye el mantenimiento del Plan Pro?',
    a: 'Incluye hosting con certificado SSL, actualizaciones de seguridad proactivas, backups semanales automatizados, monitoreo de caídas con SLA, y soporte prioritario por correo y WhatsApp.'
  },
  {
    q: '¿Cuánto tiempo toma construir un sitio?',
    a: 'De 5 a 10 días hábiles para una landing page básica. Para proyectos más grandes (sistemas a medida, tiendas online, integraciones con APIs), te confirmo el plazo exacto en la cotización.'
  },
  {
    q: '¿Por qué no usan WordPress?',
    a: 'Porque construyo código a medida para crear sitios más rápidos, seguros y sin dependencia de plugins de terceros que pueden romperse o quedar obsoletos, asegurando mayor estabilidad a largo plazo.'
  },
  {
    q: '¿Usan inteligencia artificial para generar código?',
    a: 'Uso la IA como herramienta de apoyo para agilizar tareas repetitivas o sugerir soluciones, pero reviso, ajusto y optimizo manualmente cada línea de código final antes de entregarlo.'
  },
  {
    q: '¿Puedo cambiar de proveedor después?',
    a: 'Por supuesto. Al finalizar el proyecto te entrego el código fuente completo, la base de datos, documentación técnica y las credenciales de acceso, sin cláusulas de permanencia.'
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <section id="faq" className="section-padding bg-[#F1F3F6] dark:bg-surface-dark/60 transition-colors">
      <div className="container mx-auto max-w-4xl px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }}></span>
          </div>
          <span className="badge-soft">FAQ</span>
          <h2 className="h2-section text-[#1A1A1A] dark:text-white mt-2">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-surface-dark rounded-2xl shadow-card border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-hover transition duration-300"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full px-6 py-5 flex justify-between items-center text-left font-semibold text-[#1A1A1A] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50 transition"
              >
                <span className="text-lg">{item.q}</span>
                {openIndex === i ? (
                  <ChevronUp size={24} style={{ color: '#D99A35' }} className="flex-shrink-0" />
                ) : (
                  <ChevronDown size={24} style={{ color: '#D99A35' }} className="flex-shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ