import React, { useEffect, useMemo, useState, useCallback } from 'react'
import {
  LayoutDashboard, Inbox, Users, Globe, LogOut, CalendarDays, BellRing, Plus, RefreshCw, Trash2,
  CheckCircle2, XCircle, AlertTriangle, CalendarClock, ExternalLink, UserPlus,
} from 'lucide-react'
import { api, SinSesion } from '../lib/api'
import { TEMPLATES, toWaNumber, fill, waLink } from './templates'
import { clp } from '../config'
import { ESTADOS, today, daysUntil, fmtDate, input, btn, card } from './ui'
import { Seguimientos, Agenda } from './Agenda'

// ============================================================
// UTILIDADES
// ============================================================
const ORIGENES = ['Google Maps', 'Instagram', 'Facebook', 'TikTok', 'Referido', 'Visita presencial', 'Workana / Upwork', 'Otro']

// Si la sesión vence en medio del trabajo, el panel vuelve al login
const SesionCtx = React.createContext(() => {})

// Hook genérico para leer y escribir una tabla de D1 a través de /api/admin/datos
function useTable(table) {
  const salir = React.useContext(SesionCtx)
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const call = useCallback(async (ruta, opts) => {
    try { return await api(ruta, opts) }
    catch (e) { if (e instanceof SinSesion) salir(); throw e }
  }, [salir])

  const reload = useCallback(async () => {
    setLoading(true)
    try { setRows(await call(`admin/datos/${table}`)); setError(null) }
    catch (e) { if (!(e instanceof SinSesion)) setError(e.message) }
    setLoading(false)
  }, [table, call])

  useEffect(() => { reload() }, [reload])

  const insert = async (values) => {
    try {
      const data = await call(`admin/datos/${table}`, { metodo: 'POST', datos: values })
      setRows((r) => [data, ...r])
      return data
    } catch (e) { if (!(e instanceof SinSesion)) alert(`No se pudo guardar: ${e.message}`); return null }
  }
  const update = async (id, values) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...values } : x)))
    try { await call(`admin/datos/${table}/${id}`, { metodo: 'PUT', datos: values }) }
    catch (e) { if (!(e instanceof SinSesion)) { alert(`No se pudo actualizar: ${e.message}`); reload() } }
  }
  const remove = async (id) => {
    if (!window.confirm('¿Eliminar este registro? No se puede deshacer.')) return
    try { await call(`admin/datos/${table}/${id}`, { metodo: 'DELETE' }); setRows((r) => r.filter((x) => x.id !== id)) }
    catch (e) { if (!(e instanceof SinSesion)) alert(`No se pudo eliminar: ${e.message}`) }
  }
  return { rows, loading, error, reload, insert, update, remove }
}

// Revisa desde Cloudflare si una URL responde y con qué código (para alertas 24/7 usa UptimeRobot)
async function checkUrl(url) {
  try { return (await api('admin/revisar', { metodo: 'POST', datos: { url } })).estado }
  catch { return 'sin respuesta' }
}

// ============================================================
// PANTALLAS DE ACCESO
// ============================================================
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErr('')
    try {
      const { email: correo } = await api('admin/login', { metodo: 'POST', datos: { email, clave: password } })
      onLogin(correo)
    } catch (e2) { setErr(e2.message) }
    setBusy(false)
  }
  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-[#0C2740] to-[#0E7C74] p-6">
      <form onSubmit={submit} className={`${card} w-full max-w-sm p-8 space-y-4`}>
        <p className="text-2xl font-black text-gray-900">Actualiza<span className="text-[#F0A81E]">tech</span></p>
        <p className="text-sm text-gray-500 -mt-2">Panel de administración</p>
        <input className={input} type="email" placeholder="Correo" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" placeholder="Contraseña" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
        <button disabled={busy} className={`${btn} w-full bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}>{busy ? 'Entrando…' : 'Entrar'}</button>
        <a href="/" className="block text-center text-xs text-gray-400 hover:text-gray-600">Volver al sitio</a>
      </form>
    </div>
  )
}

// ============================================================
// COMPONENTES COMPARTIDOS
// ============================================================
const Stat = ({ label, value, hint, tone = 'text-gray-900' }) => (
  <div className={`${card} p-5`}>
    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</p>
    <p className={`mt-2 text-3xl font-bold ${tone}`}>{value}</p>
    {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
  </div>
)

const EstadoBadge = ({ estado }) => {
  const e = ESTADOS.find(([k]) => k === estado) || ESTADOS[0]
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${e[2]}`}>{e[1]}</span>
}

const WhatsAppMenu = ({ row, phone }) => {
  const number = toWaNumber(phone)
  if (!number) return <span className="text-xs text-gray-400">Sin número de WhatsApp</span>
  return (
    <select
      className={`${input} max-w-[230px] !py-1.5`}
      value=""
      onChange={(e) => {
        const t = TEMPLATES.find((x) => x.id === e.target.value)
        if (t) window.open(waLink(number, fill(t.text, row)), '_blank', 'noopener')
      }}
      aria-label="Enviar plantilla por WhatsApp"
    >
      <option value="">💬 Escribir por WhatsApp…</option>
      {TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
    </select>
  )
}

// ============================================================
// RESUMEN
// ============================================================
const Overview = ({ leads, clientes, sitios, tareas, go }) => {
  const pendientes = leads.rows.filter((l) => !['ganado', 'perdido'].includes(l.estado))
  const hoy = pendientes.filter((l) => l.estado === 'nuevo' || (l.proximo_contacto && l.proximo_contacto <= today()))
  const tareasHoy = tareas.rows.filter((t) => t.estado !== 'hecho' && t.fecha <= today()).sort((a, b) => (a.fecha + (a.hora || '')).localeCompare(b.fecha + (b.hora || '')))
  const mrr = clientes.rows.reduce((s, c) => s + (c.mantencion_mensual || 0), 0)
  const mesActual = today().slice(0, 7)
  const vendidoMes = clientes.rows.filter((c) => (c.fecha_inicio || '').startsWith(mesActual)).reduce((s, c) => s + (c.monto_proyecto || 0), 0)
  const caidos = sitios.rows.filter((s) => s.ultimo_estado === 'sin respuesta')
  const dominios = sitios.rows.filter((s) => { const d = daysUntil(s.dominio_vence); return d !== null && d <= 30 })
  const ganados = leads.rows.filter((l) => l.estado === 'ganado').length
  const conversion = leads.rows.length ? Math.round((ganados / leads.rows.length) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Por atender hoy" value={hoy.length + tareasHoy.length} hint="Prospectos, seguimientos y tareas de hoy o vencidas" tone={hoy.length + tareasHoy.length ? 'text-yellow-600' : 'text-gray-900'} />
        <Stat label="Vendido este mes" value={clp(vendidoMes)} hint="Proyectos con inicio este mes" />
        <Stat label="Ingreso mensual fijo" value={clp(mrr)} hint="Suma de soportes mensuales" tone="text-emerald-700" />
        <Stat label="Conversión" value={`${conversion}%`} hint={`${ganados} ganados de ${leads.rows.length} prospectos`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><CalendarClock size={18} /> Para hoy</h2>
            <button className="text-sm font-semibold text-teal-700" onClick={() => go('leads')}>Ver prospectos</button>
          </div>
          <ul className="mt-4 divide-y divide-gray-100">
            {hoy.length + tareasHoy.length === 0 && <li className="py-3 text-sm text-gray-500">Nada pendiente. Buen momento para prospectar 10 negocios nuevos.</li>}
            {tareasHoy.slice(0, 5).map((t) => (
              <li key={t.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-gray-900 truncate">{t.titulo}</p>
                  <p className="text-xs text-gray-500">Tarea · {t.fecha < today() ? `venció el ${fmtDate(t.fecha)}` : 'hoy'}{t.hora ? ` · ${t.hora}` : ''}</p>
                </div>
                <button className="text-xs font-semibold text-teal-700" onClick={() => go('agenda')}>Ver</button>
              </li>
            ))}
            {hoy.slice(0, 8).map((l) => (
              <li key={l.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-gray-900 truncate">{l.nombre}{l.negocio ? ` · ${l.negocio}` : ''}</p>
                  <p className="text-xs text-gray-500">{l.necesidad || l.origen} · {fmtDate(l.proximo_contacto || l.created_at)}</p>
                </div>
                <EstadoBadge estado={l.estado} />
              </li>
            ))}
          </ul>
        </div>

        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Globe size={18} /> Sitios</h2>
            <button className="text-sm font-semibold text-teal-700" onClick={() => go('sitios')}>Ver sitios</button>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 size={16} className="text-emerald-600" /> {sitios.rows.length} sitios registrados</li>
            <li className="flex items-center gap-2 text-gray-700"><XCircle size={16} className={caidos.length ? 'text-red-600' : 'text-gray-400'} /> {caidos.length} sin respuesta en la última revisión</li>
            <li className="flex items-center gap-2 text-gray-700"><AlertTriangle size={16} className={dominios.length ? 'text-yellow-600' : 'text-gray-400'} /> {dominios.length} dominios vencen en 30 días o menos</li>
          </ul>
          {dominios.map((s) => (
            <p key={s.id} className="mt-2 text-sm text-yellow-700">⚠ {s.nombre}: dominio vence el {fmtDate(s.dominio_vence)}</p>
          ))}
        </div>
      </div>

      <div className={`${card} p-5`}>
        <h2 className="text-lg font-bold text-gray-900">Embudo de ventas</h2>
        <div className="mt-4 grid grid-cols-3 md:grid-cols-6 gap-3">
          {ESTADOS.map(([k, label, cls]) => (
            <div key={k} className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">{leads.rows.filter((l) => l.estado === k).length}</p>
              <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================================
// PROSPECTOS Y CONSULTAS
// ============================================================
const NewLead = ({ onSave }) => {
  const blank = { nombre: '', negocio: '', contacto: '', origen: ORIGENES[0], necesidad: '', notas: '' }
  const [f, setF] = useState(blank)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <form
      className={`${card} p-5 grid md:grid-cols-6 gap-3 items-end`}
      onSubmit={async (e) => { e.preventDefault(); if (await onSave({ ...f, estado: 'nuevo' })) setF(blank) }}
    >
      <div className="md:col-span-2"><label className="text-xs font-semibold text-gray-600">Contacto / dueño</label><input className={input} required value={f.nombre} onChange={set('nombre')} /></div>
      <div className="md:col-span-2"><label className="text-xs font-semibold text-gray-600">Negocio</label><input className={input} value={f.negocio} onChange={set('negocio')} /></div>
      <div className="md:col-span-2"><label className="text-xs font-semibold text-gray-600">WhatsApp o correo</label><input className={input} required value={f.contacto} onChange={set('contacto')} /></div>
      <div className="md:col-span-2"><label className="text-xs font-semibold text-gray-600">Origen</label>
        <select className={input} value={f.origen} onChange={set('origen')}>{ORIGENES.map((o) => <option key={o}>{o}</option>)}</select></div>
      <div className="md:col-span-3"><label className="text-xs font-semibold text-gray-600">Problema detectado (para la mini-auditoría)</label><input className={input} value={f.notas} onChange={set('notas')} placeholder="Ej.: solo tiene Instagram, no aparece en Google" /></div>
      <button className={`${btn} bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}><Plus size={16} /> Agregar</button>
    </form>
  )
}

const Leads = ({ leads, clientes }) => {
  const [filter, setFilter] = useState('activos')
  const list = useMemo(() => {
    if (filter === 'activos') return leads.rows.filter((l) => !['ganado', 'perdido'].includes(l.estado))
    if (filter === 'todos') return leads.rows
    return leads.rows.filter((l) => l.estado === filter)
  }, [leads.rows, filter])

  const toClient = async (l) => {
    const c = await clientes.insert({ nombre: l.nombre, negocio: l.negocio, whatsapp: toWaNumber(l.contacto) || null, email: l.contacto?.includes('@') ? l.contacto : null, lead_id: l.id, plan: 'Landing' })
    if (c) { await leads.update(l.id, { estado: 'ganado' }); alert('Cliente creado. Complétalo en la pestaña Clientes.') }
  }

  return (
    <div className="space-y-5">
      <NewLead onSave={leads.insert} />
      <div className="flex flex-wrap gap-2">
        {[['activos', 'Activos'], ...ESTADOS.map(([k, l]) => [k, l]), ['todos', 'Todos']].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} className={`rounded-full px-3 py-1 text-sm font-semibold ${filter === k ? 'bg-[#0C2740] text-white' : 'bg-white border border-gray-300 text-gray-700'}`}>{l}</button>
        ))}
      </div>
      {list.length === 0 && <p className="text-gray-500 text-sm">No hay registros en esta vista.</p>}
      <div className="grid lg:grid-cols-2 gap-4">
        {list.map((l) => (
          <div key={l.id} className={`${card} p-5 space-y-3`}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold text-gray-900">{l.nombre}{l.negocio && <span className="font-normal text-gray-500"> · {l.negocio}</span>}</p>
                <p className="text-xs text-gray-500">{l.origen} · {fmtDate(l.created_at)} · {l.contacto}</p>
              </div>
              <EstadoBadge estado={l.estado} />
            </div>
            {(l.necesidad || l.mensaje) && <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3"><b>{l.necesidad}</b>{l.mensaje ? ` — ${l.mensaje}` : ''}</p>}
            <div className="grid sm:grid-cols-2 gap-3">
              <select className={input} value={l.estado} onChange={(e) => leads.update(l.id, { estado: e.target.value })} aria-label="Estado">
                {ESTADOS.map(([k, lab]) => <option key={k} value={k}>{lab}</option>)}
              </select>
              <input className={input} type="date" value={l.proximo_contacto || ''} onChange={(e) => leads.update(l.id, { proximo_contacto: e.target.value || null })} aria-label="Próximo contacto" title="Próximo contacto" />
            </div>
            <textarea className={input} rows="2" placeholder="Notas" defaultValue={l.notas || ''} onBlur={(e) => e.target.value !== (l.notas || '') && leads.update(l.id, { notas: e.target.value })} />
            <div className="flex flex-wrap items-center gap-2">
              <WhatsAppMenu row={l} phone={l.contacto} />
              {l.estado !== 'ganado' && <button onClick={() => toClient(l)} className={`${btn} bg-emerald-50 text-emerald-800 hover:bg-emerald-100`}><UserPlus size={15} /> Pasar a cliente</button>}
              <button onClick={() => leads.remove(l.id)} className={`${btn} text-gray-400 hover:text-red-600 ml-auto`} aria-label="Eliminar"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================================
// CLIENTES
// ============================================================
const Clients = ({ clientes }) => {
  const blank = { nombre: '', negocio: '', whatsapp: '', email: '', plan: 'Landing', monto_proyecto: '', mantencion_mensual: '' }
  const [f, setF] = useState(blank)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const total = clientes.rows.reduce((s, c) => s + (c.monto_proyecto || 0), 0)
  const mrr = clientes.rows.reduce((s, c) => s + (c.mantencion_mensual || 0), 0)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <Stat label="Clientes" value={clientes.rows.length} />
        <Stat label="Total vendido" value={clp(total)} />
        <Stat label="Ingreso mensual fijo" value={clp(mrr)} tone="text-emerald-700" />
      </div>
      <form className={`${card} p-5 grid md:grid-cols-4 gap-3 items-end`}
        onSubmit={async (e) => { e.preventDefault(); if (await clientes.insert({ ...f, monto_proyecto: Number(f.monto_proyecto) || 0, mantencion_mensual: Number(f.mantencion_mensual) || 0 })) setF(blank) }}>
        <div><label className="text-xs font-semibold text-gray-600">Nombre</label><input className={input} required value={f.nombre} onChange={set('nombre')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">Negocio</label><input className={input} value={f.negocio} onChange={set('negocio')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">WhatsApp</label><input className={input} value={f.whatsapp} onChange={set('whatsapp')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">Correo</label><input className={input} type="email" value={f.email} onChange={set('email')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">Plan</label><select className={input} value={f.plan} onChange={set('plan')}>{['Landing', 'Sitio Pro', 'Personalizado', 'Otro'].map((p) => <option key={p}>{p}</option>)}</select></div>
        <div><label className="text-xs font-semibold text-gray-600">Monto del proyecto</label><input className={input} type="number" min="0" value={f.monto_proyecto} onChange={set('monto_proyecto')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">Soporte mensual</label><input className={input} type="number" min="0" value={f.mantencion_mensual} onChange={set('mantencion_mensual')} /></div>
        <button className={`${btn} bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}><Plus size={16} /> Agregar cliente</button>
      </form>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
            <tr><th className="p-3">Cliente</th><th className="p-3">Plan</th><th className="p-3">Proyecto</th><th className="p-3">Soporte/mes</th><th className="p-3">Pago</th><th className="p-3">WhatsApp</th><th className="p-3"></th></tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {clientes.rows.length === 0 && <tr><td colSpan="7" className="p-4 text-gray-500">Aún no hay clientes. ¡El primero está cerca!</td></tr>}
            {clientes.rows.map((c) => (
              <tr key={c.id} className="align-middle">
                <td className="p-3"><p className="font-semibold text-gray-900">{c.nombre}</p><p className="text-xs text-gray-500">{c.negocio}</p></td>
                <td className="p-3">{c.plan}</td>
                <td className="p-3">{clp(c.monto_proyecto || 0)}</td>
                <td className="p-3"><input className={`${input} w-28`} type="number" min="0" defaultValue={c.mantencion_mensual || 0} onBlur={(e) => clientes.update(c.id, { mantencion_mensual: Number(e.target.value) || 0 })} /></td>
                <td className="p-3">
                  <select className={input} value={c.estado_pago} onChange={(e) => clientes.update(c.id, { estado_pago: e.target.value })}>
                    {['al día', 'pendiente', 'atrasado'].map((x) => <option key={x}>{x}</option>)}
                  </select>
                </td>
                <td className="p-3"><WhatsAppMenu row={c} phone={c.whatsapp} /></td>
                <td className="p-3"><button onClick={() => clientes.remove(c.id)} className="text-gray-400 hover:text-red-600" aria-label="Eliminar"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ============================================================
// SITIOS
// ============================================================
const Sites = ({ sitios, clientes }) => {
  const blank = { nombre: '', url: 'https://', cliente_id: '', hosting: 'Cloudflare Pages', repositorio: '', dominio_vence: '' }
  const [f, setF] = useState(blank)
  const [checking, setChecking] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const clientName = (id) => clientes.rows.find((c) => c.id === id)?.nombre || '—'

  const checkAll = async () => {
    setChecking(true)
    for (const s of sitios.rows) {
      const estado = await checkUrl(s.url)
      await sitios.update(s.id, { ultimo_estado: estado, ultima_revision: new Date().toISOString() })
    }
    setChecking(false)
  }

  return (
    <div className="space-y-5">
      <form className={`${card} p-5 grid md:grid-cols-3 gap-3 items-end`}
        onSubmit={async (e) => { e.preventDefault(); if (await sitios.insert({ ...f, cliente_id: f.cliente_id || null, dominio_vence: f.dominio_vence || null })) setF(blank) }}>
        <div><label className="text-xs font-semibold text-gray-600">Nombre del sitio</label><input className={input} required value={f.nombre} onChange={set('nombre')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">URL</label><input className={input} type="url" required value={f.url} onChange={set('url')} /></div>
        <div><label className="text-xs font-semibold text-gray-600">Cliente</label>
          <select className={input} value={f.cliente_id} onChange={set('cliente_id')}><option value="">Propio / sin cliente</option>{clientes.rows.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>
        <div><label className="text-xs font-semibold text-gray-600">Hosting</label>
          <select className={input} value={f.hosting} onChange={set('hosting')}>{['Cloudflare Pages', 'Cloudflare Workers', 'VPS (Coolify)', 'Vercel', 'Otro'].map((h) => <option key={h}>{h}</option>)}</select></div>
        <div><label className="text-xs font-semibold text-gray-600">Vencimiento del dominio</label><input className={input} type="date" value={f.dominio_vence} onChange={set('dominio_vence')} /></div>
        <button className={`${btn} bg-[#0E7C74] text-white hover:bg-[#0B6A63]`}><Plus size={16} /> Agregar sitio</button>
      </form>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">La revisión se hace desde Cloudflare y muestra el código de respuesta. Para alertas automáticas 24/7, conecta los sitios a UptimeRobot (gratis).</p>
        <button onClick={checkAll} disabled={checking || !sitios.rows.length} className={`${btn} bg-[#0C2740] text-white`}>
          <RefreshCw size={15} className={checking ? 'animate-spin' : ''} /> {checking ? 'Revisando…' : 'Revisar todos'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {sitios.rows.map((s) => {
          const d = daysUntil(s.dominio_vence)
          const ok = s.ultimo_estado === 'en línea'
          return (
            <div key={s.id} className={`${card} p-5`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-gray-900">{s.nombre}</p>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-700 inline-flex items-center gap-1 break-all">{s.url} <ExternalLink size={12} /></a>
                </div>
                {s.ultimo_estado && (
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}`}>{s.ultimo_estado}</span>
                )}
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
                <div><dt className="text-gray-400">Cliente</dt><dd>{clientName(s.cliente_id)}</dd></div>
                <div><dt className="text-gray-400">Hosting</dt><dd>{s.hosting || '—'}</dd></div>
                <div><dt className="text-gray-400">Dominio vence</dt><dd className={d !== null && d <= 30 ? 'text-yellow-700 font-semibold' : ''}>{fmtDate(s.dominio_vence)}{d !== null ? ` (${d} días)` : ''}</dd></div>
                <div><dt className="text-gray-400">Última revisión</dt><dd>{s.ultima_revision ? new Date(s.ultima_revision).toLocaleString('es-CL') : '—'}</dd></div>
              </dl>
              <div className="mt-3 flex justify-end">
                <button onClick={() => sitios.remove(s.id)} className="text-gray-400 hover:text-red-600" aria-label="Eliminar"><Trash2 size={16} /></button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================================
// LAYOUT PRINCIPAL
// ============================================================
const TABS = [
  ['resumen', 'Resumen', LayoutDashboard],
  ['leads', 'Prospectos', Inbox],
  ['seguimientos', 'Seguimientos', BellRing],
  ['agenda', 'Calendario y tareas', CalendarDays],
  ['clientes', 'Clientes', Users],
  ['sitios', 'Sitios', Globe],
]

const Dashboard = ({ email, onLogout }) => {
  const [tab, setTab] = useState('resumen')
  const leads = useTable('leads')
  const clientes = useTable('clientes')
  const sitios = useTable('sitios')
  const tareas = useTable('tareas')
  const vencidos = leads.rows.filter((l) => !['ganado', 'perdido'].includes(l.estado) && l.proximo_contacto && l.proximo_contacto <= today()).length
  const tareasHoy = tareas.rows.filter((t) => t.estado !== 'hecho' && t.fecha <= today()).length
  const nuevos = leads.rows.filter((l) => l.estado === 'nuevo').length
  const error = leads.error || clientes.error || sitios.error || tareas.error

  useEffect(() => {
    document.title = 'Panel · Actualizatech'
    document.documentElement.classList.remove('dark')
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-[#0C2740] text-white">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <p className="text-xl font-black">Actualiza<span className="text-[#F0A81E]">tech</span> <span className="text-sm font-normal text-white/60">· panel</span></p>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden sm:inline text-white/70">{email}</span>
            <button onClick={onLogout} className="inline-flex items-center gap-1.5 text-white/80 hover:text-white"><LogOut size={16} /> Salir</button>
          </div>
        </div>
        <nav className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {TABS.map(([k, label, Icon]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap ${tab === k ? 'border-[#F0A81E] text-white' : 'border-transparent text-white/60 hover:text-white'}`}>
              <Icon size={16} /> {label}
              {k === 'leads' && nuevos > 0 && <span className="rounded-full bg-[#F0A81E] text-[#0C2740] text-xs px-1.5">{nuevos}</span>}
              {k === 'seguimientos' && vencidos > 0 && <span className="rounded-full bg-red-500 text-white text-xs px-1.5">{vencidos}</span>}
              {k === 'agenda' && tareasHoy > 0 && <span className="rounded-full bg-[#F0A81E] text-[#0C2740] text-xs px-1.5">{tareasHoy}</span>}
            </button>
          ))}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            No se pudieron leer los datos ({error}). Revisa que ejecutaste <code>pnpm db:remoto</code> (o <code>pnpm db:local</code>) y que la base D1 está enlazada en <code>wrangler.toml</code>.
          </div>
        )}
        {tab === 'resumen' && <Overview leads={leads} clientes={clientes} sitios={sitios} tareas={tareas} go={setTab} />}
        {tab === 'leads' && <Leads leads={leads} clientes={clientes} />}
        {tab === 'seguimientos' && <Seguimientos leads={leads} tareas={tareas} />}
        {tab === 'agenda' && <Agenda tareas={tareas} leads={leads} clientes={clientes} sitios={sitios} />}
        {tab === 'clientes' && <Clients clientes={clientes} />}
        {tab === 'sitios' && <Sites sitios={sitios} clientes={clientes} />}
        <div className="mt-8 flex justify-end">
          <button onClick={() => { leads.reload(); clientes.reload(); sitios.reload(); tareas.reload() }} className={`${btn} text-gray-500 hover:text-gray-900`}><RefreshCw size={14} /> Actualizar datos</button>
        </div>
      </main>
    </div>
  )
}

export default function Admin() {
  const [email, setEmail] = useState(undefined) // undefined = revisando · null = sin sesión

  useEffect(() => {
    api('admin/sesion').then((r) => setEmail(r.email)).catch(() => setEmail(null))
  }, [])

  const salir = useCallback(() => setEmail(null), [])
  const logout = async () => {
    await api('admin/sesion', { metodo: 'DELETE' }).catch(() => {})
    setEmail(null)
  }

  if (email === undefined) return <div className="min-h-screen grid place-items-center text-gray-500">Cargando…</div>
  if (!email) return <Login onLogin={setEmail} />
  return (
    <SesionCtx.Provider value={salir}>
      <Dashboard email={email} onLogout={logout} />
    </SesionCtx.Provider>
  )
}
