import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: '¿El dominio es mío o de la agencia?',
    a: 'El dominio siempre se registra a tu nombre. Esto significa que tú eres el propietario legal y puedes transferirlo, renovarlo o cambiarlo de proveedor cuando quieras, sin ninguna restricción por parte de la agencia. Nosotros solo te ayudamos con la configuración inicial y te damos acceso a todas las credenciales.'
  },
  {
    q: '¿Qué incluye el mantenimiento del plan Pro?',
    a: 'El plan Pro incluye hosting con SSL certificado, actualizaciones de seguridad aplicadas de forma proactiva para proteger tu sitio contra vulnerabilidades, backups semanales automatizados para que puedas recuperar tu información en caso de cualquier incidente, y un monitoreo de caídas con SLA (acuerdo de nivel de servicio) que garantiza una respuesta rápida ante cualquier interrupción. También incluye soporte técnico prioritario por correo y WhatsApp.'
  },
  {
    q: '¿Cuánto tiempo toma construir un sitio?',
    a: 'Para un landing básico, el plazo estimado es de 5 a 10 días hábiles, dependiendo de la complejidad del diseño y la cantidad de contenido. Para proyectos más grandes (sistemas a medida, tiendas online, integraciones con APIs, etc.), el tiempo se acuerda en la cotización, pero siempre te mantengo informado del avance y los hitos. Mi objetivo es entregar un producto de calidad en el menor tiempo posible sin sacrificar la excelencia.'
  },
  {
    q: '¿Por qué no usan WordPress?',
    a: 'Porque construimos código a medida, lo que nos permite crear sitios mucho más rápidos, seguros y sin la dependencia de plugins de terceros que pueden romperse, quedar obsoletos o ser vulnerables a ataques. Además, al no usar WordPress, evitamos las actualizaciones forzadas que a veces generan incompatibilidades inesperadas. Esto resulta en un sitio más estable, fácil de mantener y con un rendimiento superior a largo plazo.'
  },
  {
    q: '¿Usan inteligencia artificial para generar código?',
    a: 'La inteligencia artificial la utilizamos como herramienta de apoyo para agilizar ciertas tareas repetitivas, generar bocetos de código o sugerir soluciones, pero todo el código final es revisado, ajustado y optimizado manualmente por el desarrollador para garantizar la mejor calidad, rendimiento y seguridad. La IA no reemplaza el criterio humano ni el control de calidad, sino que nos ayuda a ser más eficientes.'
  },
  {
    q: '¿Puedo cambiar de proveedor después?',
    a: 'Por supuesto. Al finalizar el proyecto, te entregamos todo el código fuente completo, la base de datos, la documentación técnica y las credenciales de acceso. Esto te permite migrar tu sitio a cualquier otro proveedor de hosting o contratar a otro desarrollador sin ningún tipo de bloqueo. La propiedad intelectual del código es tuya y no hay cláusulas de permanencia. Queremos que te sientas libre y seguro con tu decisión.'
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
            <span className="block w-12 border-t-4 border-amber"></span>
          </div>
          <span className="badge-soft">FAQ</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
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
                  <ChevronUp size={24} className="text-amber flex-shrink-0" />
                ) : (
                  <ChevronDown size={24} className="text-amber flex-shrink-0" />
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