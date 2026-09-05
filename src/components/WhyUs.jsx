import React from 'react'
import { Shield, Users, Code, DollarSign, Edit } from 'lucide-react'

const points = [
  {
    icon: Shield,
    title: 'El dominio siempre queda a tu nombre — nunca al mío.',
    support: 'Es tuyo desde el primer día. Puedes verificarlo tú mismo en el registro de NIC Chile apenas se inscribe.'
  },
  {
    icon: Users,
    title: 'Trabajo yo directamente en tu proyecto, sin subcontratar ni derivar a terceros.',
    support: 'La misma persona que cotiza, programa y responde tus dudas.'
  },
  {
    icon: Code,
    title: 'Código construido a medida, sin plantillas ni plugins de terceros que se rompan solos.',
    support: 'Menos piezas externas significa menos cosas que puedan fallar.'
  },
  {
    icon: DollarSign,
    title: 'Precios claros y públicos, sin proceso de cotización eterno.',
    support: 'Ves el precio antes de escribirme. Sin sorpresas después.'
  },
  {
    icon: Edit,
    title: 'Panel de administración pensado para que lo uses tú, no para que dependas de mí.',
    support: 'Diseñado para que lo entiendas en minutos, sin manual de instrucciones.'
  }
]

const WhyUs = () => {
  return (
    <section className="section-padding bg-[#F1F3F6] dark:bg-surface-dark/60 transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4 border-amber"></span>
          </div>
          <span className="badge-soft">Confianza</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
            ¿Por qué contratarnos?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {points.map((p, i) => (
            <div
              key={i}
              className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-card hover:shadow-hover transition duration-300 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <p.icon className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#1A1A1A] dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 font-light">
                    {p.support}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs