import React, { useEffect, useRef } from 'react'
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
const steps = [
  {
    number: 1,
    icon: MessageCircle,
    title: 'Conversamos sobre tu negocio',
    subtitle: 'Videollamada por Meet o WhatsApp',
    detail: 'Una conversación de 20 a 30 minutos, sin compromiso, para entender qué vendes, a quién y qué necesitas que haga tu sitio.',
    duration: 'Día 1',
    badge: 'Diagnóstico'
  },
  {
    number: 2,
    icon: FileText,
    title: 'Te envío una propuesta por escrito',
    subtitle: 'Alcance, precio y plazos claros',
    detail: 'Recibes qué incluye, qué no incluye, cuánto cuesta y cuándo estará listo. Si no te convence, no pagas nada.',
    duration: '24–48 horas',
    badge: 'Propuesta'
  },
  {
    number: 3,
    icon: Handshake,
    title: 'Acordamos y partimos',
    subtitle: 'Acuerdo simple y 50% de anticipo',
    detail: 'Firmamos un contrato simple con el alcance, los plazos y el precio, y pagas el 50% para comenzar. Me envías tu logo, textos y fotos (si no los tienes, te ayudo a armarlos).',
    duration: '1 día',
    badge: 'Acuerdo'
  },
  {
    number: 4,
    icon: Code,
    title: 'Construyo tu sitio',
    subtitle: 'Avances que puedes ver en línea',
    detail: 'Te comparto un enlace de prueba para que veas el avance desde tu celular. Una landing toma de 3 a 5 días hábiles; un sitio con panel, de 2 a 3 semanas.',
    duration: '3–5 días hábiles',
    badge: 'Construcción'
  },
  {
    number: 5,
    icon: RefreshCw,
    title: 'Revisamos y ajustamos juntos',
    subtitle: 'Rondas de cambios incluidas',
    detail: 'Pruebo el sitio en celular y computador, y aplicamos tus comentarios. La landing incluye 1 ronda de cambios y el Sitio Pro, 2.',
    duration: '1–2 días',
    badge: 'Ajustes'
  },
  {
    number: 6,
    icon: Rocket,
    title: 'Publicamos y te acompaño',
    subtitle: 'Tu sitio en línea, con tu dominio',
    detail: 'Publico el sitio con el dominio a tu nombre, te enseño a usarlo y pagas el 50% restante. Durante 30 días resuelvo dudas sin costo; después, pagas solo los cambios que pidas.',
    duration: '1 día',
    badge: 'Lanzamiento'
  },
]

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================
const HowWeWork = () => {
  const sectionRef = useRef(null)

  // ============================================================
  // ANIMACIÓN DE ENTRADA AL HACER SCROLL
  // ============================================================
  useEffect(() => {
    // Si el usuario prefiere menos movimiento, se muestra todo sin animar
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && sectionRef.current) {
      sectionRef.current.querySelectorAll('.step-item').forEach((el) => el.classList.add('opacity-100', 'translate-y-0'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.step-item')
            items.forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('opacity-100', 'translate-y-0')
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // ============================================================
  // RENDERIZADO DE TARJETA (CARD)
  // ============================================================
  const renderCard = (step) => {
    const Icon = step.icon
    return (
      <div className="
        bg-white dark:bg-surface-dark rounded-2xl p-4 md:p-6 border border-gray-200 dark:border-gray-700 shadow-card
        group-hover:shadow-hover group-hover:-translate-y-1 transition-all duration-300
      ">
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-0.5 rounded-full">
            <Clock size={12} />
            {step.badge}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-light">
            {step.duration}
          </span>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1 p-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-500 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300">
            <Icon size={18} />
          </div>
          <div>
            <h3 className="text-base md:text-xl font-semibold text-[#1A1A1A] dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
              {step.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-light">
              {step.subtitle}
            </p>
          </div>
        </div>

        {/* Detalle extra al hacer hover */}
        <div className="overflow-hidden max-h-0 group-hover:max-h-60 transition-all duration-500 ease-in-out">
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-light">
              {step.detail}
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 font-medium">
              <CheckCircle2 size={14} />
              <span>{step.duration}</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ============================================================
  // RENDER PRINCIPAL
  // ============================================================
  return (
    <section 
      id="proceso"
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-surface-dark dark:via-surface-dark dark:to-surface-dark transition-colors relative overflow-hidden"
    >
      {/* ============================================================
          ELEMENTOS DECORATIVOS DE FONDO (BLOBS)
          ============================================================ */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/20 dark:bg-amber-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100/20 dark:bg-teal-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl px-4 lg:px-6 relative z-10">
        {/* ============================================================
            ENCABEZADO DE LA SECCIÓN
            ============================================================ */}
        <div className="text-center mb-16">
          <div className="text-center mb-16">
          <div className="flex justify-center mb-2">
            <span className="block w-12 border-t-4" style={{ borderColor: '#D99A35' }}></span>
          </div>
          <span className="badge-soft">Proceso</span>
          <h2 className="h2-section text-[#1A1A1A] dark:text-white mt-2">
            Cómo trabajo
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Seis pasos claros, todo online. Una landing queda publicada en unos 7 días hábiles desde que tengo tus textos y fotos.
          </p>
        </div>
        </div>

        {/* ============================================================
            CONTENEDOR DE LA LÍNEA DE TIEMPO
            ============================================================ */}
        <div className="relative">
          <div className="relative z-10 flex flex-col space-y-8 md:space-y-16">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0
              const isLast = index === steps.length - 1

              return (
                <div
                  key={index}
                  className="step-item opacity-0 translate-y-8 transition-all duration-700 group relative"
                >
                  {/* ============================================================
                      DESKTOP: LÍNEA SEGMENTADA DE CENTRO A CENTRO
                      ============================================================ */}
                  {!isLast && (
                    <div 
                      className="hidden md:block absolute left-1/2 top-[64px] bottom-[-64px] w-1 -translate-x-1/2 z-0 pointer-events-none"
                      style={{
                        backgroundColor: '#E2A63B',
                        boxShadow: '0 0 15px rgba(226, 166, 59, 0.4)'
                      }}
                    />
                  )}

                  <div className="hidden md:flex items-start gap-8">
                    {isLeft ? (
                      <>
                        <div className="flex-1 text-right">{renderCard(step)}</div>
                        <div className="flex-shrink-0 relative z-20">
                          <div 
                            className="
                              w-16 h-16 rounded-full 
                              flex items-center justify-center
                              font-bold text-xl
                              border-2 border-white dark:border-surface-dark
                              group-hover:scale-110 transition-all duration-300
                            "
                            style={{
                              backgroundColor: '#E2A63B',
                              color: '#12213B',
                              boxShadow: '0 10px 25px -5px rgba(226, 166, 59, 0.4)'
                            }}
                          >
                            {step.number}
                          </div>
                        </div>
                        <div className="flex-1"></div>
                      </>
                    ) : (
                      <>
                        <div className="flex-1"></div>
                        <div className="flex-shrink-0 relative z-20">
                          <div 
                            className="
                              w-16 h-16 rounded-full 
                              flex items-center justify-center
                              font-bold text-xl
                              border-2 border-white dark:border-surface-dark
                              group-hover:scale-110 transition-all duration-300
                            "
                            style={{
                              backgroundColor: '#E2A63B',
                              color: '#12213B',
                              boxShadow: '0 10px 25px -5px rgba(226, 166, 59, 0.4)'
                            }}
                          >
                            {step.number}
                          </div>
                        </div>
                        <div className="flex-1 text-left">{renderCard(step)}</div>
                      </>
                    )}
                  </div>

                  {/* ============================================================
                      MÓVIL: LÍNEA MODULAR POR PASO + TARJETA A LA DERECHA
                      ============================================================ */}
                  <div className="md:hidden flex items-start gap-4 relative">
                    {/* Conector desde el borde inferior del círculo actual hasta el siguiente */}
                    {!isLast && (
                      <div 
                        className="absolute left-[23px] top-[48px] bottom-[-32px] w-1 z-0 pointer-events-none"
                        style={{
                          backgroundColor: '#E2A63B',
                          boxShadow: '0 0 10px rgba(226, 166, 59, 0.3)'
                        }}
                      />
                    )}

                    <div className="relative flex-shrink-0 z-20" style={{ width: '48px' }}>
                      <div 
                        className="
                          w-12 h-12 rounded-full 
                          flex items-center justify-center
                          font-bold text-base
                          border-2 border-white dark:border-surface-dark
                        "
                        style={{
                          backgroundColor: '#E2A63B',
                          color: '#12213B',
                          boxShadow: '0 8px 20px -5px rgba(226, 166, 59, 0.5)'
                        }}
                      >
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      {renderCard(step)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowWeWork