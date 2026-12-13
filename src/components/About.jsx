import React from 'react'
import { Github, Linkedin, GraduationCap, Award, MapPin, MessageCircle } from 'lucide-react'
import { SITE, wa } from '../config'
import { useLang } from '../i18n'

const ICONS = [GraduationCap, Award, MapPin]

const About = () => {
  const { t } = useLang()
  const A = t.about
  return (
    <section id="sobre-mi" className="section-padding bg-niebla dark:bg-[#08141F] transition-colors">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6 grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-16 items-center">
        <div className="relative mx-auto">
          <div className="absolute -inset-3 rounded-3xl rotate-3 bg-amber/30" />
          <img src="/img/luis.webp" alt={A.alt} width="320" height="304"
            className="relative w-[280px] sm:w-[320px] rounded-3xl object-cover shadow-xl" />
        </div>

        <div>
          <h2 className="h2-section text-ink dark:text-white">{A.title}</h2>
          <p className="mt-5 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{A.p1}</p>
          <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">{A.p2}</p>

          <dl className="mt-7 space-y-4">
            {A.facts.map(([label, value], i) => {
              const Icon = ICONS[i]
              return (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={20} className="mt-0.5 flex-shrink-0 text-teal dark:text-teal-400" />
                  <div>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
                    <dd className="text-ink dark:text-gray-100">{value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={wa(A.msg)} target="_blank" rel="noopener noreferrer" className="btn-amber">
              <MessageCircle size={18} /> {A.cta}
            </a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="GitHub">
              <Github size={18} /> GitHub
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label="LinkedIn">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
