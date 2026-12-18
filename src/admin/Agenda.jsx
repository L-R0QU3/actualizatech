import React, { useMemo, useState } from 'react'
import {
  ChevronLeft, ChevronRight, Plus, Trash2, CalendarPlus, Download, Check, Clock, AlertTriangle,
  CalendarClock, ListTodo, Globe, BellRing, X, Pencil,
} from 'lucide-react'
import { ESTADOS, today, addDays, daysUntil, fmtDate, fmtLong, input, btn, card } from './ui'
import { toWaNumber, waLink } from './templates'

// ============================================================
// CATÁLOGOS
// ============================================================
export const TIPOS = [
  ['tarea', 'Tarea', 'bg-teal-600', 'bg-teal-50 text-teal-800'],
  ['reunion', 'Conversación', 'bg-indigo-500', 'bg-indigo-50 text-indigo-800'],
  ['entrega', 'Entrega', 'bg-[#F0A81E]', 'bg-amber-50 text-amber-800'],
  ['seguimiento', 'Seguimiento', 'bg-sky-500', 'bg-sky-50 text-sky-800'],
  ['recordatorio', 'Recordatorio', 'bg-gray-400', 'bg-gray-100 text-gray-700'],
]
const PRIORIDADES = [['alta', 'Alta', 'text-red-700'], ['media', 'Media', 'text-gray-700'], ['baja', 'Baja', 'text-gray-500']]
const ESTADOS_TAREA = [['pendiente', 'Pendiente'], ['en curso', 'En curso'], ['hecho', 'Hecho']]
const tipo = (k) => TIPOS.find((t) => t[0] === k) || TIPOS[0]
const DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom']
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const activo = (l) => !['ganado', 'perdido'].includes(l.estado)

// ============================================================
// GOOGLE CALENDAR Y .ICS (sin permisos ni API)
// ============================================================
const compact = (iso) => iso.replace(/-/g, '')
const finDe = (fecha, hora, min) => {
  const d = new Date(`${fecha}T${hora}:00`)
  d.setMinutes(d.getMinutes() + (min || 60))
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`
}
const rango = (ev) => (ev.hora
  ? [`${compact(ev.fecha)}T${ev.hora.replace(':', '')}00`, finDe(ev.fecha, ev.hora, ev.duracion)]
  : [compact(ev.fecha), compact(addDays(ev.fecha, 1))])

export const gcalLink = (ev) => {
  const [ini, fin] = rango(ev)
  const q = new URLSearchParams({ action: 'TEMPLATE', text: ev.titulo, dates: `${ini}/${fin}`, details: ev.detalle || '', ctz: 'America/Santiago' })
  return `https://calendar.google.com/calendar/render?${q}`
}

const escIcs = (s = '') => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (m) => `\\${m}`)
export function descargarIcs(eventos, nombre = 'actualizatech-agenda.ics') {
  const sello = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Actualizatech//Panel//ES', 'CALSCALE:GREGORIAN']
  for (const ev of eventos) {
    const [ini, fin] = rango(ev)
    lineas.push(
      'BEGIN:VEVENT',
      `UID:${ev.key}@actualizatech`,
      `DTSTAMP:${sello}`,
      ev.hora ? `DTSTART;TZID=America/Santiago:${ini}` : `DTSTART;VALUE=DATE:${ini}`,
      ev.hora ? `DTEND;TZID=America/Santiago:${fin}` : `DTEND;VALUE=DATE:${fin}`,
      `SUMMARY:${escIcs(ev.titulo)}`,
      `DESCRIPTION:${escIcs(ev.detalle || '')}`,
      'END:VEVENT',
    )
  }
  lineas.push('END:VCALENDAR')
  const url = URL.createObjectURL(new Blob([lineas.join('\r\n')], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: nombre })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Une tareas, seguimientos de prospectos y vencimientos de dominio en una sola lista de eventos
function construirEventos({ tareas, leads, sitios }) {
  const ev = []
  for (const t of tareas.rows) {
    const [, label] = tipo(t.tipo)
    ev.push({ key: `t-${t.id}`, kind: 'tarea', fecha: t.fecha, hora: t.hora, duracion: t.duracion_min, titulo: t.titulo, detalle: t.notas || label, tipo: t.tipo, estado: t.estado, prioridad: t.prioridad, ref: t })
  }
  for (const l of leads.rows.filter((x) => activo(x) && x.proximo_contacto)) {
    ev.push({ key: `l-${l.id}`, kind: 'seguimiento', fecha: l.proximo_contacto, titulo: `Seguimiento: ${l.nombre}${l.negocio ? ` (${l.negocio})` : ''}`, detalle: `${l.contacto || ''}${l.notas ? `\n${l.notas}` : ''}`, tipo: 'seguimiento', ref: l })
  }
  for (const s of sitios.rows.filter((x) => x.dominio_vence)) {
    ev.push({ key: `s-${s.id}`, kind: 'dominio', fecha: s.dominio_vence, titulo: `Vence dominio: ${s.nombre}`, detalle: s.url, tipo: 'recordatorio', ref: s })
  }
  return ev.sort((a, b) => (a.fecha + (a.hora || '00:00')).localeCompare(b.fecha + (b.hora || '00:00')))
}

// ============================================================
// SEGUIMIENTOS
// ============================================================
const Grupo = ({ titulo, icono: Icono, tono, items, vacio, children }) => (
  <section className={`${card} p-5`}>
    <h2 className={`flex items-center gap-2 text-lg font-bold ${tono}`}><Icono size={18} /> {titulo} <span className="text-sm font-semibold text-gray-400">{items.length}</span></h2>
    {items.length === 0 ? <p className="mt-3 text-sm text-gray-500">{vacio}</p> : <ul className="mt-3 divide-y divide-gray-100">{items.map(children)}</ul>}
  </section>
)

export const Seguimientos = ({ leads }) => {
  const hoy = today()
  const activos = leads.rows.filter(activo)
  const conFecha = activos.filter((l) => l.proximo_contacto).sort((a, b) => a.proximo_contacto.localeCompare(b.proximo_contacto))
  const vencidos = conFecha.filter((l) => l.proximo_contacto < hoy)
  const deHoy = conFecha.filter((l) => l.proximo_contacto === hoy)
  const semana = conFecha.filter((l) => l.proximo_contacto > hoy && l.proximo_contacto <= addDays(hoy, 7))
  const despues = conFecha.filter((l) => l.proximo_contacto > addDays(hoy, 7))
  const sinFecha = activos.filter((l) => !l.proximo_contacto)

  const posponer = (l, dias) => leads.update(l.id, { proximo_contacto: addDays(hoy, dias), estado: l.estado === 'nuevo' ? 'contactado' : l.estado })

  const Fila = (l) => {
    const d = daysUntil(l.proximo_contacto)
    const numero = toWaNumber(l.contacto)
    const ev = { key: `l-${l.id}`, fecha: l.proximo_contacto || hoy, titulo: `Seguimiento: ${l.nombre}`, detalle: l.contacto }
    return (
      <li key={l.id} className="py-3 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{l.nombre}{l.negocio && <span className="font-normal text-gray-500"> · {l.negocio}</span>}</p>
          <p className="text-xs text-gray-500">
            {ESTADOS.find(([k]) => k === l.estado)?.[1]} · {l.origen}
            {d !== null && (d < 0 ? <span className="text-red-600 font-semibold"> · atrasado {-d} {d === -1 ? 'día' : 'días'}</span> : d === 0 ? ' · hoy' : ` · ${fmtDate(l.proximo_contacto)}`)}
          </p>
          {l.notas && <p className="mt-1 text-sm text-gray-600 line-clamp-2">{l.notas}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {numero && <a href={waLink(numero, '')} target="_blank" rel="noopener noreferrer" className={`${btn} bg-emerald-50 text-emerald-800 hover:bg-emerald-100`}>WhatsApp</a>}
          <button onClick={() => posponer(l, 3)} className={`${btn} border border-gray-300 text-gray-700 hover:bg-gray-50`} title="Marcar contactado y volver a escribir en 3 días">Hecho · +3 días</button>
          <button onClick={() => posponer(l, 7)} className={`${btn} border border-gray-300 text-gray-700 hover:bg-gray-50`}>+7 días</button>
          <input type="date" className={`${input} !w-auto !py-1.5`} value={l.proximo_contacto || ''} onChange={(e) => leads.update(l.id, { proximo_contacto: e.target.value || null })} aria-label={`Próximo contacto de ${l.nombre}`} />
          {l.proximo_contacto && <a href={gcalLink(ev)} target="_blank" rel="noopener noreferrer" className={`${btn} text-gray-500 hover:text-gray-900`} title="Agregar a Google Calendar"><CalendarPlus size={16} /></a>}
        </div>
      </li>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">Prospectos activos con fecha de próximo contacto. «Hecho · +3 días» lo marca como contactado y agenda el siguiente.</p>
        <button onClick={() => descargarIcs(conFecha.map((l) => ({ key: `l-${l.id}`, fecha: l.proximo_contacto, titulo: `Seguimiento: ${l.nombre}`, detalle: l.contacto })), 'seguimientos.ics')}
          className={`${btn} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50`} disabled={!conFecha.length}><Download size={15} /> Exportar a calendario (.ics)</button>
      </div>
      <Grupo titulo="Atrasados" icono={AlertTriangle} tono="text-red-700" items={vencidos} vacio="Ningún seguimiento atrasado.">{Fila}</Grupo>
      <Grupo titulo="Hoy" icono={BellRing} tono="text-[#0C2740]" items={deHoy} vacio="Nada agendado para hoy.">{Fila}</Grupo>
      <Grupo titulo="Próximos 7 días" icono={CalendarClock} tono="text-gray-900" items={semana} vacio="Nada en los próximos 7 días.">{Fila}</Grupo>
      {despues.length > 0 && <Grupo titulo="Más adelante" icono={CalendarClock} tono="text-gray-700" items={despues}>{Fila}</Grupo>}
      <Grupo titulo="Sin seguimiento agendado" icono={Clock} tono="text-gray-700" items={sinFecha} vacio="Todos los prospectos activos tienen fecha.">{Fila}</Grupo>
    </div>
  )
}

// ============================================================
// FORMULARIO DE TAREA
// ============================================================
const vacia = (fecha) => ({ titulo: '', fecha, hora: '', duracion_min: 60, tipo: 'tarea', prioridad: 'media', estado: 'pendiente', notas: '', lead_id: '', cliente_id: '' })

const FormTarea = ({ inicial, leads, clientes, onSave, onCancel }) => {
  const [f, setF] = useState(inicial)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const guardar = async (e) => {
    e.preventDefault()
    const datos = { ...f, hora: f.hora || null, lead_id: f.lead_id || null, cliente_id: f.cliente_id || null, duracion_min: Number(f.duracion_min) || 60 }
    delete datos.id; delete datos.created_at
    if (await onSave(datos)) onCancel()
  }
  return (
    <form onSubmit={guardar} className="space-y-3">
      <div>
        <label className="text-xs font-semibold text-gray-600" htmlFor="t-titulo">Qué hay que hacer</label>
        <input id="t-titulo" className={input} required maxLength={160} value={f.titulo} onChange={set('titulo')} placeholder="Ej.: Enviar propuesta a Clínica Sonrisa" autoFocus />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-fecha">Fecha</label><input id="t-fecha" type="date" required className={input} value={f.fecha} onChange={set('fecha')} /></div>
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-hora">Hora (opcional)</label><input id="t-hora" type="time" className={input} value={f.hora || ''} onChange={set('hora')} /></div>
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-tipo">Tipo</label>
          <select id="t-tipo" className={input} value={f.tipo} onChange={set('tipo')}>{TIPOS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-prio">Prioridad</label>
          <select id="t-prio" className={input} value={f.prioridad} onChange={set('prioridad')}>{PRIORIDADES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
        {f.hora && <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-dur">Duración (min)</label><input id="t-dur" type="number" min="15" step="15" className={input} value={f.duracion_min} onChange={set('duracion_min')} /></div>}
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-estado">Estado</label>
          <select id="t-estado" className={input} value={f.estado} onChange={set('estado')}>{ESTADOS_TAREA.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-lead">Prospecto (opcional)</label>
          <select id="t-lead" className={input} value={f.lead_id || ''} onChange={set('lead_id')}><option value="">—</option>{leads.rows.filter(activo).map((l) => <option key={l.id} value={l.id}>{l.nombre}{l.negocio ? ` · ${l.negocio}` : ''}</option>)}</select></div>
        <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-cli">Cliente (opcional)</label>
          <select id="t-cli" className={input} value={f.cliente_id || ''} onChange={set('cliente_id')}><option value="">—</option>{clientes.rows.map((c) => <option key={c.id} value={c.id}>{c.nombre}{c.negocio ? ` · ${c.negocio}` : ''}</option>)}</select></div>
      </div>
      <div><label className="text-xs font-semibold text-gray-600" htmlFor="t-notas">Notas</label><textarea id="t-notas" rows="3" className={input} value={f.notas || ''} onChange={set('notas')} /></div>
      <div className="flex gap-2">
        <button className={`${btn} bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}>{inicial.id ? 'Guardar cambios' : 'Agregar tarea'}</button>
        <button type="button" onClick={onCancel} className={`${btn} border border-gray-300 text-gray-700 hover:bg-gray-50`}>Cancelar</button>
      </div>
    </form>
  )
}

// ============================================================
// ITEM DE LA AGENDA
// ============================================================
const ItemEvento = ({ ev, tareas, onEdit, compacto }) => {
  const [, label, , pill] = tipo(ev.tipo)
  const hecho = ev.kind === 'tarea' && ev.estado === 'hecho'
  return (
    <li className="py-2.5 flex items-start gap-3">
      {ev.kind === 'tarea' ? (
        <button onClick={() => tareas.update(ev.ref.id, { estado: hecho ? 'pendiente' : 'hecho' })}
          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border ${hecho ? 'border-teal-600 bg-teal-600 text-white' : 'border-gray-300 hover:border-teal-600'}`}
          aria-label={hecho ? 'Marcar como pendiente' : 'Marcar como hecha'}>{hecho && <Check size={14} />}</button>
      ) : (
        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center text-gray-400">{ev.kind === 'dominio' ? <Globe size={15} /> : <BellRing size={15} />}</span>
      )}
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium ${hecho ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{ev.titulo}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
          {!compacto && <span>{fmtDate(ev.fecha)}</span>}
          {ev.hora && <span>{ev.hora}</span>}
          <span className={`rounded-full px-2 py-0.5 font-semibold ${pill}`}>{ev.kind === 'dominio' ? 'Dominio' : label}</span>
          {ev.prioridad === 'alta' && !hecho && <span className="font-semibold text-red-700">Prioridad alta</span>}
          {ev.kind === 'tarea' && ev.estado === 'en curso' && <span className="font-semibold text-sky-700">En curso</span>}
        </p>
        {ev.kind === 'tarea' && ev.ref.notas && !compacto && <p className="mt-1 text-sm text-gray-600 whitespace-pre-line">{ev.ref.notas}</p>}
      </div>
      <div className="flex shrink-0 items-center">
        <a href={gcalLink(ev)} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-gray-900" title="Agregar a Google Calendar" aria-label={`Agregar «${ev.titulo}» a Google Calendar`}><CalendarPlus size={16} /></a>
        {ev.kind === 'tarea' && <>
          <button onClick={() => onEdit(ev.ref)} className="p-1.5 text-gray-400 hover:text-gray-900" aria-label={`Editar «${ev.titulo}»`}><Pencil size={15} /></button>
          <button onClick={() => tareas.remove(ev.ref.id)} className="p-1.5 text-gray-400 hover:text-red-600" aria-label={`Eliminar «${ev.titulo}»`}><Trash2 size={15} /></button>
        </>}
      </div>
    </li>
  )
}

// ============================================================
// CALENDARIO Y TAREAS
// ============================================================
export const Agenda = ({ tareas, leads, clientes, sitios }) => {
  const hoy = today()
  const [mes, setMes] = useState(hoy.slice(0, 7))
  const [dia, setDia] = useState(hoy)
  const [vista, setVista] = useState('calendario')
  const [filtro, setFiltro] = useState('pendientes')
  const [editando, setEditando] = useState(null)

  const eventos = useMemo(() => construirEventos({ tareas, leads, sitios }), [tareas.rows, leads.rows, sitios.rows])
  const porDia = useMemo(() => {
    const m = new Map()
    for (const ev of eventos) { if (!m.has(ev.fecha)) m.set(ev.fecha, []); m.get(ev.fecha).push(ev) }
    return m
  }, [eventos])

  // Cuadrícula del mes, semanas de lunes a domingo
  const celdas = useMemo(() => {
    const primero = new Date(`${mes}-01T12:00:00`)
    const desfase = (primero.getDay() + 6) % 7
    const inicio = addDays(`${mes}-01`, -desfase)
    return Array.from({ length: 42 }, (_, i) => addDays(inicio, i))
  }, [mes])
  const moverMes = (n) => {
    const d = new Date(`${mes}-01T12:00:00`); d.setMonth(d.getMonth() + n)
    setMes(d.toLocaleDateString('sv-SE').slice(0, 7))
  }
  const tituloMes = cap(new Date(`${mes}-01T12:00:00`).toLocaleDateString('es-CL', { month: 'long', year: 'numeric' }))

  const guardar = async (datos) => (editando?.id ? (await tareas.update(editando.id, datos), true) : !!(await tareas.insert(datos)))

  const lista = useMemo(() => {
    const t = eventos.filter((e) => e.kind === 'tarea')
    if (filtro === 'pendientes') return t.filter((e) => e.estado !== 'hecho')
    if (filtro === 'hechas') return t.filter((e) => e.estado === 'hecho').reverse()
    return t
  }, [eventos, filtro])
  const atrasadas = lista.filter((e) => e.estado !== 'hecho' && e.fecha < hoy).length

  const delDia = porDia.get(dia) || []
  const proximos = eventos.filter((e) => e.fecha >= hoy && !(e.kind === 'tarea' && e.estado === 'hecho'))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-gray-300 bg-white p-1">
          {[['calendario', 'Calendario', CalendarClock], ['lista', 'Lista de tareas', ListTodo]].map(([k, l, I]) => (
            <button key={k} onClick={() => setVista(k)} className={`${btn} !py-1.5 ${vista === k ? 'bg-[#0C2740] text-white' : 'text-gray-600 hover:text-gray-900'}`}><I size={15} /> {l}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => descargarIcs(proximos)} disabled={!proximos.length} className={`${btn} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50`}><Download size={15} /> Exportar (.ics)</button>
          <button onClick={() => setEditando(vacia(vista === 'calendario' ? dia : hoy))} className={`${btn} bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}><Plus size={16} /> Nueva tarea</button>
        </div>
      </div>

      {editando && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label={editando.id ? 'Editar tarea' : 'Nueva tarea'}
          onKeyDown={(e) => e.key === 'Escape' && setEditando(null)}>
          <div className={`${card} w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">{editando.id ? 'Editar tarea' : 'Nueva tarea'}</h2>
              <button onClick={() => setEditando(null)} className="p-1 text-gray-400 hover:text-gray-900" aria-label="Cerrar"><X size={18} /></button>
            </div>
            <FormTarea inicial={editando} leads={leads} clientes={clientes} onSave={guardar} onCancel={() => setEditando(null)} />
          </div>
        </div>
      )}

      {vista === 'calendario' ? (
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <section className={`${card} p-4 sm:p-5`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">{tituloMes}</h2>
              <div className="flex items-center gap-1">
                <button onClick={() => moverMes(-1)} className="p-2 text-gray-500 hover:text-gray-900" aria-label="Mes anterior"><ChevronLeft size={18} /></button>
                <button onClick={() => { setMes(hoy.slice(0, 7)); setDia(hoy) }} className={`${btn} !py-1 text-gray-700 hover:bg-gray-100`}>Hoy</button>
                <button onClick={() => moverMes(1)} className="p-2 text-gray-500 hover:text-gray-900" aria-label="Mes siguiente"><ChevronRight size={18} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center text-xs font-semibold text-gray-500">{DIAS.map((d) => <div key={d} className="pb-2">{d}</div>)}</div>
            <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200">
              {celdas.map((f) => {
                const evs = porDia.get(f) || []
                const fuera = f.slice(0, 7) !== mes
                const sel = f === dia
                return (
                  <button key={f} onClick={() => setDia(f)} aria-pressed={sel} aria-label={`${fmtLong(f)}: ${evs.length} ${evs.length === 1 ? 'evento' : 'eventos'}`}
                    className={`min-h-[72px] sm:min-h-[92px] p-1.5 text-left align-top transition ${sel ? 'bg-teal-50 ring-2 ring-inset ring-teal-600' : 'bg-white hover:bg-gray-50'} ${fuera ? 'text-gray-300' : 'text-gray-900'}`}>
                    <span className={`inline-grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${f === hoy ? 'bg-[#0C2740] text-white' : ''}`}>{Number(f.slice(8))}</span>
                    <div className="mt-1 space-y-0.5">
                      {evs.slice(0, 2).map((ev) => (
                        <p key={ev.key} className={`hidden sm:flex items-center gap-1 truncate text-[11px] leading-tight ${ev.estado === 'hecho' ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tipo(ev.tipo)[2]}`} />{ev.hora ? `${ev.hora} ` : ''}{ev.titulo}
                        </p>
                      ))}
                      <div className="flex gap-0.5 sm:hidden">{evs.slice(0, 4).map((ev) => <span key={ev.key} className={`h-1.5 w-1.5 rounded-full ${tipo(ev.tipo)[2]}`} />)}</div>
                      {evs.length > 2 && <p className="hidden sm:block text-[11px] font-semibold text-gray-500">+{evs.length - 2} más</p>}
                    </div>
                  </button>
                )
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
              {TIPOS.map(([k, l, dot]) => <span key={k} className="inline-flex items-center gap-1"><span className={`h-2 w-2 rounded-full ${dot}`} />{l}</span>)}
            </div>
          </section>

          <section className={`${card} p-5`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-gray-900">{dia === hoy ? 'Hoy' : cap(fmtLong(dia))}</h2>
              <button onClick={() => setEditando(vacia(dia))} className={`${btn} !py-1 text-teal-700 hover:bg-teal-50`}><Plus size={15} /> Agregar</button>
            </div>
            {delDia.length === 0
              ? <p className="mt-3 text-sm text-gray-500">Nada agendado este día.</p>
              : <ul className="mt-2 divide-y divide-gray-100">{delDia.map((ev) => <ItemEvento key={ev.key} ev={ev} tareas={tareas} onEdit={setEditando} compacto />)}</ul>}
          </section>
        </div>
      ) : (
        <section className={`${card} p-5`}>
          <div className="flex flex-wrap items-center gap-2">
            {[['pendientes', 'Pendientes'], ['hechas', 'Hechas'], ['todas', 'Todas']].map(([k, l]) => (
              <button key={k} onClick={() => setFiltro(k)} className={`rounded-full px-3 py-1 text-sm font-semibold ${filtro === k ? 'bg-[#0C2740] text-white' : 'border border-gray-300 bg-white text-gray-700'}`}>{l}</button>
            ))}
            {atrasadas > 0 && <span className="ml-auto text-sm font-semibold text-red-700">{atrasadas} {atrasadas === 1 ? 'atrasada' : 'atrasadas'}</span>}
          </div>
          {lista.length === 0
            ? <p className="mt-4 text-sm text-gray-500">{filtro === 'pendientes' ? 'No tienes tareas pendientes.' : 'No hay tareas en esta vista.'}</p>
            : <ul className="mt-3 divide-y divide-gray-100">{lista.map((ev) => <ItemEvento key={ev.key} ev={ev} tareas={tareas} onEdit={setEditando} />)}</ul>}
        </section>
      )}
    </div>
  )
}
