import React, { useEffect, useRef, useState } from 'react'
import { Phone, ArrowRight, Sparkles, ShieldCheck, Globe, UserCheck } from 'lucide-react'
import { wa, SITE } from '../config'

const WaveBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute bottom-0 w-full h-auto opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ minHeight: '280px' }}>
      <defs>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D99A35" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#1F6F63" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#12305C" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <path fill="url(#waveGradient)" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,202.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
        <animate attributeName="d" dur="10s" repeatCount="indefinite" values="
          M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,202.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,160L48,170.7C96,181,192,203,288,213.3C384,224,480,224,576,213.3C672,203,768,181,864,170.7C960,160,1056,160,1152,170.7C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
          M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,202.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      </path>
    </svg>
  </div>
)

const Particles = () => {
  const containerRef = useRef(null)
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const colors = ['#D99A35', '#1F6F63', '#5B6472']
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div')
      const size = Math.random() * 2 + 0.5
      const color = colors[Math.floor(Math.random() * colors.length)]
      p.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;background:${color};border-radius:50%;
        left:${Math.random() * 100}%;top:${Math.random() * 50}%;
        animation:float-particle ${Math.random() * 8 + 5}s ease-in-out ${Math.random() * 5}s infinite alternate;
        pointer-events:none;--tx:${(Math.random() - 0.5) * 60}px;--ty:${(Math.random() - 0.5) * 60}px;opacity:0.15;`
      container.appendChild(p)
    }
    return () => { container.innerHTML = '' }
  }, [])
  return <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden" />
}

// Capturas reales de proyectos propios. Para agregar una app nueva,
// sube la imagen a /public/img y suma un objeto a esta lista.
const SHOWCASE = [
  { src: '/img/pyops-dashboard.webp', url: 'pyops · panel de monitoreo TI', label: 'PyOps', desc: 'Monitoreo y automatización TI' },
  { src: '/img/edugestion-dashboard.webp', url: 'edugestion · gestión escolar', label: 'EduGestion', desc: 'Plataforma de gestión escolar' },
  { src: '/img/pyops-eventos.webp', url: 'pyops · eventos (modo oscuro)', label: 'PyOps', desc: 'Historial de eventos' },
]

const BrowserShowcase = () => {
  const [i, setI] = useState(0)
  const frameRef = useRef(null)

  // Rotación automática; se detiene si el usuario prefiere menos movimiento
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % SHOWCASE.length), 5000)
    return () => clearInterval(t)
  }, [])

  // Inclinación 3D suave al mover el mouse
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`
    }
    const leave = () => { el.style.transform = 'perspective(1200px) rotateY(-4deg) rotateX(2deg)' }
    leave()
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [])

  const item = SHOWCASE[i]
  return (
    <div className="relative w-full max-w-[560px]">
      <div ref={frameRef} className="transition-transform duration-300 ease-out" style={{ transformStyle: 'preserve-3d' }}>
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white">
          {/* Barra del navegador */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 border-b border-gray-200">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <div className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-gray-500 font-normal">
              {item.url}
            </div>
          </div>
          {/* Captura */}
          <div className="relative aspect-[16/10] bg-gray-50">
            {SHOWCASE.map((s, n) => (
              <img
                key={s.src}
                src={s.src}
                alt={`Captura real de ${s.label}: ${s.desc}`}
                width="1440"
                height="900"
                loading={n === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Etiqueta flotante: deja claro que es un proyecto real y propio */}
      <div className="absolute -bottom-6 left-4 sm:-left-6 bg-white dark:bg-surface-dark rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center gap-3">
        <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(31,111,99,0.12)' }}>
          <Sparkles size={18} style={{ color: '#1F6F63' }} />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">Proyecto real, hecho por mí</p>
          <p className="text-sm font-semibold text-[#1A1A1A] dark:text-white">{item.label} · {item.desc}</p>
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute -bottom-5 right-4 flex gap-2">
        {SHOWCASE.map((s, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Ver ${s.label}: ${s.desc}`}
            className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-[#D99A35]' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  )
}

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => { setIsVisible(true) }, [])
  const show = (d) => `transition-all duration-700 ${d} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-navy via-[#1a2a4a] to-teal-900/80 dark:from-navy dark:via-[#0a1a30] dark:to-teal-900/90 transition-colors">
      <WaveBackground />
      <Particles />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent pointer-events-none" />

      {/* Degradado inferior en onda */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 180" fill="none" className="w-full h-auto" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wgB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F1F3F6" stopOpacity="0" />
              <stop offset="70%" stopColor="#F1F3F6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F1F3F6" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="wgBD" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B1220" stopOpacity="0" />
              <stop offset="70%" stopColor="#0B1220" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0B1220" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path d="M0,60 C240,0 480,120 720,60 C960,0 1200,120 1440,60 L1440,180 L0,180 Z" fill="url(#wgB)" className="dark:hidden" />
          <path d="M0,60 C240,0 480,120 720,60 C960,0 1200,120 1440,60 L1440,180 L0,180 Z" fill="url(#wgBD)" className="hidden dark:block" />
        </svg>
      </div>

      <div className="container mx-auto max-w-6xl px-4 lg:px-6 relative z-30 pt-28 pb-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          <div className="space-y-7">
            {/* Oferta de lanzamiento: real y con fecha */}
            <a href="#precios" className={`inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 text-white text-sm font-medium hover:bg-white/25 ${show('')}`}>
              <Sparkles size={16} style={{ color: '#D99A35' }} />
              <span className="hidden sm:inline">Precio de lanzamiento</span>
              <span className="hidden sm:inline w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#D99A35' }} />
              <span className="font-semibold" style={{ color: '#e8b860' }}>landing desde $59.990</span>
            </a>

            <h1 className={`text-4xl md:text-5xl xl:text-[3.25rem] font-heading font-bold leading-[1.1] ${show('delay-100')}`}>
              <span className="text-white">Tu negocio con un sitio web profesional</span>{' '}
              <span style={{ color: '#D99A35' }}>en 7 días hábiles</span>
            </h1>

            <p className={`text-lg md:text-xl text-white/95 leading-relaxed max-w-xl font-light ${show('delay-200')}`}>
              Soluciones digitales para pymes y emprendedores de Chile: sitios web que se ven bien en el celular,
              te traen consultas por WhatsApp y que puedes actualizar tú mismo.
            </p>

            <ul className={`grid sm:grid-cols-2 gap-x-6 gap-y-3 text-white/90 text-sm ${show('delay-300')}`}>
              <li className="flex items-center gap-2"><UserCheck size={16} style={{ color: '#D99A35' }} /> Hablas directo con quien programa</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} style={{ color: '#D99A35' }} /> Dominio siempre a tu nombre</li>
              <li className="flex items-center gap-2"><Globe size={16} style={{ color: '#D99A35' }} /> 100% online, para todo Chile</li>
              <li className="flex items-center gap-2"><Phone size={16} style={{ color: '#D99A35' }} /> {SITE.attention}</li>
            </ul>

            <div className={`flex flex-wrap items-center gap-3 pt-2 ${show('delay-500')}`}>
              <a href={wa()} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold px-6 py-3.5 rounded-full shadow-lg hover:brightness-105 transition"
                style={{ backgroundColor: '#D99A35', color: '#12305C' }}>
                <Phone size={18} />
                <span className="text-sm">Cotiza gratis por WhatsApp</span>
                <ArrowRight size={16} />
              </a>
              <a href="#proyectos" className="inline-flex items-center gap-2.5 text-white/90 hover:text-white font-semibold px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition">
                <span className="text-sm">Ver proyectos</span>
              </a>
            </div>
          </div>

          <div className={`relative flex justify-center lg:justify-end transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <BrowserShowcase />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-particle { 0% { transform: translate(0,0) scale(1); opacity: 0.1; } 100% { transform: translate(var(--tx,30px), var(--ty,-40px)) scale(1.5); opacity: 0.3; } }
        @media (prefers-reduced-motion: reduce) { #inicio * { animation: none !important; transition: none !important; } }
      `}</style>
    </section>
  )
}

export default Hero
