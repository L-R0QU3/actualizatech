import React from 'react'
import { Shield, User, Lock } from 'lucide-react'

const items = [
  {
    icon: Shield,
    title: 'Propiedad total',
    desc: 'Tú eres el dueño del dominio, no nosotros.',
  },
  {
    icon: User,
    title: 'Sin ataduras',
    desc: 'Puedes llevarte tu sitio cuando quieras.',
  },
  {
    icon: Lock,
    title: 'Seguridad y control',
    desc: 'Tú administras tus credenciales y acceso.',
  },
]

const Trust = () => {
  return (
    <section className="section-padding-sm bg-navy text-white">
      <div className="container mx-auto max-w-4xl px-4 lg:px-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-center">
          El dominio siempre se registra <span className="text-amber">a tu nombre</span>
        </h2>

        <div className="grid sm:grid-cols-3 gap-8 mt-12">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-navy/30 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center hover:border-amber/50 transition duration-300 hover:-translate-y-1"
            >
              <item.icon className="w-12 h-12 text-amber mx-auto mb-4" />
              <h3 className="text-xl font-heading font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trust