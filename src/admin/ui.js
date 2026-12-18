// Utilidades y estilos compartidos del panel
export const ESTADOS = [
  ['nuevo', 'Nuevo', 'bg-yellow-100 text-yellow-800'],
  ['contactado', 'Contactado', 'bg-sky-100 text-sky-800'],
  ['reunion', 'Conversación', 'bg-indigo-100 text-indigo-800'],
  ['propuesta', 'Propuesta', 'bg-violet-100 text-violet-800'],
  ['ganado', 'Ganado', 'bg-emerald-100 text-emerald-800'],
  ['perdido', 'Perdido', 'bg-gray-200 text-gray-600'],
]

// Fecha local de Chile (no UTC), en formato AAAA-MM-DD
export const isoLocal = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'America/Santiago' })
export const today = () => isoLocal()
export const addDays = (iso, n) => {
  const d = new Date(`${iso}T12:00:00`)
  d.setDate(d.getDate() + n)
  return d.toLocaleDateString('sv-SE')
}
export const daysUntil = (d) => (d ? Math.round((new Date(`${d.slice(0, 10)}T12:00:00`) - new Date(`${today()}T12:00:00`)) / 86400000) : null)
// Las fechas sin hora (2026-12-30) se leen a mediodía para que la zona horaria no reste un día
export const fmtDate = (d) => (d ? new Date(d.length === 10 ? `${d}T12:00:00` : d).toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }) : '—')
export const fmtLong = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })

export const input = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600'
export const btn = 'inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition disabled:opacity-50'
export const card = 'rounded-xl border border-gray-200 bg-white shadow-sm'
