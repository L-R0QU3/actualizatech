import React from 'react'
import { Github, Linkedin, GraduationCap, Award, MapPin, MessageCircle } from 'lucide-react'
import { SITE, wa } from '../config'

const facts = [
  { icon: GraduationCap, label: 'Formación', value: 'Técnico en Programación y Análisis de Sistemas (AIEP) · Ingeniería en Informática en curso' },
  { icon: Award, label: 'Certificaciones', value: 'IBM Full Stack Software Developer · IBM Java Developer' },
  { icon: MapPin, label: 'Desde', value: `${SITE.region}, atendiendo online a todo Chile` },
]

const About = () => (
  <section id="sobre-mi" className="section-padding bg-[#F1F3F6] dark:bg-[#0B1220] transition-colors">
    <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-16 items-center">
      <div className="relative mx-auto">
        <div className="absolute -inset-3 rounded-3xl rotate-3" style={{ backgroundColor: 'rgba(217,154,53,0.25)' }} />
        <img src="/img/luis.webp" alt="Luis Roque, fundador de Actualizatech" width="320" height="304"
          className="relative w-[280px] sm:w-[320px] rounded-3xl object-cover shadow-xl" />
      </div>

      <div>
        <div className="flex mb-2"><span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }} /></div>
        <span className="badge-soft">Sobre mí</span>
        <h2 className="h2-section text-[#1A1A1A] dark:text-white mt-2">
          No hablas con un vendedor. <span style={{ color: '#D99A35' }}>Hablas con quien programa.</span>
        </h2>
        <p className="mt-5 text-gray-600 dark:text-gray-300 text-lg font-light leading-relaxed">
          Soy Luis Roque, desarrollador full stack. Durante años estuve a cargo del sitio web y de las plataformas digitales
          de un liceo, ayudando a docentes y apoderados a usar la tecnología sin complicarse. Creé Actualizatech para hacer
          lo mismo con pequeños negocios: sitios simples de usar, bien hechos y a un precio que se pueda pagar.
        </p>
        <p className="mt-4 text-gray-600 dark:text-gray-300 font-light leading-relaxed">
          Trabajo con comunicación clara, plazos por escrito y soporte después de entregar. Tu dominio y tu contenido
          siempre son tuyos.
        </p>

        <dl className="mt-7 space-y-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-3">
              <f.icon size={20} className="mt-0.5 flex-shrink-0" style={{ color: '#1F6F63' }} />
              <div>
                <dt className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">{f.label}</dt>
                <dd className="text-[#1A1A1A] dark:text-gray-100">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={wa('Hola Luis, quiero conversar sobre mi negocio.')} target="_blank" rel="noopener noreferrer" className="btn-amber">
            <MessageCircle size={18} /> Conversemos
          </a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="GitHub de Luis Roque">
            <Github size={18} /> GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="LinkedIn de Luis Roque">
            <Linkedin size={18} /> LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>
)

export default About
