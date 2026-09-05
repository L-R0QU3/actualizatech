import React from 'react'

const About = () => {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="badge-soft mb-4 inline-block">👨‍💻 Fundador</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            Sobre mí
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed text-lg font-light">
            Soy <strong className="text-[#1A1A1A] dark:text-white font-semibold">Luis Rojas</strong>, desarrollador Full Stack certificado por AIEP e IBM. Cada proyecto lo construyo yo mismo, sin subcontratación. Trato directo, sin ejecutivos de cuentas.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Certificaciones</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">AIEP · IBM</p>
            </div>
            <div>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Modalidad</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">100% remoto · Chile</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stack técnico</p>
              <p className="font-semibold text-[#1A1A1A] dark:text-white">React · Node.js · PostgreSQL · Prisma</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-48 h-48 lg:w-56 lg:h-56 bg-amber/20 rounded-full flex items-center justify-center text-6xl lg:text-7xl font-extrabold text-amber border-4 border-amber/30 shadow-xl">
            LR
          </div>
        </div>
      </div>
    </section>
  )
}

export default About