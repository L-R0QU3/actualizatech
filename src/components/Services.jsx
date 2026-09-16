import React from 'react'
import { Search, Users, Edit, MessageCircle } from 'lucide-react'

const services = [
  { icon: Search, title: 'Aparecer en Google', desc: 'Tu sitio optimizado para que clientes te encuentren fácilmente en los resultados de búsqueda.' },
  { icon: Users, title: 'Convertir visitas en clientes', desc: 'Diseño enfocado en la conversión, con llamados a la acción claros y una experiencia de usuario impecable.' },
  { icon: Edit, title: 'Administra sin depender de nadie', desc: 'Panel sencillo para actualizar textos, imágenes y noticias tú mismo, sin conocimientos técnicos.' },
  { icon: MessageCircle, title: 'Habla directo con quien construye', desc: 'Sin ejecutivos ni intermediarios. Trato directo con el desarrollador, de principio a fin.' },
]

const Services = () => {
  return (
    <section id="servicios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-2"><span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }}></span></div>
          <span className="badge-soft">Servicios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white mt-2">
            No vendemos plantillas. <br />
            <span style={{ color: '#D99A35' }}>Ofrecemos soluciones digitales reales para tu negocio.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="card-qexal p-8 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'rgba(31, 111, 99, 0.1)' }}>
                <s.icon className="w-8 h-8" style={{ color: '#1F6F63' }} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-[#1A1A1A] dark:text-white mb-3">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services