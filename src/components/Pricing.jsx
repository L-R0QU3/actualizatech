import React from 'react'
import { Check, Star, Wrench } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa, clp } from '../config'

// ============================================================
// PRECIOS
// "launch" = precio de lanzamiento real para los primeros clientes.
// "regular" = el precio que cobrarás después (debe ser real).
// ============================================================
const plans = [
  {
    id: 'landing',
    name: 'Landing',
    for: 'Para estar en internet ya, con una página clara que venda.',
    launch: 59990,
    regular: 99990,
    unit: 'pago único',
    features: [
      '1 página con tus servicios, fotos y ubicación',
      'Diseño adaptado a celular y computador',
      'Botón de WhatsApp, formulario y mapa de Google',
      'WhatsApp Business configurado (bienvenida, respuestas rápidas y catálogo)',
      'Dominio .cl, hosting y SSL incluidos el primer año',
      'SEO básico · 1 ronda de cambios · entrega en ~7 días hábiles',
    ],
    cta: 'Quiero mi landing',
    msg: 'Hola Luis, quiero la Landing con precio de lanzamiento.',
  },
  {
    id: 'pro',
    name: 'Sitio Pro',
    for: 'Para negocios que quieren actualizar su sitio sin depender de nadie.',
    launch: 149990,
    regular: 249990,
    unit: 'pago único',
    featured: true,
    features: [
      'Hasta 5 secciones (inicio, servicios, galería, nosotros, contacto)',
      'Panel para editar textos, fotos y noticias tú mismo',
      'Todo lo de la Landing, incluido el dominio el primer año',
      'Estadísticas de visitas sin cookies de seguimiento',
      'Capacitación por videollamada para usar el panel',
      '2 rondas de cambios · entrega en 2 a 3 semanas',
    ],
    cta: 'Quiero el Sitio Pro',
    msg: 'Hola Luis, quiero el Sitio Pro con precio de lanzamiento.',
  },
  {
    id: 'custom',
    name: 'Personalizado',
    for: 'Para proyectos que van más allá de un sitio web.',
    priceLabel: 'Cotización',
    features: [
      'Asistente de WhatsApp con IA',
      'Sistemas de reservas, inventario o ventas',
      'Tienda online con pagos',
      'Diagnóstico gratuito por videollamada',
      'Propuesta escrita en 24 a 48 horas',
      'Pago por hitos del proyecto',
    ],
    cta: 'Cotizar mi proyecto',
    msg: 'Hola Luis, quiero cotizar un proyecto personalizado.',
  },
]

// Después del primer año: sin mensualidades obligatorias
const afterYear = [
  { title: 'Renovación anual', price: 39990, unit: '/ año', desc: 'Desde el segundo año: dominio, hosting, SSL y respaldo. Un solo pago al año.' },
  { title: 'Cambios por pedido', price: 9990, unit: 'c/u', desc: 'Pides un cambio cuando lo necesites y pagas solo ese cambio.' },
  { title: 'Soporte mensual', price: null, unit: '', desc: 'Opcional para Sitio Pro: cambios y soporte continuo. Consúltame si lo necesitas.' },
]

const Price = ({ plan }) =>
  plan.priceLabel ? (
    <div className="mt-6">
      <p className="text-3xl font-heading font-bold text-[#1A1A1A] dark:text-white">{plan.priceLabel}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Según lo que necesites</p>
    </div>
  ) : (
    <div className="mt-6">
      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#D99A35' }}>Precio de lanzamiento</p>
      <p className="text-4xl font-heading font-bold text-[#1A1A1A] dark:text-white mt-1">
        {clp(plan.launch)} <span className="text-base font-normal text-gray-500 dark:text-gray-400">{plan.unit}</span>
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Precio regular: {clp(plan.regular)}</p>
    </div>
  )

const Pricing = () => (
  <section id="precios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
    <div className="container mx-auto max-w-6xl px-4 lg:px-6">
      <SectionTitle
        badge="Precios"
        title="Precios claros,"
        highlight="sin letra chica"
        subtitle={`Precio de lanzamiento para los primeros ${SITE.launchSpotsLeft} clientes o hasta el ${SITE.launchDeadline}, lo que ocurra primero.`}
      />

      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {plans.map((p) => (
          <div key={p.id}
            className={`relative flex flex-col rounded-2xl p-7 border transition ${p.featured
              ? 'border-2 shadow-2xl bg-white dark:bg-[#1f2f4d] md:-translate-y-3'
              : 'border-gray-200 dark:border-gray-700 shadow-card bg-white dark:bg-surface-dark'}`}
            style={p.featured ? { borderColor: '#D99A35' } : {}}>
            {p.featured && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full shadow"
                style={{ backgroundColor: '#D99A35', color: '#12305C' }}>
                <Star size={12} /> Más completo
              </span>
            )}
            <h3 className="text-2xl font-heading font-bold text-[#1A1A1A] dark:text-white">{p.name}</h3>
            <p className="text-gray-600 dark:text-gray-300 font-light mt-1 min-h-[48px]">{p.for}</p>
            <Price plan={p} />
            <ul className="mt-6 space-y-2.5 flex-1">
              {p.features.map((f) => (
                <li key={f} className="check-list-item text-[15px] text-gray-700 dark:text-gray-300">
                  <Check size={17} style={{ color: '#1F6F63' }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href={wa(p.msg)} target="_blank" rel="noopener noreferrer"
              className={`mt-7 ${p.featured ? 'btn-amber' : 'btn-outline'} w-full`}>
              {p.cta}
            </a>
          </div>
        ))}
      </div>

      {/* Después del primer año: sin mensualidades obligatorias */}
      <div className="mt-10 rounded-2xl border border-gray-200 dark:border-gray-700 bg-[#F7F8FA] dark:bg-[#0B1220] p-7">
        <div className="flex items-start gap-4 mb-5">
          <span className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(31,111,99,0.12)' }}>
            <Wrench size={22} style={{ color: '#1F6F63' }} />
          </span>
          <div>
            <h3 className="text-xl font-heading font-bold text-[#1A1A1A] dark:text-white">Sin mensualidades obligatorias</h3>
            <p className="text-gray-600 dark:text-gray-300 font-light">El primer año va todo incluido. Después, eliges solo lo que necesitas.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {afterYear.map((o) => (
            <div key={o.title} className="rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 p-5">
              <p className="font-semibold text-[#1A1A1A] dark:text-white">{o.title}</p>
              <p className="text-2xl font-heading font-bold mt-1" style={{ color: '#1F6F63' }}>
                {o.price ? clp(o.price) : 'A convenir'} <span className="text-sm font-normal text-gray-500">{o.unit}</span>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-light mt-2">{o.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 font-light max-w-3xl mx-auto">
        Valores en pesos chilenos. Emito boleta de honorarios. El dominio se inscribe en NIC Chile con tu nombre y tu RUT como
        titular: es tuyo desde el primer día. Forma de pago: 50% al comenzar y 50% al publicar.
      </p>
    </div>
  </section>
)

export default Pricing
