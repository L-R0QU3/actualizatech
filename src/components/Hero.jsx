import React from 'react'
import { Phone, ExternalLink } from 'lucide-react'
import MockupPanel from './MockupPanel'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white dark:bg-surface-dark transition-colors">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-teal-50 to-transparent dark:from-teal-900/10 opacity-60 pointer-events-none" />

      <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <span className="inline-block badge-soft mb-6">🚀 Tu web en piloto automático</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold leading-tight text-[#1A1A1A] dark:text-white">
            Sitios web que tu <br />
            <span className="text-amber">equipo puede mantener</span> solo
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light">
            Código a medida, sin plantillas ni intermediarios. Tú controlas tu contenido, tu dominio y tu negocio.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber"
            >
              <Phone size={20} />
              Comienza ahora
            </a>
            <button className="btn-outline">
              <ExternalLink size={18} />
              Ver ejemplo en vivo
            </button>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 rotate-2 hover:rotate-0 transition duration-500">
            <MockupPanel />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero