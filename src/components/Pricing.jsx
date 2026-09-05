import React, { useState } from 'react'
import { Check } from 'lucide-react'

const plans = {
  basic: {
    name: 'Básico',
    price: 130000,
    description: 'Pago único',
    features: [
      'Landing page profesional',
      'Panel de administración a medida',
      'Dominio registrado a tu nombre',
      'Hosting incluido (primer año)',
      'Certificado de seguridad SSL incluido',
      'Sin mantenimiento continuo ni monitoreo (ver Plan Pro)'
    ],
    idealFor: 'Ideal para: quienes quieren presencia digital profesional sin pago mensual.'
  },
  pro: {
    name: 'Pro',
    price: 25000,
    description: 'Mensual o anual',
    features: [
      'Todo lo del Plan Básico, sin límite de tiempo',
      'Hosting y SSL renovados automáticamente (nunca vencen)',
      'Actualizaciones de seguridad aplicadas de forma automática',
      'Backups semanales de tu sitio y contenido',
      'Monitoreo de caídas con SLA (te aviso si el sitio falla)',
      'Soporte prioritario: respuesta en 24-48 horas'
    ],
    // ✅ Nuevo párrafo antes del botón
    idealFor: 'Ideal para: negocios que prefieren no preocuparse nunca de temas técnicos.'
  },
  enterprise: {
    name: 'Empresarial',
    subtitle: 'Para proyectos que van más allá de un sitio web',
    price: 800000,
    priceNote: 'Precio referencial. Cotización final según el alcance de tu proyecto.',
    description: 'Desde',
    features: [
      'Sistemas de gestión a medida (inventario, ventas, POS)',
      'Tiendas online con pasarela de pago integrada',
      'Levantamiento formal de requerimientos antes de cotizar',
      'Documento de alcance firmado por ambas partes (sin sorpresas de scope)',
      'Pago estructurado por hitos del proyecto',
      'Soporte prioritario dedicado durante todo el desarrollo',
      'Acompañamiento post-lanzamiento incluido en la propuesta'
    ],
    // ✅ Párrafo antes del botón
    // ✅ Nota debajo del botón
    footerNote: 'Respuesta a tu solicitud dentro de 24 horas hábiles.',
    idealFor: 'Ideal para: negocios con procesos complejos o en crecimiento activo.'
  }
}

const Pricing = () => {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="precios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4 border-amber"></span>
          </div>
          <span className="badge-soft">Precios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
            Planes y precios
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2 text-lg font-light">
            Precios claros, sin sorpresas
          </p>
        </div>

        <div className="flex justify-center items-center gap-4 mb-12">
          <span className={`text-sm font-semibold ${!annual ? 'text-[#1A1A1A] dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
            Mensual
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full p-1 transition-colors relative"
            aria-label="Cambiar facturación"
          >
            <span
              className={`block w-4 h-4 bg-white rounded-full transition-transform ${
                annual ? 'translate-x-6' : 'translate-x-0'
              }`}
            ></span>
          </button>
          <span className={`text-sm font-semibold ${annual ? 'text-amber' : 'text-gray-500 dark:text-gray-400'}`}>
            Anual <span className="text-xs text-amber font-normal">(2 meses gratis)</span>
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Básico */}
          <div className="card-qexal p-8 flex flex-col text-center">
            <h3 className="text-2xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
              {plans.basic.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-light">{plans.basic.description}</p>
            <p className="text-4xl font-extrabold mt-4 text-[#1A1A1A] dark:text-white">
              ${plans.basic.price.toLocaleString()}
            </p>
            <ul className="mt-6 space-y-3 text-left flex-1">
              {plans.basic.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#1A1A1A] dark:text-white font-light">
                  <Check size={18} className="text-amber flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 font-light italic">
              {plans.basic.idealFor}
            </p>
            <button className="mt-6 w-full btn-outline text-center">Contratar</button>
          </div>

          {/* Pro */}
          <div className="card-qexal p-8 flex flex-col text-center border-2 border-amber scale-105 relative">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber text-navy px-5 py-1 rounded-full text-sm font-bold shadow-amber">
              ⭐ Recomendado
            </span>
            <h3 className="text-2xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
              {plans.pro.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-light">{plans.pro.description}</p>
            <p className="text-4xl font-extrabold mt-4 text-[#1A1A1A] dark:text-white">
              {annual ? '$250.000' : '$25.000'}
              <span className="text-base font-normal text-gray-500 dark:text-gray-400">
                {annual ? ' / año' : ' / mes'}
              </span>
            </p>
            <ul className="mt-6 space-y-3 text-left flex-1">
              {plans.pro.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#1A1A1A] dark:text-white font-light">
                  <Check size={18} className="text-amber flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {/* ✅ Párrafo descriptivo para Plan Pro */}
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed">
              {plans.pro.descriptionParagraph}
            </p>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 font-light italic">
              {plans.pro.idealFor}
            </p>
            <button className="mt-6 w-full btn-amber text-navy">Empezar</button>
          </div>

          {/* Empresarial (renovado) */}
          <div className="card-qexal p-8 flex flex-col text-center">
            <h3 className="text-2xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
              {plans.enterprise.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-light">
              {plans.enterprise.subtitle}
            </p>
            <p className="text-4xl font-extrabold mt-4 text-[#1A1A1A] dark:text-white">
              ${plans.enterprise.price.toLocaleString()}
              <span className="text-base font-normal text-gray-500 dark:text-gray-400"> +</span>
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-light mt-0.5">
              {plans.enterprise.priceNote}
            </p>
            <ul className="mt-6 space-y-3 text-left flex-1">
              {plans.enterprise.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#1A1A1A] dark:text-white font-light">
                  <Check size={18} className="text-amber flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {/* ✅ Párrafo descriptivo para Empresarial */}
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed">
              {plans.enterprise.descriptionParagraph}
            </p>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 font-light italic">
              {plans.enterprise.idealFor}
            </p>
            <button className="mt-6 w-full btn-outline text-center">Cotizar</button>
            {/* ✅ Nota debajo del botón */}
            <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 font-light">
              {plans.enterprise.footerNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing