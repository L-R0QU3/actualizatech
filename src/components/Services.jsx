import React from 'react'
import { Search, Users, Edit, MessageCircle } from 'lucide-react'

const services = [
  {
    icon: Search,
    title: 'Aparecer en Google',
    desc: 'Tu sitio optimizado para que clientes te encuentren fácilmente en los resultados de búsqueda.',
  },
  {
    icon: Users,
    title: 'Convertir visitas en clientes',
    desc: 'Diseño enfocado en la conversión, con llamados a la acción claros y una experiencia de usuario impecable.',
  },
  {
    icon: Edit,
    title: 'Administra sin depender de nadie',
    desc: 'Panel sencillo para actualizar textos, imágenes y noticias tú mismo, sin conocimientos técnicos.',
  },
  {
    icon: MessageCircle,
    title: 'Habla directo con quien construye',
    desc: 'Sin ejecutivos ni intermediarios. Trato directo con el desarrollador, de principio a fin.',
  },
]

const Services = () => {
  return (
    <section id="servicios" className="section-padding bg-gray-50 dark:bg-surface-dark/60 transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            No vendo páginas web. <br />
            <span className="text-amber">Vendo lo que tu página web hace por ti.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="card-qexal p-8 text-center">
              <div className="w-16 h-16 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <s.icon className="w-8 h-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-[#1A1A1A] dark:text-white mb-3">
                {s.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services