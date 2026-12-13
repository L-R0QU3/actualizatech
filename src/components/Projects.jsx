import React from 'react'
import { Github, ArrowRight, Rocket } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa } from '../config'
import { useLang, deadline } from '../i18n'

// ============================================================
// PROYECTOS — solo trabajo real. Cuando tengas clientes,
// agrega sus casos arriba con: problema, solución y resultado.
// ============================================================
const projects = [
  {
    name: 'PyOps',
    image: '/img/pyops-dashboard.webp',
    stack: 'Python · FastAPI · PostgreSQL · React · Docker',
    repo: 'https://github.com/L-R0QU3/pyops-platform',
  },
  {
    name: 'EduGestion',
    image: '/img/edugestion-dashboard.webp',
    stack: 'Java · Spring Boot · PostgreSQL · React · Docker',
    repo: 'https://github.com/L-R0QU3/edugestion',
  },
]

const Projects = () => {
  const { t, lang } = useLang()
  const P = t.projects
  return (
  <section id="proyectos" className="section-padding bg-[#EDF1F4] dark:bg-[#08141F] transition-colors">
    <div className="container mx-auto max-w-6xl px-5 lg:px-6">
      <SectionTitle title={P.title} subtitle={P.subtitle} />

      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <article key={p.name} className="card-qexal overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-800 overflow-hidden border-b border-gray-200 dark:border-gray-700">
              <img src={p.image} alt={`${P.alt} ${p.name}`} loading="lazy" width="1440" height="900"
                className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500" />
              <span className="absolute top-3 left-3 text-xs font-semibold bg-white/95 text-[#0C2740] px-3 py-1 rounded-full shadow">
                {P.items[i].tag}
              </span>
            </div>
            <div className="p-7 flex flex-col flex-1">
              <h3 className="text-2xl font-heading font-bold text-ink dark:text-white">{p.name}</h3>
              <dl className="mt-4 space-y-3 text-[15px]">
                <div>
                  <dt className="font-semibold text-ink dark:text-white">{P.problem}</dt>
                  <dd className="text-gray-600 dark:text-gray-300 font-light">{P.items[i].problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink dark:text-white">{P.solution}</dt>
                  <dd className="text-gray-600 dark:text-gray-300 font-light">{P.items[i].solution}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{P.builtWith} {p.stack.replaceAll(" · ", ", ")}</p>
              <div className="mt-auto pt-6">
                <a href={p.repo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all" style={{ color: '#0E7C74' }}>
                  <Github size={16} /> {P.code} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Invitación honesta a ser de los primeros casos */}
      <div className="mt-10 rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between"
        style={{ background: 'linear-gradient(120deg, #0C2740 0%, #0E7C74 100%)' }}>
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-white/15">
            <Rocket size={22} style={{ color: '#F0A81E' }} />
          </span>
          <div>
            <p className="text-white text-xl font-heading font-bold">{P.band.title}</p>
            <p className="text-white/85 mt-1">{P.band.text(SITE.launchSpotsLeft, deadline(lang))}</p>
          </div>
        </div>
        <a href={wa(P.band.msg)} target="_blank" rel="noopener noreferrer"
          className="flex-shrink-0 inline-flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-full"
          style={{ backgroundColor: '#F0A81E', color: '#0C2740' }}>
          {P.band.cta} <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </section>
  )
}

export default Projects
