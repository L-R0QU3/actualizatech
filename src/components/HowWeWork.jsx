import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { 
  MessageCircle, 
  FileText, 
  Handshake, 
  Code, 
  RefreshCw, 
  Rocket,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Clock
} from 'lucide-react'

// ============================================================
// CONFIGURACIÓN DE PASOS
// ============================================================
const ICONS = [MessageCircle, FileText, Handshake, Code, RefreshCw, Rocket]

// ============================================================
// COMPONENTE PRINCIPAL
// Línea de tiempo vertical: la línea se va llenando a medida que haces scroll.
// ============================================================
const HowWeWork = () => {
  const { t } = useLang()
  const steps = t.process.steps.map((st, i) => ({ ...st, number: i + 1, icon: ICONS[i] }))
  const listRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = listRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const start = window.innerHeight * 0.7
      const p = (start - r.top) / r.height
      setProgress(Math.max(0, Math.min(1, p)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  return (
    <section id="proceso" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <h2 className="h2-section text-ink dark:text-white">{t.process.title}</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
            {t.process.lead}
          </p>
          <div className="mt-8 hidden lg:flex items-baseline gap-3">
            <span className="font-heading font-bold text-6xl text-ink dark:text-white tabular-nums">
              {Math.max(1, Math.min(6, Math.ceil(progress * 6)))}
            </span>
            <span className="text-gray-500 dark:text-gray-400">{t.process.ofSteps}</span>
          </div>
        </div>

        <ol ref={listRef} className="relative">
          {/* Riel y línea de progreso */}
          <span className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-gray-200 dark:bg-white/10" aria-hidden="true" />
          <span className="absolute left-[19px] top-2 w-[2px] bg-teal origin-top" style={{ height: `calc(${progress * 100}% - 16px)` }} aria-hidden="true" />

          {steps.map((step, i) => {
            const Icon = step.icon
            const reached = progress * 6 >= i + 0.2
            return (
              <li key={step.number} className="relative pl-16 pb-10 last:pb-0">
                <span className={`absolute left-0 top-0 w-10 h-10 rounded-full grid place-items-center font-heading font-bold text-sm ring-4 ring-white dark:ring-surface-dark transition-colors duration-500 ${reached ? 'bg-teal text-white' : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'}`}>
                  {step.number}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg md:text-xl text-ink dark:text-white flex items-center gap-2">
                    <Icon size={18} className="text-teal shrink-0" /> {step.title}
                  </h3>
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber/15 rounded-full px-2.5 py-0.5">{step.duration}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{step.subtitle}</p>
                <p className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">{step.detail}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default HowWeWork
