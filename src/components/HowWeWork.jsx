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
    title: 'Conversamos sobre tu proyecto',
    subtitle: 'Primer contacto y diagnóstico',
    detail: 'Una llamada sin compromiso para entender tus necesidades, objetivos y presupuesto. Te escucho y te ayudo a definir el alcance inicial. Analizamos tu mercado, competencia y público objetivo para sentar las bases del proyecto.',
    duration: '1-2 días',
    badge: 'Descubrimiento'
  },
  {
    number: 2,
    icon: FileText,
    title: 'Te muestro una propuesta personalizada',
    subtitle: 'Diseño y planificación',
    detail: 'Diseño y funcionalidades adaptadas a tu negocio, con plazos y costos claros. Te presento un prototipo interactivo para que veas cómo quedaría tu sitio antes de empezar a codificar. Incluye wireframes y mockups de alta fidelidad.',
    duration: '3-5 días',
    badge: 'Propuesta'
  },
  {
    number: 3,
    icon: Handshake,
    title: 'Acordamos alcance y precio',
    subtitle: 'Cierre del acuerdo',
    detail: 'Ajustamos los detalles finales y firmamos un acuerdo transparente. No hay costos ocultos ni sorpresas. Definimos el cronograma de entregas, los hitos y las condiciones de pago. Todo queda por escrito para tu tranquilidad.',
    duration: '1 día',
    badge: 'Acuerdo'
  },
  {
    number: 4,
    icon: Code,
    title: 'Construyo tu sitio paso a paso',
    subtitle: 'Desarrollo y seguimiento',
    detail: 'Desarrollo con código limpio y revisión constante, manteniéndote informado en cada etapa. Puedes ver el avance en tiempo real a través de un entorno de pruebas. Priorizamos la calidad, velocidad y seguridad en cada línea de código.',
    duration: '7-15 días',
    badge: 'Construcción'
  },
  {
    number: 5,
    icon: RefreshCw,
    title: 'Revisamos y ajustamos juntos',
    subtitle: 'Pruebas y mejoras',
    detail: 'Pruebas y feedback para pulir cada detalle antes del lanzamiento. Hago los cambios que necesites hasta que quedes satisfecho. Realizamos pruebas de usabilidad, rendimiento y compatibilidad en múltiples dispositivos.',
    duration: '2-4 días',
    badge: 'Ajustes'
  },
  {
    number: 6,
    icon: Rocket,
    title: 'Entrega final y capacitación',
    subtitle: 'Lanzamiento y acompañamiento',
    detail: 'Te entrego el sitio listo y te enseño a administrarlo por ti mismo. Te explico cómo usar el panel de administración, cómo hacer actualizaciones futuras y cómo interpretar las métricas básicas. También te doy soporte post-lanzamiento por 30 días.',
    duration: '1-2 días',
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
              <span>Paso completado</span>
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
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 px-4 py-1.5 rounded-full text-sm font-semibold text-amber-700 dark:text-amber-300 mb-4">
            <Sparkles size={16} />
            <span>Nuestro proceso</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            Cómo trabajamos
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Un proceso transparente y colaborativo para que tu proyecto sea un éxito.
          </p>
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