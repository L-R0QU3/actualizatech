import React from 'react'
import { ArrowRight } from 'lucide-react'

const CTA = () => {
  return (
    <section className="py-20 bg-navy text-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-center md:text-left">
          ¿Quieres ver cómo se vería tu sitio antes de decidir?
        </h2>
        <button className="btn-amber text-navy shadow-amber hover:shadow-lg inline-flex items-center gap-2">
          Pide tu demo gratis
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  )
}

export default CTA