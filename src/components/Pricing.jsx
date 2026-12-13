import React from 'react'
import { Check, Star, Wrench } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa } from '../config'
import { useLang, money, deadline } from '../i18n'

// ============================================================
// PRECIOS (en pesos chilenos). Los textos están en src/i18n.
// "launch" = precio de lanzamiento real; "regular" = el que cobrarás después.
// ============================================================
const PRICES = [
  { launch: 59990, regular: 99990 },
  { launch: 149990, regular: 249990, featured: true },
  { quote: true },
]
const AFTER_YEAR = [39990, 9990, null]

const Pricing = () => {
  const { t, lang } = useLang()
  const T = t.pricing

  return (
    <section id="precios" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6">
        <SectionTitle title={T.title} subtitle={T.subtitle(SITE.launchSpotsLeft, deadline(lang))} />

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {T.plans.map((p, i) => {
            const price = PRICES[i]
            return (
              <div key={p.name}
                className={`relative flex flex-col rounded-2xl p-7 border transition ${price.featured
                  ? 'border-2 border-amber shadow-lift bg-white dark:bg-[#132C47] md:-translate-y-3'
                  : 'border-gray-200 dark:border-[#1E3A55] bg-white dark:bg-surface-dark'}`}>
                {price.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full shadow bg-amber text-navy">
                    <Star size={12} /> {T.featured}
                  </span>
                )}
                <h3 className="text-2xl font-heading font-bold text-ink dark:text-white">{p.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1 min-h-[48px]">{p.for}</p>

                {price.quote ? (
                  <div className="mt-6">
                    <p className="text-3xl font-heading font-bold text-ink dark:text-white">{T.quote}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{T.quoteSub}</p>
                  </div>
                ) : (
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">{T.launch}</p>
                    <p className="text-4xl font-heading font-bold text-ink dark:text-white mt-1">
                      {money(price.launch, lang)} <span className="text-base font-normal text-gray-500 dark:text-gray-400">{T.once}</span>
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{T.regular}: {money(price.regular, lang)}</p>
                  </div>
                )}

                <ul className="mt-6 space-y-2.5 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="check-list-item text-[15px] text-gray-700 dark:text-gray-300">
                      <Check size={17} className="text-teal dark:text-teal-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={wa(p.msg)} target="_blank" rel="noopener noreferrer"
                  className={`mt-7 ${price.featured ? 'btn-amber' : 'btn-outline'} w-full`}>
                  {p.cta}
                </a>
              </div>
            )
          })}
        </div>

        {/* Después del primer año: sin mensualidades obligatorias */}
        <div className="mt-10 rounded-2xl border border-gray-200 dark:border-[#1E3A55] bg-gray-50 dark:bg-[#08141F] p-7">
          <div className="flex items-start gap-4 mb-5">
            <span className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-teal-50 dark:bg-teal/20">
              <Wrench size={22} className="text-teal dark:text-teal-400" />
            </span>
            <div>
              <h3 className="text-xl font-heading font-bold text-ink dark:text-white">{T.after.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{T.after.sub}</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {T.after.items.map((o, i) => (
              <div key={o.title} className="rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-[#1E3A55] p-5">
                <p className="font-semibold text-ink dark:text-white">{o.title}</p>
                <p className="text-2xl font-heading font-bold mt-1 text-teal dark:text-teal-400">
                  {AFTER_YEAR[i] ? money(AFTER_YEAR[i], lang) : T.after.toAgree} <span className="text-sm font-normal text-gray-500">{o.unit}</span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">{T.note}</p>
      </div>
    </section>
  )
}

export default Pricing
