import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import SectionTitle from './SectionTitle'

const faqs = [
  {
    q: '¿Cuánto demora mi sitio?',
    a: 'Una landing queda publicada en unos 7 días hábiles desde que recibo tus textos, fotos y logo. Un Sitio Pro con panel toma de 2 a 3 semanas. Si te falta material, te ayudo a prepararlo.'
  },
  {
    q: '¿El dominio es mío?',
    a: 'Sí, siempre. El dominio (por ejemplo tunegocio.cl) se inscribe en NIC Chile con tu nombre y tu RUT como titular, y va incluido el primer año. Puedes comprarlo tú mismo con mi guía o lo compro yo por ti, siempre a tu nombre.'
  },
  {
    q: '¿Qué significa precio de lanzamiento?',
    a: 'Estoy partiendo con Actualizatech y quiero mis primeros casos reales. Por eso los primeros clientes pagan menos, a cambio de una opinión sincera y permiso para mostrar el resultado. Después rige el precio regular que ves en cada plan.'
  },
  {
    q: '¿Puedo editar mi sitio después?',
    a: 'Con el Sitio Pro, sí: tienes un panel simple para cambiar textos, fotos y noticias, y te enseño a usarlo por videollamada. Con la Landing, me pides el cambio y lo hago: cada cambio por pedido cuesta $9.990.'
  },
  {
    q: '¿Hay pagos mensuales obligatorios?',
    a: 'No. El primer año incluye dominio, hosting y certificado SSL. Desde el segundo año hay una renovación anual de $39.990 que cubre todo eso más el respaldo de tu sitio. Los cambios se pagan solo cuando los pides.'
  },
  {
    q: '¿Todo es online? ¿Atiendes fuera de la Región de Valparaíso?',
    a: 'Sí. Las reuniones son por Google Meet o videollamada de WhatsApp, así que trabajo con negocios de todo Chile.'
  },
  {
    q: '¿Cómo se paga?',
    a: '50% al comenzar y 50% al publicar, por transferencia. Emito boleta de honorarios. Antes de partir firmamos un contrato simple con el alcance, los plazos y el precio.'
  },
  {
    q: '¿Usas inteligencia artificial?',
    a: 'Sí, como herramienta de apoyo para avanzar más rápido. Pero el diseño lo pienso para tu marca y reviso y pruebo todo el código antes de entregarlo.'
  },
  {
    q: '¿Qué pasa si quiero cambiarme de proveedor?',
    a: 'Te entrego el código, los accesos y una guía para que otra persona pueda continuar. Tu sitio no queda amarrado a mí.'
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <section id="faq" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-4xl px-4 lg:px-6">
        <SectionTitle badge="FAQ" title="Preguntas" highlight="frecuentes" />

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-surface-dark rounded-2xl shadow-card border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-hover transition duration-300"
            >
              <button
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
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