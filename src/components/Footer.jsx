import React, { useState } from 'react'
import { Github, Linkedin, Instagram, Mail, Phone } from 'lucide-react'
import PrivacyModal from './PrivacyModal'
import { SITE, wa } from '../config'

const cols = [
  {
    title: 'Servicios',
    links: [
      ['Sitios web', '#servicios'],
      ['Asistente de WhatsApp', '#servicios'],
      ['Sistemas a medida', '#servicios'],
      ['Precios', '#precios'],
    ],
  },
  {
    title: 'Actualizatech',
    links: [
      ['Proyectos', '#proyectos'],
      ['Cómo trabajo', '#proceso'],
      ['Sobre mí', '#sobre-mi'],
      ['Preguntas frecuentes', '#faq'],
    ],
  },
]

const Footer = () => {
  const [privacy, setPrivacy] = useState(false)
  const social = [
    [SITE.instagram, Instagram, 'Instagram'],
    [SITE.linkedin, Linkedin, 'LinkedIn'],
    [SITE.github, Github, 'GitHub'],
  ].filter(([href]) => href)

  return (
    <footer className="bg-navy text-white/80 pt-16 pb-8">
      <div className="container mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <p className="text-2xl font-heading font-bold text-white">
              Actualiza<span style={{ color: '#D99A35' }}>tech</span>
            </p>
            <p className="text-sm mt-2 text-white/60 max-w-xs font-light">
              Soluciones digitales para hacer crecer tu negocio.
            </p>
            <div className="flex gap-4 mt-5">
              {social.map(([href, Icon, label]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="text-white/60 hover:text-amber-400 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-white font-semibold mb-4">{c.title}</p>
              <ul className="space-y-2 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="text-white/60 hover:text-amber-400 transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-white font-semibold mb-4">Contacto</p>
            <ul className="space-y-2 text-sm">
              <li><a href={wa()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/60 hover:text-amber-400"><Phone size={14} /> {SITE.whatsappDisplay}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-white/60 hover:text-amber-400 break-all"><Mail size={14} /> {SITE.email}</a></li>
              <li className="text-white/60">Online, para todo Chile</li>
              <li><button onClick={() => setPrivacy(true)} className="text-white/60 hover:text-amber-400 underline-offset-2 hover:underline">Política de privacidad</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Actualizatech · Luis Roque</p>
          <p>Hecho a mano con React y Tailwind CSS</p>
        </div>
      </div>
      <PrivacyModal isOpen={privacy} onClose={() => setPrivacy(false)} />
    </footer>
  )
}

export default Footer
