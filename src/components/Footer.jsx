import React from 'react'
import { Github, Twitter, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-navy text-white/80 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
        <div>
          <h3 className="text-2xl font-heading font-semibold text-white">
            Actualiza<span className="text-amber">tech</span>
          </h3>
          <p className="text-sm mt-2 text-gray-300 max-w-xs font-light">
            Sitios web que tu equipo puede mantener solo.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="GitHub" className="text-gray-300 hover:text-amber transition">
              <Github size={22} />
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-amber transition">
              <Twitter size={22} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-300 hover:text-amber transition">
              <Linkedin size={22} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Empresa</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#about" className="text-gray-300 hover:text-amber transition">Sobre mí</a></li>
            <li><a href="#how" className="text-gray-300 hover:text-amber transition">Cómo trabajamos</a></li>
            <li><a href="#trust" className="text-gray-300 hover:text-amber transition">Confianza</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Servicios</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#servicios" className="text-gray-300 hover:text-amber transition">Servicios</a></li>
            <li><a href="#precios" className="text-gray-300 hover:text-amber transition">Planes</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Soporte</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#faq" className="text-gray-300 hover:text-amber transition">FAQ</a></li>
            <li><a href="#contacto" className="text-gray-300 hover:text-amber transition">Contacto</a></li>
            <li><a href="#" className="text-gray-300 hover:text-amber transition">Política de privacidad</a></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/50 font-light">
        © {new Date().getFullYear()} Actualizatech. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default Footer