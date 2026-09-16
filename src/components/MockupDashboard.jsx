import React, { useState, useEffect, useRef } from 'react'
import { TrendingUp, ShoppingCart, AlertTriangle, ArrowUpRight } from 'lucide-react'

const C = {
  navy: '#12305C',
  navyDeep: '#0B1220',
  surface: '#16243D',
  amber: '#D99A35',
  teal: '#2AC297',
  red: '#F46A5E',
  line: 'rgba(255,255,255,.08)',
  dim: '#8A97AC',
}

const RANGOS = {
  '7d': {
    label: '7 días',
    ventas: 380000,
    pedidos: 12,
    stock: 1,
    deltaVentas: 6.1,
    barras: [42, 58, 35, 70, 52, 88, 64],
    ejes: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  },
  '30d': {
    label: '30 días',
    ventas: 1240000,
    pedidos: 47,
    stock: 3,
    deltaVentas: 12.4,
    barras: [30, 46, 38, 62, 55, 74, 68, 90, 72, 84],
    ejes: ['S1', '', 'S2', '', 'S3', '', 'S4', '', 'S5', ''],
  },
}

/* Contador que anima hasta el valor final */
function useContador(valor, duracion = 900) {
  const [n, setN] = useState(0)
  const ref = useRef()
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setN(valor); return }
    const inicio = performance.now()
    const desde = 0
    const paso = (t) => {
      const p = Math.min((t - inicio) / duracion, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setN(Math.round(desde + (valor - desde) * ease))
      if (p < 1) ref.current = requestAnimationFrame(paso)
    }
    ref.current = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(ref.current)
  }, [valor, duracion])
  return n
}

const fmtCLP = (n) =>
  n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${Math.round(n / 1000)}K`

export default function MockupDashboard() {
  const [rango, setRango] = useState('30d')
  const [hover, setHover] = useState(null)
  const d = RANGOS[rango]

  const ventas = useContador(d.ventas)
  const pedidos = useContador(d.pedidos)
  const stock = useContador(d.stock, 600)

  return (
    <div style={wrap}>
      <style>{css}</style>

      {/* Barra superior */}
      <div style={chrome}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={dot('#FF5F57')} />
          <span style={dot('#FEBC2E')} />
          <span style={dot('#28C840')} />
        </div>
        <div style={urlBar}>dashboard.actualizatech.cl</div>
        <div style={toggle}>
          {Object.keys(RANGOS).map((k) => (
            <button
              key={k}
              onClick={() => setRango(k)}
              style={toggleBtn(k === rango)}
              className="md-toggle"
            >
              {RANGOS[k].label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ marginBottom: 12 }}>
          <h4 style={h4}>Panel de control</h4>
          <p style={sub}>Resumen de tu negocio · últimos {d.label}</p>
        </div>

        {/* Métricas en fila horizontal */}
        <div style={metricRow}>
          <Metric
            icono={<TrendingUp size={13} color={C.teal} />}
            tint="rgba(42,194,151,.16)"
            label="Ventas"
            valor={fmtCLP(ventas)}
            delta={`+${d.deltaVentas}%`}
            deltaColor={C.teal}
          />
          <Metric
            icono={<ShoppingCart size={13} color={C.amber} />}
            tint="rgba(217,154,53,.18)"
            label="Pedidos"
            valor={pedidos}
            delta="+8 hoy"
            deltaColor={C.amber}
          />
          <Metric
            icono={<AlertTriangle size={13} color={C.red} />}
            tint="rgba(244,106,94,.16)"
            label="Stock bajo"
            valor={stock}
            delta="revisar"
            deltaColor={C.red}
          />
        </div>

        {/* Gráfico de barras animado */}
        <div style={chartCard}>
          <div style={chartHead}>
            <span style={chartTitle}>Ventas por período</span>
            <span style={chartBadge}>
              <ArrowUpRight size={11} color={C.teal} />
              tendencia al alza
            </span>
          </div>

          <div style={chartArea} key={rango}>
            {d.barras.map((h, i) => (
              <div
                key={i}
                style={barCol}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                {hover === i && <span style={tooltip}>{fmtCLP(d.ventas * (h / 100) * 0.4)}</span>}
                <div
                  className="md-bar"
                  style={{
                    ...bar,
                    height: `${h}%`,
                    background: hover === i ? C.amber : 'rgba(217,154,53,.55)',
                    animationDelay: `${i * 55}ms`,
                  }}
                />
                <span style={axisLabel}>{d.ejes[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Metric({ icono, tint, label, valor, delta, deltaColor }) {
  return (
    <div style={metricCard} className="md-metric">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ ...iconWrap, background: tint }}>{icono}</span>
        <span style={{ ...deltaChip, color: deltaColor, background: `${deltaColor}22` }}>{delta}</span>
      </div>
      <p style={metricValue}>{valor}</p>
      <p style={metricLabel}>{label}</p>
    </div>
  )
}

/* ---------- estilos ---------- */

const wrap = {
  width: '100%',
  maxWidth: 620,
  background: C.navyDeep,
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,.07)',
  boxShadow: '0 20px 45px -22px rgba(0,0,0,.7)',
  overflow: 'hidden',
  fontFamily: 'Assistant, system-ui, sans-serif',
}

const chrome = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '9px 14px',
  background: 'rgba(255,255,255,.03)',
  borderBottom: `1px solid ${C.line}`,
}

const dot = (bg) => ({ width: 9, height: 9, borderRadius: '50%', background: bg, display: 'block' })

const urlBar = {
  flex: 1,
  fontSize: 10.5,
  color: C.dim,
  background: 'rgba(255,255,255,.05)',
  borderRadius: 999,
  padding: '3px 12px',
  fontFamily: 'ui-monospace, monospace',
}

const toggle = { display: 'flex', gap: 2, background: 'rgba(255,255,255,.06)', borderRadius: 999, padding: 2 }

const toggleBtn = (act) => ({
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 9.5,
  fontWeight: 700,
  padding: '3px 9px',
  borderRadius: 999,
  color: act ? C.navy : C.dim,
  background: act ? C.amber : 'transparent',
  transition: 'background .18s, color .18s',
})

const h4 = { margin: 0, fontSize: 15, fontWeight: 700, color: '#fff' }
const sub = { margin: '2px 0 0', fontSize: 10.5, color: C.dim }

const metricRow = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 10 }

const metricCard = {
  background: C.surface,
  border: `1px solid ${C.line}`,
  borderRadius: 10,
  padding: '10px 11px',
  transition: 'transform .2s, border-color .2s',
}

const iconWrap = {
  width: 24,
  height: 24,
  borderRadius: 7,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const deltaChip = {
  fontSize: 8.5,
  fontWeight: 800,
  padding: '2px 6px',
  borderRadius: 999,
  letterSpacing: '.02em',
}

const metricValue = { margin: '9px 0 0', fontSize: 20, fontWeight: 800, color: '#fff', lineHeight: 1 }

const metricLabel = {
  margin: '4px 0 0',
  fontSize: 9,
  fontWeight: 700,
  letterSpacing: '.1em',
  textTransform: 'uppercase',
  color: C.dim,
}

const chartCard = {
  background: C.surface,
  border: `1px solid ${C.line}`,
  borderRadius: 10,
  padding: '11px 12px 8px',
}

const chartHead = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }

const chartTitle = { fontSize: 11, fontWeight: 700, color: '#fff' }

const chartBadge = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  fontSize: 9,
  fontWeight: 700,
  color: C.teal,
  background: 'rgba(42,194,151,.12)',
  padding: '3px 8px',
  borderRadius: 999,
}

const chartArea = {
  display: 'flex',
  alignItems: 'flex-end',
  gap: 6,
  height: 86,
  paddingBottom: 2,
}

const barCol = {
  position: 'relative',
  flex: 1,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'center',
  cursor: 'pointer',
}

const bar = {
  width: '100%',
  borderRadius: '4px 4px 2px 2px',
  transformOrigin: 'bottom',
  animation: 'mdGrow .6s cubic-bezier(.22,1,.36,1) backwards',
  transition: 'background .18s',
}

const axisLabel = { fontSize: 8, color: C.dim, marginTop: 5, height: 10 }

const tooltip = {
  position: 'absolute',
  bottom: '100%',
  marginBottom: 4,
  fontSize: 9,
  fontWeight: 700,
  color: C.navy,
  background: C.amber,
  padding: '2px 7px',
  borderRadius: 5,
  whiteSpace: 'nowrap',
}

const css = `
@keyframes mdGrow { from { transform: scaleY(0) } to { transform: scaleY(1) } }
.md-metric:hover { transform: translateY(-2px); border-color: rgba(217,154,53,.4); }
.md-toggle:hover { color: #fff; }
@media (prefers-reduced-motion: reduce) {
  .md-bar { animation: none !important; }
}
`