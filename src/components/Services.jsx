import React from 'react'
import { SearchX, Clock3, Smartphone, Check, ArrowRight } from 'lucide-react'
import MockupPanel from './MockupPanel'
import MockupDashboard from './MockupDashboard'
import MockupChat from './MockupChat'
import SectionTitle from './SectionTitle'
import { wa } from '../config'
import { useLang } from '../i18n'

const PAIN_ICONS = [SearchX, Clock3, Smartphone]
const MOCKS = [MockupPanel, MockupChat, MockupDashboard]

const Services = () => {
  const { t } = useLang()
  return (
    <>
      {/* ===================== PROBLEMAS ===================== */}
      <section className="section-padding-sm bg-niebla dark:bg-[#08141F] transition-colors">
        <div className="container mx-auto max-w-6xl px-5 lg:px-6">
          <SectionTitle title={t.pains.title} />
          <div className="grid md:grid-cols-3 gap-6">
            {t.pains.items.map((p, i) => {
              const Icon = PAIN_ICONS[i]
              return (
                <div key={p.title} className="card-qexal p-7">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-amber-50 dark:bg-amber/15">
                    <Icon size={21} className="text-amber-700 dark:text-amber-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink dark:text-white mb-2">{p.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===================== SERVICIOS ===================== */}
      <section id="servicios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
        <div className="container mx-auto max-w-6xl px-5 lg:px-6">
          <SectionTitle title={t.services.title} subtitle={t.services.subtitle} />

          <div className="space-y-24">
            {t.services.items.map((s, i) => {
              const Mock = MOCKS[i]
              const flip = i % 2 === 1
              return (
                <div key={s.title} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  <div className={flip ? 'lg:order-2' : ''}>
                    <span className="badge-soft mb-4">{s.badge}</span>
                    <h3 className="text-3xl lg:text-4xl font-heading font-bold text-ink dark:text-white">{s.title}</h3>
                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">{s.desc}</p>
                    <ul className="mt-5 space-y-2.5">
                      {s.items.map((it) => (
                        <li key={it} className="check-list-item text-gray-700 dark:text-gray-300">
                          <Check size={18} className="text-teal" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                    <a href={wa(s.msg)} target="_blank" rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 font-semibold text-teal dark:text-teal-400 hover:gap-3 transition-all">
                      {s.cta} <ArrowRight size={18} />
                    </a>
                  </div>
                  <figure className={`flex flex-col items-center ${flip ? 'lg:order-1' : ''}`}>
                    <div className="w-full flex justify-center pb-8">
                      <Mock />
                    </div>
                    <figcaption className="mt-3 text-xs text-gray-400 dark:text-gray-500">{s.note}</figcaption>
                  </figure>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
