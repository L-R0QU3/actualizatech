import React, { useState } from 'react'
import { Github, Linkedin, Instagram, Mail, Phone } from 'lucide-react'
import PrivacyModal from './PrivacyModal'
import { SITE, wa } from '../config'
import { useLang } from '../i18n'

const SERVICE_HREFS = ['#servicios', '#servicios', '#servicios', '#precios']
const ABOUT_HREFS = ['#proyectos', '#proceso', '#sobre-mi', '#faq']

const Footer = () => {
  const { t } = useLang()
  const F = t.footer
  const cols = [
    { title: F.colServices, links: F.services.map((l, i) => [l, SERVICE_HREFS[i]]) },
    { title: F.colAbout, links: F.about.map((l, i) => [l, ABOUT_HREFS[i]]) },
  ]
  const [privacy, setPrivacy] = useState(false)
  const social = [
    [SITE.instagram, Instagram, 'Instagram'],
    [SITE.linkedin, Linkedin, 'LinkedIn'],
    [SITE.github, Github, 'GitHub'],
  ].filter(([href]) => href)

  return (
    <footer className="bg-navy text-white/80 pt-16 pb-8">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <p className="text-2xl font-heading font-extrabold tracking-[-0.03em] text-white">
              Actualiza<span style={{ color: '#F0A81E' }}>tech</span>
            </p>
            <p className="text-sm mt-2 text-white/60 max-w-xs font-light">
              {F.tagline}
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
            <p className="text-white font-semibold mb-4">{F.colContact}</p>
            <ul className="space-y-2 text-sm">
              <li><a href={wa(t.wa.default)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/60 hover:text-amber-400"><Phone size={14} /> {SITE.whatsappDisplay}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-white/60 hover:text-amber-400 break-all"><Mail size={14} /> {SITE.email}</a></li>
              <li className="text-white/60">{F.online}</li>
              <li><button onClick={() => setPrivacy(true)} className="text-white/60 hover:text-amber-400 underline-offset-2 hover:underline">{F.privacy}</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Actualizatech · Luis Roque</p>
          <p>{F.made}</p>
        </div>
      </div>
      <PrivacyModal isOpen={privacy} onClose={() => setPrivacy(false)} />
    </footer>
  )
}

export default Footer
