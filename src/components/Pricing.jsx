import React, { useState } from 'react'
import { Check } from 'lucide-react'

const plans = {
  basic: {
    name: 'Básico',
    price: 190000,
    description: 'Pago único',
    features: ['Landing page', 'Panel de administración', 'Dominio a tu nombre', 'Sin hosting/mantenimiento'],
  },
  pro: {
    name: 'Pro',
    price: 25000,
    description: 'Mensual o anual',
    features: ['Landing + panel', 'Hosting + SSL', 'Actualizaciones de seguridad', 'Backups semanales', 'Monitoreo con SLA'],
  },
  enterprise: {
    name: 'Empresarial',
    price: 800000,
    description: 'Desde',
    features: ['Sistemas a medida', 'Inventario / Ventas / Tienda', 'Pago por hitos', 'Soporte prioritario'],
  },
}

const Pricing = () => {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="precios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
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
            <button className="mt-6 w-full btn-amber text-navy">Empezar</button>
          </div>

          {/* Empresarial */}
          <div className="card-qexal p-8 flex flex-col text-center">
            <h3 className="text-2xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
              {plans.enterprise.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-light">{plans.enterprise.description}</p>
            <p className="text-4xl font-extrabold mt-4 text-[#1A1A1A] dark:text-white">
              ${plans.enterprise.price.toLocaleString()}
              <span className="text-base font-normal text-gray-500 dark:text-gray-400"> +</span>
            </p>
            <ul className="mt-6 space-y-3 text-left flex-1">
              {plans.enterprise.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#1A1A1A] dark:text-white font-light">
                  <Check size={18} className="text-amber flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full btn-outline text-center">Cotizar</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing