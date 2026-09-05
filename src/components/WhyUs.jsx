import React from 'react'
import { CheckCircle } from 'lucide-react'

const points = [
  'Dominio siempre a nombre del cliente',
  'Trato directo con el fundador',
  'Código a medida, sin plantillas frágiles',
  'Precios públicos y claros',
  'Soporte ágil y sin intermediarios',
]

const WhyUs = () => {
  return (
    <section className="section-padding bg-gray-50 dark:bg-surface-dark/60 transition-colors">
      <div className="container mx-auto max-w-4xl px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            ¿Por qué contratarnos?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {points.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white dark:bg-surface-dark p-5 rounded-2xl shadow-card hover:shadow-hover transition duration-300 border border-gray-200 dark:border-gray-700"
            >
              <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
              <span className="text-[#1A1A1A] dark:text-white font-medium font-light">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs