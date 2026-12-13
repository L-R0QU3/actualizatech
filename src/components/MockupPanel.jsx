import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LayoutGrid, UtensilsCrossed, Images, Newspaper, ChefHat, Soup, Fish, Waves, Sun, Check, Upload, MessageCircle, MousePointer2 } from 'lucide-react'
import useInView from './useInView'
import { useLang } from '../i18n'

// ============================================================
// ILUSTRACIÓN: "Fonda la Mar" (negocio ficticio)
// 1) Se ve la landing del restaurante.
// 2) A los 3 segundos entra al panel /admin y recorre:
//    Resumen → Carta (cambia un precio) → Galería (sube una foto) → Novedades (publica).
// 3) Vuelve a la landing con los cambios ya publicados. Se repite.
// ============================================================
const LOOP = 18000
const NAV_ICONS = [LayoutGrid, UtensilsCrossed, Images, Newspaper]
const DISH_ICONS = [ChefHat, Soup, Fish]
const BASE_PRICES = ['2.800', '7.900', '9.500']
const CLICKS = [5200, 7600, 9700, 11500, 12700]

const stageAt = (e) =>
  e < 3000 ? 'site' : e < 5200 ? 'resumen' : e < 8800 ? 'carta' : e < 11400 ? 'galeria' : e < 14000 ? 'noticias' : 'site2'

const cursorAt = (e) => {
  if (e < 1800) return 'heroCta'
  if (e < 3000) return 'url'
  if (e < 4300) return 'nav0'
  if (e < 6000) return 'nav1'
  if (e < 7300) return 'price'
  if (e < 8800) return 'save'
  if (e < 9600) return 'nav2'
  if (e < 11400) return 'upload'
  if (e < 12300) return 'nav3'
  if (e < 14000) return 'toggle'
  return 'news'
}

const priceAt = (e) => {
  if (e < 6300) return '7.900'
  if (e < 6500) return '8'
  if (e < 6700) return '8.2'
  if (e < 6900) return '8.20'
  return '8.200'
}

const MockupPanel = () => {
  const { t } = useLang()
  const P = t.mock.panel
  const [ref, visible] = useInView()
  const [e, setE] = useState(0)
  const box = useRef(null)
  const frame = useRef(null)
  const targets = useRef({})
  const reg = (k) => (el) => { if (el) targets.current[k] = el }
  const [cursor, setCursor] = useState({ x: 40, y: 40 })

  // Reloj de la animación: avanza solo mientras la ilustración está en pantalla
  useEffect(() => {
    if (!visible) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setE(14500); return }
    const id = setInterval(() => setE((v) => (v + 100) % LOOP), 100)
    return () => clearInterval(id)
  }, [visible])

  const stage = stageAt(e)
  const target = cursorAt(e)
  const inAdmin = stage !== 'site' && stage !== 'site2'
  const changed = stage === 'site2'

  // El cursor se mueve al centro del elemento objetivo
  useLayoutEffect(() => {
    const el = targets.current[target]
    const b = frame.current
    if (!el || !b) return
    const r = el.getBoundingClientRect()
    const rb = b.getBoundingClientRect()
    setCursor({ x: r.left - rb.left + r.width * 0.6, y: r.top - rb.top + r.height * 0.55 })
  }, [target, stage, changed])

  const clicking = CLICKS.some((c) => e >= c && e < c + 300)
  const navIndex = { resumen: 0, carta: 1, galeria: 2, noticias: 3 }[stage]
  const slug = ['', 'carta', 'galeria', 'novedades'][navIndex ?? 0]
  const typedAdmin = e < 2200 ? '' : '/admin'.slice(0, Math.min(6, Math.floor((e - 2200) / 110)))
  const url = inAdmin ? `fondalamar.cl/admin${slug ? '/' + slug : ''}` : `fondalamar.cl${stage === 'site' ? typedAdmin : ''}`
  const uploadPct = Math.max(0, Math.min(100, ((e - 9700) / 1200) * 100))
  const newsLive = e >= 12700

  return (
    <div ref={ref} className="relative w-full max-w-[540px] select-none" aria-hidden="true">
      <div ref={frame} className="relative rounded-xl overflow-hidden bg-white ring-1 ring-gray-200 shadow-lift dark:ring-white/10">
        {/* Barra del navegador */}
        <div className="flex items-center gap-1.5 px-3 h-9 bg-gray-100 border-b border-gray-200">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          <span ref={reg('url')} className="ml-2 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-[10px] text-gray-600 ring-1 ring-gray-200">
            {url}
            {stage === 'site' && e >= 2200 && <span className="inline-block w-px h-2.5 bg-gray-600 align-middle ml-px animate-pulse" />}
          </span>
        </div>

        <div ref={box} className="relative h-[330px] overflow-hidden text-[11px] text-gray-700">
          {/* ========================= LANDING ========================= */}
          <div className={`absolute inset-0 transition-opacity duration-500 ${inAdmin ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex items-center justify-between px-4 h-9 bg-white border-b border-gray-100">
              <span className="font-heading font-bold text-[13px] text-navy">Fonda la Mar</span>
              <span className="hidden sm:flex gap-3 text-[10px] text-gray-500">
                <span>{P.todayMenu}</span><span>{P.news}</span>
              </span>
            </div>
            <div className="relative h-[132px] overflow-hidden" style={{ background: 'linear-gradient(135deg,#0E7C74 0%,#0C2740 85%)' }}>
              <Sun size={44} className="absolute right-6 top-4 text-amber/80" strokeWidth={1.5} />
              <svg className="absolute bottom-0 left-0 w-full h-10" viewBox="0 0 540 40" preserveAspectRatio="none">
                <path d="M0,22 C90,6 180,38 270,22 C360,6 450,38 540,22 L540,40 L0,40 Z" fill="rgba(255,255,255,.12)" />
                <path d="M0,30 C90,18 180,42 270,30 C360,18 450,42 540,30 L540,40 L0,40 Z" fill="#fff" />
              </svg>
              <div className="relative px-4 pt-4 text-white">
                <p className="font-heading font-bold text-[20px] leading-none">Fonda la Mar</p>
                <p className="mt-1 text-white/85">{P.tagline} · {P.place}</p>
                <span ref={reg('heroCta')} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber text-navy font-semibold px-3 py-1.5 text-[10px]">
                  <MessageCircle size={11} /> {P.reserve}
                </span>
              </div>
            </div>
            {changed && (
              <div ref={reg('news')} className="mx-4 -mt-1 mb-1 rounded-md bg-amber-50 ring-1 ring-amber/40 px-2.5 py-1 text-[10px] font-semibold text-amber-700 animate-pop">
                {P.newsItems[0]}
              </div>
            )}
            <div className="px-4 pt-2">
              <p className="font-heading font-bold text-[12px] text-ink mb-2">{P.todayMenu}</p>
              <div className="grid grid-cols-3 gap-2">
                {P.dishes.map((d, i) => {
                  const Icon = DISH_ICONS[i]
                  const price = i === 1 && changed ? '8.200' : BASE_PRICES[i]
                  return (
                    <div key={d} className="rounded-lg ring-1 ring-gray-200 overflow-hidden">
                      <div className="h-12 grid place-items-center" style={{ background: ['#FEF6E4', '#E7F4F2', '#EAF1F8'][i] }}>
                        <Icon size={20} className={['text-amber-700', 'text-teal', 'text-navy'][i]} />
                      </div>
                      <div className="p-1.5">
                        <p className="truncate text-[10px] text-ink">{d}</p>
                        <p className={`font-semibold tabular-nums ${i === 1 && changed ? 'text-teal' : 'text-ink'}`}>${price}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* ========================= PANEL ADMIN ========================= */}
          <div className={`absolute inset-0 flex transition-opacity duration-500 ${inAdmin ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <aside className="w-11 sm:w-32 shrink-0 bg-navy text-white/70 p-2 sm:p-3 space-y-1">
              <p className="hidden sm:block font-heading font-bold text-white text-[12px] mb-3">Fonda la Mar</p>
              <p className="sm:hidden font-heading font-bold text-amber text-[12px] text-center mb-3">F</p>
              {P.nav.map((label, i) => {
                const Icon = NAV_ICONS[i]
                const on = navIndex === i
                return (
                  <p key={label} ref={reg(`nav${i}`)}
                    className={`flex items-center justify-center sm:justify-start gap-2 rounded-md px-2 py-1.5 transition-colors ${on ? 'bg-white/12 text-white' : ''}`}
                    style={on ? { backgroundColor: 'rgba(255,255,255,.12)' } : {}}>
                    <Icon size={12} /> <span className="hidden sm:inline">{label}</span>
                  </p>
                )
              })}
            </aside>

            <main className="flex-1 min-w-0 p-3 sm:p-4 bg-gray-50 relative">
              {/* Resumen */}
              {stage === 'resumen' && (
                <div className="animate-pop">
                  <p className="font-heading font-bold text-[13px] text-ink">{P.nav[0]}</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {P.stats.map(([l, v]) => (
                      <div key={l} className="rounded-lg bg-white ring-1 ring-gray-200 p-2">
                        <p className="text-[9px] text-gray-500 truncate">{l}</p>
                        <p className="font-heading font-bold text-[15px] text-ink">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 rounded-lg bg-white ring-1 ring-gray-200 p-2.5">
                    <p className="text-[10px] font-semibold text-ink mb-2">{P.week}</p>
                    <div className="flex items-end gap-1.5 h-[110px]">
                      {[42, 55, 48, 66, 80, 96, 74].map((h, i) => (
                        <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                          <span className="w-full rounded-t bg-teal transition-all duration-700" style={{ height: `${(e - 3000) > i * 120 ? h * 0.85 : 3}%`, opacity: i === 5 ? 1 : 0.55 }} />
                          <span className="text-[8px] text-gray-400">{P.days[i]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Carta: cambia un precio */}
              {stage === 'carta' && (
                <div className="animate-pop">
                  <div className="flex items-center justify-between">
                    <p className="font-heading font-bold text-[13px] text-ink">{P.nav[1]}</p>
                    <span ref={reg('save')} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors duration-300 ${e >= 7600 ? 'bg-teal text-white' : 'bg-white ring-1 ring-gray-200 text-gray-600'}`}>
                      {e >= 7600 ? <><Check size={11} /> {P.published}</> : P.save}
                    </span>
                  </div>
                  <div className="mt-2 space-y-2">
                    {P.dishes.map((d, i) => {
                      const editing = i === 1
                      const Icon = DISH_ICONS[i]
                      return (
                        <div key={d} className={`flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 ring-1 transition ${editing && e >= 6000 && e < 7600 ? 'ring-2 ring-amber' : 'ring-gray-200'}`}>
                          <Icon size={14} className="text-gray-400 shrink-0" />
                          <span className="flex-1 truncate font-medium text-ink">{d}</span>
                          <span ref={editing ? reg('price') : undefined} className="flex items-center rounded-md bg-gray-50 ring-1 ring-gray-200 px-2 py-0.5 tabular-nums">
                            $ {editing ? priceAt(e) : BASE_PRICES[i]}
                            {editing && e >= 6000 && e < 7600 && <span className="w-px h-3 bg-ink ml-px animate-pulse" />}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  {e >= 7600 && (
                    <div className="absolute left-3 right-3 bottom-3 rounded-lg bg-navy text-white px-3 py-2 flex items-center gap-2 animate-pop">
                      <Check size={13} className="text-amber" /> {P.saved}
                    </div>
                  )}
                </div>
              )}

              {/* Galería: sube una foto */}
              {stage === 'galeria' && (
                <div className="animate-pop">
                  <p className="font-heading font-bold text-[13px] text-ink">{P.gallery}</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[['#0E7C74', Waves], ['#F0A81E', Sun], ['#0C2740', Fish], ['#2BA197', Soup], ['#B97A07', ChefHat]].map(([c, I], i) => (
                      <div key={i} className="aspect-[4/3] rounded-md grid place-items-center" style={{ background: `linear-gradient(135deg, ${c}, ${c}cc)` }}>
                        <I size={16} className="text-white/85" />
                      </div>
                    ))}
                    <div ref={reg('upload')} className="aspect-[4/3] rounded-md ring-1 ring-dashed ring-gray-300 bg-white grid place-items-center relative overflow-hidden">
                      {uploadPct < 100 ? (
                        <div className="w-full px-2 text-center">
                          <Upload size={14} className="mx-auto text-gray-400" />
                          {e >= 9700 && (
                            <>
                              <p className="text-[8px] text-gray-500 mt-1 truncate">{P.upload}</p>
                              <span className="block h-1 mt-1 rounded-full bg-gray-100 overflow-hidden"><span className="block h-full bg-teal" style={{ width: `${uploadPct}%` }} /></span>
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="absolute inset-0 grid place-items-center animate-pop" style={{ background: 'linear-gradient(135deg,#F0A81E,#0E7C74)' }}>
                          <Soup size={16} className="text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  {uploadPct >= 100 && (
                    <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-teal animate-pop"><Check size={11} /> {P.uploaded}</p>
                  )}
                </div>
              )}

              {/* Novedades: publica una noticia */}
              {stage === 'noticias' && (
                <div className="animate-pop">
                  <p className="font-heading font-bold text-[13px] text-ink">{P.newsTitle}</p>
                  <div className="mt-2 space-y-2">
                    {P.newsItems.map((n, i) => {
                      const live = i === 1 || newsLive
                      return (
                        <div key={n} className="flex items-center gap-2 rounded-lg bg-white ring-1 ring-gray-200 px-2.5 py-2">
                          <Newspaper size={13} className="text-gray-400 shrink-0" />
                          <span className="flex-1 truncate text-ink font-medium">{n}</span>
                          <span ref={i === 0 ? reg('toggle') : undefined}
                            className={`rounded-full px-2 py-0.5 text-[9px] font-semibold transition-colors duration-300 ${live ? 'bg-teal-50 text-teal' : 'bg-gray-100 text-gray-500'}`}>
                            {live ? P.live : P.draft}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </main>
          </div>

        </div>
        {/* Cursor */}
        <span className="absolute z-20 pointer-events-none transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ left: cursor.x, top: cursor.y }}>
          <MousePointer2 size={18} className="text-ink fill-white drop-shadow" />
          {clicking && <span className="absolute -left-2 -top-2 w-6 h-6 rounded-full ring-2 ring-amber animate-ping" />}
        </span>
      </div>
    </div>
  )
}

export default MockupPanel
