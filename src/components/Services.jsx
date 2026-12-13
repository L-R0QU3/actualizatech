import React from 'react'
import { SearchX, Clock3, Smartphone, Check, ArrowRight } from 'lucide-react'
import MockupPanel from './MockupPanel'
import MockupDashboard from './MockupDashboard'
import MockupChat from './MockupChat'
import SectionTitle from './SectionTitle'
import { wa } from '../config'

// ============================================================
// ¿TE SUENA FAMILIAR? — dolores concretos del cliente
// ============================================================
const pains = [
  {
    icon: SearchX,
    title: 'Tus clientes no te encuentran en Google',
    desc: 'Si solo tienes Instagram, quien te busca en Google encuentra a tu competencia.',
  },
  {
    icon: Clock3,
    title: 'Pierdes ventas por no contestar a tiempo',
    desc: 'Las mismas preguntas todos los días: horarios, precios, ubicación. Y mientras, el cliente se va.',
  },
  {
    icon: Smartphone,
    title: 'Tu web se ve mal en el celular',
    desc: 'La mayoría de tus visitas llegan desde el teléfono. Si la página no carga bien, no vuelven.',
  },
]

// ============================================================
// SERVICIOS — 3 líneas, en lenguaje del cliente
// ============================================================
const services = [
  {
    badge: 'Servicio principal',
    title: 'Sitio web profesional',
    highlight: 'que tú mismo actualizas',
    desc: 'Una página rápida, pensada para el celular, que explica lo que vendes y lleva a tus clientes directo a WhatsApp. Si lo necesitas, incluye un panel simple para cambiar textos, fotos y noticias sin llamar a nadie.',
    items: [
      'Diseño a la medida de tu marca',
      'Botón de WhatsApp, formulario y mapa',
      'WhatsApp Business configurado, sin costo extra',
      'Aparece en Google con tu nombre y tu zona',
      'Panel para editar tu contenido (plan Sitio Pro)',
    ],
    mockup: MockupPanel,
    note: 'Ilustración del panel de administración',
    cta: { label: 'Quiero mi sitio', msg: 'Hola Luis, quiero cotizar un sitio web para mi negocio.' },
  },
  {
    badge: 'Automatización',
    title: 'Asistente de WhatsApp',
    highlight: 'con inteligencia artificial',
    desc: 'Responde las preguntas frecuentes de tus clientes a cualquier hora, toma sus datos y te avisa cuando hay alguien listo para comprar. Los precios, descuentos y compromisos siempre los decides tú.',
    items: [
      'Respuestas a preguntas frecuentes, día y noche',
      'Toma de datos y agenda de citas',
      'Deriva a una persona cuando hace falta',
      'Avisa que es un asistente automático',
    ],
    mockup: MockupChat,
    note: 'Ilustración de una conversación con el asistente',
    cta: { label: 'Me interesa el asistente', msg: 'Hola Luis, me interesa el asistente de WhatsApp para mi negocio.' },
  },
  {
    badge: 'Bajo cotización',
    title: 'Sistemas',
    highlight: 'a medida',
    desc: 'Cuando tu negocio necesita más que un sitio: reservas, inventario, ventas o un panel con tus números del día. Lo diseño a partir de cómo trabajas hoy.',
    items: [
      'Reservas, inventario o registro de ventas',
      'Reportes y paneles con tus indicadores',
      'Acceso por usuario y rol',
      'Se cotiza después de una reunión de diagnóstico',
    ],
    mockup: MockupDashboard,
    note: 'Ilustración de un panel de ventas',
    cta: { label: 'Conversemos tu idea', msg: 'Hola Luis, tengo una idea de sistema para mi negocio y quiero conversarla.' },
  },
]

const Services = () => (
  <>
    {/* ===================== PROBLEMAS ===================== */}
    <section className="section-padding-sm bg-[#F1F3F6] dark:bg-[#0B1220] transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <SectionTitle badge="¿Te suena familiar?" title="Vendes bien, pero internet" highlight="no está trabajando para ti" />
        <div className="grid md:grid-cols-3 gap-6">
          {pains.map((p) => (
            <div key={p.title} className="card-qexal p-7">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(217,154,53,0.14)' }}>
                <p.icon size={22} style={{ color: '#D99A35' }} />
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] dark:text-white mb-2">{p.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ===================== SERVICIOS ===================== */}
    <section id="servicios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <SectionTitle
          badge="Servicios"
          title="Lo que puedo construir"
          highlight="para tu negocio"
          subtitle="Sin plantillas compradas y sin intermediarios: tú hablas conmigo, y yo diseño, programo y publico."
        />

        <div className="space-y-24">
          {services.map((s, i) => {
            const Mock = s.mockup
            const flip = i % 2 === 1
            return (
              <div key={s.title} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className={flip ? 'lg:order-2' : ''}>
                  <span className="badge-soft mb-4 inline-block">{s.badge}</span>
                  <h3 className="text-3xl lg:text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white">
                    {s.title} <span style={{ color: '#D99A35' }}>{s.highlight}</span>
                  </h3>
                  <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">{s.desc}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="check-list-item text-gray-700 dark:text-gray-300">
                        <Check size={18} style={{ color: '#1F6F63' }} />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={wa(s.cta.msg)} target="_blank" rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all" style={{ color: '#1F6F63' }}>
                    {s.cta.label} <ArrowRight size={18} />
                  </a>
                </div>
                <figure className={`flex flex-col items-center ${flip ? 'lg:order-1' : ''}`}>
                  <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 max-w-full overflow-hidden">
                    <Mock />
                  </div>
                  <figcaption className="mt-3 text-xs text-gray-400 dark:text-gray-500">{s.note}</figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  </>
)

export default Services
