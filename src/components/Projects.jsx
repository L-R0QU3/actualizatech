import React from 'react'
import { Github, ArrowRight, Rocket } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa } from '../config'

// ============================================================
// PROYECTOS — solo trabajo real. Cuando tengas clientes,
// agrega sus casos arriba con: problema, solución y resultado.
// ============================================================
const projects = [
  {
    name: 'PyOps',
    tag: 'Monitoreo y automatización TI',
    image: '/img/pyops-dashboard.webp',
    problem: 'Un área de TI necesita saber al instante si un servicio se cae, sin revisar todo a mano.',
    solution: 'Plataforma que vigila servicios web cada pocos minutos, avisa cuando cambian de estado y lleva el inventario de equipos, con roles y registro de auditoría.',
    stack: 'Python · FastAPI · PostgreSQL · React · Docker',
    repo: 'https://github.com/L-R0QU3/pyops-platform',
  },
  {
    name: 'EduGestion',
    tag: 'Gestión escolar',
    image: '/img/edugestion-dashboard.webp',
    problem: 'Los colegios llevan matrícula, asistencia, notas y cobranza en planillas y sistemas separados.',
    solution: 'Plataforma web que reúne todo en un solo lugar, con portales para apoderados, permisos por rol e importación desde Excel.',
    stack: 'Java · Spring Boot · PostgreSQL · React · Docker',
    repo: 'https://github.com/L-R0QU3/edugestion',
  },
]

const Projects = () => (
  <section id="proyectos" className="section-padding bg-[#F1F3F6] dark:bg-[#0B1220] transition-colors">
    <div className="container mx-auto max-w-6xl px-4 lg:px-6">
      <SectionTitle
        badge="Proyectos"
        title="Software real,"
        highlight="no maquetas"
        subtitle="Estos son proyectos propios, completos y con su código público. Así trabajo: ordenado, probado y pensado para durar."
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((p) => (
          <article key={p.name} className="card-qexal overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-800 overflow-hidden border-b border-gray-200 dark:border-gray-700">
              <img src={p.image} alt={`Captura real de ${p.name}`} loading="lazy" width="1440" height="900"
                className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500" />
              <span className="absolute top-3 left-3 text-xs font-semibold bg-white/95 text-[#12305C] px-3 py-1 rounded-full shadow">
                {p.tag}
              </span>
            </div>
            <div className="p-7 flex flex-col flex-1">
              <h3 className="text-2xl font-heading font-bold text-[#1A1A1A] dark:text-white">{p.name}</h3>
              <dl className="mt-4 space-y-3 text-[15px]">
                <div>
                  <dt className="font-semibold text-[#1A1A1A] dark:text-white">El problema</dt>
                  <dd className="text-gray-600 dark:text-gray-300 font-light">{p.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1A1A1A] dark:text-white">La solución</dt>
                  <dd className="text-gray-600 dark:text-gray-300 font-light">{p.solution}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs font-mono text-gray-500 dark:text-gray-400">{p.stack}</p>
              <div className="mt-auto pt-6">
                <a href={p.repo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all" style={{ color: '#1F6F63' }}>
                  <Github size={16} /> Ver código en GitHub <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Invitación honesta a ser de los primeros casos */}
      <div className="mt-10 rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between"
        style={{ background: 'linear-gradient(120deg, #12305C 0%, #1F6F63 100%)' }}>
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-white/15">
            <Rocket size={22} style={{ color: '#D99A35' }} />
          </span>
          <div>
            <p className="text-white text-xl font-heading font-bold">Tu negocio puede ser uno de los primeros casos</p>
            <p className="text-white/85 font-light mt-1">
              Quedan {SITE.launchSpotsLeft} cupos con precio de lanzamiento hasta el {SITE.launchDeadline}.
              A cambio, te pido tu opinión sincera y permiso para mostrar el resultado.
            </p>
          </div>
        </div>
        <a href={wa('Hola Luis, quiero uno de los cupos con precio de lanzamiento.')} target="_blank" rel="noopener noreferrer"
          className="flex-shrink-0 inline-flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-full"
          style={{ backgroundColor: '#D99A35', color: '#12305C' }}>
          Quiero un cupo <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </section>
)

export default Projects
