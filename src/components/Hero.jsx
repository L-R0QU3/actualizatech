import React, { useEffect, useMemo, useRef, useState } from 'react'
import { MessageCircle, ShieldCheck, Globe, UserCheck, Activity, BellRing } from 'lucide-react'
import { wa } from '../config'
import { useLang } from '../i18n'

// ============================================================
// FONDO: curvas de nivel, como los cerros de Valparaíso
// ============================================================
const Contours = () => {
  const paths = useMemo(() => {
    const out = []
    for (let k = 0; k < 22; k++) {
      const base = 120 + k * 38
      const amp = 40 + 18 * Math.sin(k * 0.7)
      const ph = k * 0.45
      let d = ''
      for (let x = 0; x <= 1440; x += 40) {
        const y = base + amp * Math.sin(x / 260 + ph) + 22 * Math.sin(x / 95 + ph * 1.7) + (x / 1440) * 60
        d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)} `
      }
      out.push(d)
    }
    return out
  }, [])
  return (
    <svg className="contours absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}

// ============================================================
// PYOPS: nuestro prototipo estrella, con capturas reales
// Para cambiar las pantallas, edita esta lista (imágenes en /public/img)
// ============================================================
const SCREENS = [
  { src: '/img/pyops-dashboard.webp', url: 'pyops / dashboard' },
  { src: '/img/pyops-detalle.webp', url: 'pyops / monitoreo / sitio-web-corporativo' },
  { src: '/img/pyops-alertas.webp', url: 'pyops / alertas' },
  { src: '/img/pyops-automatizaciones.webp', url: 'pyops / automatizaciones' },
]
const SLIDE_MS = 5500

const PyOpsShowcase = () => {
  const { t } = useLang()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce.current || paused) return
    const t = setTimeout(() => setI((n) => (n + 1) % SCREENS.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, paused])

  const s = SCREENS[i]
  return (
    <figure
      className="relative w-full max-w-[620px] mx-auto lg:mx-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Marco de navegador */}
      <div className="rounded-2xl overflow-hidden bg-[#0A1C2E] ring-1 ring-white/10 shadow-frame animate-rise" style={{ animationDelay: '.45s' }}>
        <div className="flex items-center gap-2 px-4 h-10 bg-[#0F2438] border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="ml-3 flex-1 min-w-0 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/55 font-medium">
            {s.url}
          </div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-[#0A1C2E]">
          {SCREENS.map((sc, n) => (
            <img
              key={sc.src}
              src={sc.src}
              alt={`${t.hero.alt}: ${t.hero.tabs[n]}`}
              width="1440"
              height="900"
              loading={n === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>

      {/* Datos reales de PyOps flotando sobre el marco */}
      <div className="hidden sm:flex absolute -top-6 right-6 items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 shadow-lift animate-pop" style={{ animationDelay: '1.1s' }}>
        <Activity size={16} className="text-teal" />
        <span className="text-[11px] font-medium text-gray-500">{t.hero.chipUptime}</span>
        <span className="font-heading font-bold text-ink">98,26 %</span>
      </div>
      <div className="hidden sm:flex absolute -right-4 bottom-20 items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lift animate-pop" style={{ animationDelay: '1.35s' }}>
        <span className="relative w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse-dot" />
        <span className="leading-tight">
          <span className="text-[11px] font-medium text-gray-500 flex items-center gap-1"><BellRing size={11} /> {t.hero.chipAlert}</span>
          <span className="block text-sm font-semibold text-ink">{t.hero.chipAlertText}</span>
        </span>
      </div>

      {/* Pestañas con barra de progreso */}
      <div className="mt-5 grid grid-cols-4 gap-2 animate-rise" style={{ animationDelay: '.7s' }} role="tablist" aria-label={t.hero.tabsLabel}>
        {SCREENS.map((sc, n) => (
          <button
            key={sc.src}
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`text-left text-[11px] sm:text-xs font-semibold pb-2 transition-colors ${n === i ? 'text-white' : 'text-white/45 hover:text-white/75'}`}
          >
            <span className="block h-[3px] rounded-full bg-white/15 mb-2 overflow-hidden">
              <span
                key={`${n}-${i}`}
                className="block h-full bg-amber rounded-full"
                style={{
                  width: n < i ? '100%' : n === i ? undefined : '0%',
                  animation: n === i && !paused ? `progress ${SLIDE_MS}ms linear forwards` : undefined,
                  ...(n === i && paused ? { width: '100%' } : {}),
                }}
              />
            </span>
            <span className="truncate block">{t.hero.tabs[n]}</span>
          </button>
        ))}
      </div>
      <figcaption className="mt-2 text-xs text-white/50">
        {t.hero.caption}
      </figcaption>
      <style>{`@keyframes progress { from { width: 0% } to { width: 100% } }`}</style>
    </figure>
  )
}

// ============================================================
// HERO
// ============================================================
const Hero = () => {
  const { t } = useLang()
  const icons = [UserCheck, ShieldCheck, Globe, MessageCircle]
  return (
  <section id="inicio" className="relative overflow-hidden bg-navy text-white">
    <Contours />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(14,124,116,.35),transparent_55%)] pointer-events-none" />

    <div className="container mx-auto max-w-6xl px-5 lg:px-6 relative z-10 pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-12 items-center">
        <div>
          <a href="#precios" className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 px-4 py-1.5 text-sm hover:bg-white/15 transition animate-rise">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            {t.hero.badge}
          </a>

          <h1 className="mt-7 font-heading font-bold text-[2.5rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] tracking-[-0.03em] animate-rise" style={{ animationDelay: '.1s' }}>
            {t.hero.title}
          </h1>

          <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl animate-rise" style={{ animationDelay: '.2s' }}>
            {t.hero.lead}
          </p>

          <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-white/85 animate-rise" style={{ animationDelay: '.3s' }}>
            {t.hero.bullets.map((b, k) => {
              const I = icons[k]
              return <li key={b} className="flex items-center gap-2.5"><I size={17} className="text-amber shrink-0" /> {b}</li>
            })}
          </ul>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-rise" style={{ animationDelay: '.4s' }}>
            <a href={wa(t.wa.default)} target="_blank" rel="noopener noreferrer" className="btn-amber">
              <MessageCircle size={18} /> {t.hero.ctaPrimary}
            </a>
            <a href="#proyectos" className="inline-flex items-center justify-center h-12 px-6 rounded-full font-semibold ring-1 ring-white/25 hover:bg-white/10 transition">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        <PyOpsShowcase />
      </div>
    </div>

    {/* Borde inferior en curva hacia la sección siguiente */}
    <svg className="absolute -bottom-px left-0 w-full h-10 md:h-16 text-niebla dark:text-[#08141F]" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M0,64 L0,40 C360,0 1080,0 1440,40 L1440,64 Z" />
    </svg>
  </section>
  )
}

export default Hero
