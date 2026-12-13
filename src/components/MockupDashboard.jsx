import React from 'react'
import { TrendingUp } from 'lucide-react'
import useInView from './useInView'
import { useLang } from '../i18n'

// Ilustración: panel de ventas de un negocio ficticio (datos de ejemplo).
const DAYS = [42, 38, 51, 47, 60, 72, 66, 58, 63, 79, 85, 74, 88, 96]
const W = 320, H = 110
const max = Math.max(...DAYS)
const pts = DAYS.map((v, i) => [(i / (DAYS.length - 1)) * W, H - (v / max) * (H - 12)])
const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
const area = `${line} L${W},${H} L0,${H} Z`

const TOP = [92, 71, 64, 38]

const MockupDashboard = () => {
  const { t } = useLang()
  const D = t.mock.dash
  const [ref, visible] = useInView()
  return (
    <div ref={ref} className="w-full max-w-[520px] rounded-xl overflow-hidden bg-white ring-1 ring-gray-200 shadow-lift select-none dark:ring-white/10" aria-hidden="true">
      <div className="flex items-center gap-1.5 px-3 h-8 bg-gray-100 border-b border-gray-200">
        <span className="w-2 h-2 rounded-full bg-gray-300" /><span className="w-2 h-2 rounded-full bg-gray-300" /><span className="w-2 h-2 rounded-full bg-gray-300" />
        <span className="ml-2 text-[10px] text-gray-500">{D.bar}</span>
      </div>
      <div className="p-4 text-[11px] text-gray-600">
        <div className="grid grid-cols-3 gap-2">
          {D.kpis.map(([l, v, d]) => (
            <div key={l} className="rounded-lg bg-gray-50 ring-1 ring-gray-200 p-2.5">
              <p className="text-[10px] text-gray-500 truncate">{l}</p>
              <p className="font-heading font-bold text-[15px] text-ink tabular-nums mt-0.5">{v}</p>
              <p className="text-[10px] font-semibold text-teal flex items-center gap-0.5"><TrendingUp size={10} /> {d}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg ring-1 ring-gray-200 p-3">
          <p className="font-semibold text-ink mb-2">{D.daily}</p>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id="mdArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0E7C74" stopOpacity=".22" />
                <stop offset="100%" stopColor="#0E7C74" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#E1E6EB" strokeWidth="1" />)}
            <path d={area} fill="url(#mdArea)" style={{ opacity: visible ? 1 : 0, transition: 'opacity .8s .9s' }} />
            <path d={line} fill="none" stroke="#0E7C74" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"
              pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: visible ? 0 : 1, transition: 'stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)' }} />
            <circle cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="4" fill="#F0A81E" stroke="#fff" strokeWidth="2"
              style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s 1.5s' }} />
          </svg>
        </div>

        <div className="mt-3 rounded-lg ring-1 ring-gray-200 p-3">
          <p className="font-semibold text-ink mb-2">{D.top}</p>
          <div className="space-y-1.5">
            {TOP.map((v, i) => { const n = D.items[i]; return (
              <div key={n} className="flex items-center gap-2">
                <span className="w-24 truncate">{n}</span>
                <span className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                  <span className="block h-full rounded-full bg-navy"
                    style={{ width: visible ? `${v}%` : '0%', transition: `width 1s cubic-bezier(.2,.7,.2,1) ${0.3 + i * 0.12}s`, opacity: 1 - i * 0.18 }} />
                </span>
                <span className="w-7 text-right tabular-nums text-ink font-semibold">{v}</span>
              </div>
            )})}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MockupDashboard
