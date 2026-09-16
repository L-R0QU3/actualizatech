import React from 'react'
import { Github, Twitter, Linkedin } from 'lucide-react'

const Footer = () => {
  const openPrivacy = () => {
    window.dispatchEvent(new CustomEvent('open-privacy'))
  }

  return (
    <footer className="bg-navy text-white/80 pt-16 pb-8">
      <div className="container mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Columna 1: Marca */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-heading font-bold text-white">
              Actualiza<span style={{ color: '#D99A35' }}>tech</span>
            </h3>
            <p className="text-sm mt-2 text-white/60 max-w-xs font-light">
              Soluciones digitales para hacer crecer tu negocio. Sin plantillas, sin intermediarios.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" aria-label="GitHub" className="text-white/60 hover:text-amber-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="text-white/60 hover:text-amber-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white/60 hover:text-amber-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Columna 2: Empresa */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Empresa
            </h4>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#about" className="text-white/60 hover:text-amber-400 transition-colors">
                  Sobre mí
                </a>
              </li>
              <li>
                <a href="#how" className="text-white/60 hover:text-amber-400 transition-colors">
                  Cómo trabajamos
                </a>
              </li>
              <li>
                <a href="#trust" className="text-white/60 hover:text-amber-400 transition-colors">
                  Confianza
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Servicios */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Servicios
            </h4>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#servicios" className="text-white/60 hover:text-amber-400 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#precios" className="text-white/60 hover:text-amber-400 transition-colors">
                  Planes
                </a>
              </li>
              <li>
                <a href="#comparativa" className="text-white/60 hover:text-amber-400 transition-colors">
                  Comparativa
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Soporte */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Soporte
            </h4>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#faq" className="text-white/60 hover:text-amber-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/60 hover:text-amber-400 transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <button
                  onClick={openPrivacy}
                  className="text-white/60 hover:text-amber-400 transition-colors text-left"
                >
                  Política de privacidad
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40 font-light">
            © {new Date().getFullYear()} Actualizatech. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/40 font-light">
            Atención remota · Alcance nacional, Chile
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer