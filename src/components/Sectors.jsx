import React from 'react'
import { Tent, Stethoscope, Store, Scissors, GraduationCap, ArrowRight } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { wa } from '../config'
import { useLang } from '../i18n'

const ICONS = [Tent, Stethoscope, Store, Scissors, GraduationCap]

// Soluciones por sector: qué problema típico tiene cada rubro y qué se le ofrece
const Sectors = () => {
  const { t } = useLang()
  const S = t.sectors
  return (
    <section id="sectores" className="section-padding bg-niebla dark:bg-[#08141F] transition-colors">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6">
        <SectionTitle title={S.title} subtitle={S.subtitle} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {S.items.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <article key={s.name} className="flex flex-col rounded-2xl border border-gray-200 dark:border-[#1E3A55] bg-white dark:bg-surface-dark p-7">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center bg-teal-50 dark:bg-teal/20">
                    <Icon size={21} className="text-teal dark:text-teal-400" />
                  </span>
                  <h3 className="text-lg font-heading font-bold text-ink dark:text-white">{s.name}</h3>
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{s.examples}</p>
                <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed">{s.problem}</p>
                <ul className="mt-4 space-y-1.5 text-[15px] text-gray-700 dark:text-gray-300 flex-1">
                  {s.offer.map((o) => <li key={o} className="pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-amber">{o}</li>)}
                </ul>
                <p className="mt-5 text-sm font-semibold text-ink dark:text-white">{S.plan}: <span className="text-teal dark:text-teal-400">{s.plan}</span></p>
                <a href={wa(s.msg)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-700 dark:text-teal-400 hover:underline">
                  {S.cta} <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
          <article className="flex flex-col justify-center rounded-2xl border-2 border-dashed border-gray-300 dark:border-[#1E3A55] p-7">
            <h3 className="text-lg font-heading font-bold text-ink dark:text-white">{S.other.title}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{S.other.desc}</p>
            <a href={wa(S.other.msg)} target="_blank" rel="noopener noreferrer" className="mt-4 btn-outline self-start">{S.other.cta}</a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Sectors
