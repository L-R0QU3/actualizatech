import React from 'react'

const About = () => {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex justify-start mb-2">
            <span className="block w-12 border-t-4 border-amber"></span>
          </div>
          <span className="badge-soft mb-4 inline-block">👨‍💻 Fundador</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            No hablas con un vendedor. Hablas con quien programa tu proyecto.
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed text-lg font-light">
            Soy el fundador de Actualizatech, desarrollador Full Stack certificado por AIEP e IBM. Empecé esta agencia porque vi que muchos negocios pequeños en Chile pagan por sitios web que después no pueden actualizar ni entender, y quedan dependiendo para siempre de la misma agencia. Construyo cada proyecto pensando en que tú puedas manejarlo solo desde el primer día — y cuando necesites ayuda, hablas directo conmigo, no con un ejecutivo de cuentas que traduce tu problema a otro equipo.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Certificaciones</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">AIEP · IBM Full Stack · IBM Java Developer · Google Cloud</p>
            </div>
            <div>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Modalidad</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">100% remoto · Chile</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stack técnico</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">
                React · Node.js · PostgreSQL · Prisma · Java · Spring · Google Cloud
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-48 h-48 lg:w-56 lg:h-56">
            <img
              src="/founder-photo.jpg"
              alt="Luis Rojas - Fundador de Actualizatech"
              className="w-full h-full rounded-full object-cover border-4 border-amber/30 shadow-xl"
              onError={(e) => {
                e.target.onerror = null
                e.target.style.display = 'none'
                const parent = e.target.parentElement
                const fallback = parent.querySelector('.fallback-initials')
                if (fallback) fallback.classList.remove('opacity-0')
              }}
            />
            <div className="fallback-initials absolute inset-0 rounded-full bg-amber/20 flex items-center justify-center text-6xl lg:text-7xl font-extrabold text-amber border-4 border-amber/30 shadow-xl pointer-events-none opacity-100 transition-opacity duration-300">
              LR
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About