import React from 'react'
import { ArrowRight } from 'lucide-react'

const CTA = () => {
  return (
    <section className="py-20 bg-navy text-white">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-center md:text-left">
            ¿No sabes qué plan elegir?
          </h2>
          <p className="mt-2 text-white/80 text-center md:text-left font-light">
            Cuéntame sobre tu negocio y te recomiendo el mejor camino, sin compromiso.
          </p>
        </div>
        <a
          href="https://wa.me/56912345678?text=Hola%2C%20no%20estoy%20seguro%20qu%C3%A9%20plan%20me%20conviene%2C%20%C2%BFpodemos%20conversar%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap"
          style={{ backgroundColor: '#D99A35', color: '#12305C' }}
        >
          Conversemos antes de elegir
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  )
}

export default CTA