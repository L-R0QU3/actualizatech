import React, { useEffect, useRef, useState } from 'react'
import { Phone, ExternalLink, ArrowRight, Sparkles } from 'lucide-react'
import MockupPanel from './MockupPanel'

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

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const mockupRef = useRef(null)

  useEffect(() => { setIsVisible(true) }, [])

  useEffect(() => {
    const mockup = mockupRef.current
    if (!mockup) return
    const move = (e) => {
      const r = mockup.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      mockup.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`
    }
    const leave = () => { mockup.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)' }
    mockup.addEventListener('mousemove', move)
    mockup.addEventListener('mouseleave', leave)
    return () => { mockup.removeEventListener('mousemove', move); mockup.removeEventListener('mouseleave', leave) }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-navy via-[#1a2a4a] to-teal-900/80 dark:from-navy dark:via-[#0a1a30] dark:to-teal-900/90 transition-colors">
      <WaveBackground />
      <Particles />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent pointer-events-none" />

      {/* Degradado inferior en onda */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 180" fill="none" className="w-full h-auto" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wgB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F9FAFB" stopOpacity="0" />
              <stop offset="35%" stopColor="#F9FAFB" stopOpacity="0.1" />
              <stop offset="70%" stopColor="#F9FAFB" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F9FAFB" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="wgBD" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A2740" stopOpacity="0" />
              <stop offset="35%" stopColor="#1A2740" stopOpacity="0.1" />
              <stop offset="70%" stopColor="#1A2740" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#1A2740" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path d="M0,60 C240,0 480,120 720,60 C960,0 1200,120 1440,60 L1440,180 L0,180 Z" fill="url(#wgB)" className="dark:hidden" />
          <path d="M0,60 C240,0 480,120 720,60 C960,0 1200,120 1440,60 L1440,180 L0,180 Z" fill="url(#wgBD)" className="hidden dark:block" />
        </svg>
      </div>

      <div className="container mx-auto max-w-6xl px-4 lg:px-6 relative z-30 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          <div className="space-y-8">
            {/* Badge sin cambios */}
            <div className={`inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-full px-4 py-1.5 text-white text-sm font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Sparkles size={16} style={{ color: '#D99A35' }} />
              <span>Sitios web a medida</span>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#D99A35' }} />
              <span className="font-semibold" style={{ color: '#e8b860' }}>Alcance nacional, Chile</span>
            </div>

            {/* NUEVO TÍTULO */}
            <h1 className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <span className="text-white">Soluciones digitales para</span>
              <br />
              <span style={{ color: '#D99A35' }}>hacer crecer tu negocio</span>
            </h1>

            {/* NUEVO SUBTÍTULO */}
            <p className={`text-lg md:text-xl text-white/95 leading-relaxed max-w-lg font-light transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Sitios web, sistemas y herramientas a medida — sin plantillas, sin intermediarios, con control total sobre tu contenido.
            </p>

            {/* Stats sin cambios */}
            <div className={`flex flex-wrap gap-6 text-white/90 text-sm transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D99A35' }} /><span>+50 proyectos entregados</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-teal-400" /><span>100% remoto · Chile</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D99A35' }} /><span>Dominio siempre a tu nombre</span></div>
            </div>

            <div className={`flex flex-wrap items-center gap-3 pt-4 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold px-6 py-3.5 rounded-full transition-all duration-300"
                style={{ backgroundColor: '#D99A35', color: '#12305C' }}>
                <Phone size={18} style={{ color: '#12305C' }} />
                <span className="font-semibold text-sm">Comienza ahora</span>
                <ArrowRight size={16} style={{ color: '#12305C' }} />
              </a>
              <button className="inline-flex items-center gap-2.5 text-white/80 hover:text-white font-semibold px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-all">
                <ExternalLink size={18} />
                <span className="text-sm">Ver ejemplo en vivo</span>
              </button>
            </div>
          </div>

          <div className={`relative flex justify-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[110%] h-[110%] rounded-full border-2 animate-spin-slow" style={{ borderColor: 'rgba(217, 154, 53, 0.1)' }} />
            </div>
            <div ref={mockupRef} className="relative transition-transform duration-300 ease-out" style={{ transformStyle: 'preserve-3d' }}>
              <div className="bg-white/5 backdrop-blur-sm p-4 rounded-3xl shadow-2xl border border-white/20 rotate-2 hover:rotate-0 transition-all duration-500">
                <MockupPanel />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 blur-2xl rounded-full animate-pulse" style={{ backgroundColor: 'rgba(217, 154, 53, 0.2)' }} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-particle { 0% { transform: translate(0,0) scale(1); opacity: 0.1; } 100% { transform: translate(var(--tx,30px), var(--ty,-40px)) scale(1.5); opacity: 0.3; } }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </section>
  )
}

export default Hero