// Qué tablas y columnas puede leer y editar el panel, y cómo se validan.
// Equivale a las restricciones CHECK de db/schema.sql, pero con mensajes claros.

const ESTADOS = ['nuevo', 'contactado', 'reunion', 'propuesta', 'ganado', 'perdido']
const PLANES = ['Landing', 'Sitio Pro', 'Personalizado', 'Otro']
const PAGOS = ['al día', 'pendiente', 'atrasado']
const TIPOS = ['tarea', 'reunion', 'entrega', 'seguimiento', 'recordatorio']
const PRIORIDADES = ['alta', 'media', 'baja']
const ESTADOS_TAREA = ['pendiente', 'en curso', 'hecho']

const texto = (max, req = false) => ({ t: 'texto', max, req })
const fecha = { t: 'fecha' }
const fechaHora = { t: 'fechaHora' }
const entero = { t: 'entero' }
const hora = { t: 'hora' }
const opcion = (lista, req = false) => ({ t: 'opcion', lista, req })
const ref = (tabla) => ({ t: 'ref', tabla })

export const TABLAS = {
  leads: {
    nombre: texto(120, true), negocio: texto(120), necesidad: texto(60), contacto: texto(120, true),
    mensaje: texto(2000), origen: texto(60), estado: opcion(ESTADOS), proximo_contacto: fecha, notas: texto(4000),
  },
  clientes: {
    nombre: texto(120, true), negocio: texto(120), whatsapp: texto(30), email: texto(120), plan: opcion(PLANES),
    monto_proyecto: entero, mantencion_mensual: entero, estado_pago: opcion(PAGOS), fecha_inicio: fecha,
    testimonio: texto(2000), notas: texto(4000), lead_id: ref('leads'),
  },
  sitios: {
    cliente_id: ref('clientes'), nombre: texto(120, true), url: { t: 'url', req: true }, hosting: texto(60),
    repositorio: texto(300), dominio_vence: fecha, ultimo_estado: texto(60), ultima_revision: fechaHora, notas: texto(4000),
  },
  tareas: {
    titulo: texto(160, true), notas: texto(4000), fecha: { t: 'fecha', req: true }, hora, duracion_min: entero,
    tipo: opcion(TIPOS), prioridad: opcion(PRIORIDADES), estado: opcion(ESTADOS_TAREA), lead_id: ref('leads'), cliente_id: ref('clientes'),
  },
}

// Convierte y valida un valor. Lanza Error con un mensaje para mostrar en el panel.
export function limpiar(campo, def, v) {
  const vacio = v === null || v === undefined || v === ''
  if (vacio) {
    if (def.req) throw new Error(`Falta "${campo}".`)
    return def.t === 'entero' ? 0 : null
  }
  switch (def.t) {
    case 'texto': {
      const s = String(v).trim()
      if (s.length > def.max) throw new Error(`"${campo}" admite hasta ${def.max} caracteres.`)
      if (def.req && !s) throw new Error(`Falta "${campo}".`)
      return s || null
    }
    case 'entero': {
      const n = Number(v)
      if (!Number.isInteger(n) || n < 0 || n > 1e10) throw new Error(`"${campo}" debe ser un número entero positivo.`)
      return n
    }
    case 'fecha':
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v))) throw new Error(`"${campo}": fecha no válida.`)
      return String(v)
    case 'hora':
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v))) throw new Error(`"${campo}": usa el formato HH:MM.`)
      return String(v)
    case 'fechaHora':
      if (Number.isNaN(Date.parse(v))) throw new Error(`"${campo}": fecha no válida.`)
      return new Date(v).toISOString()
    case 'opcion':
      if (!def.lista.includes(v)) throw new Error(`"${campo}": valor no permitido.`)
      return v
    case 'ref':
      if (!/^[0-9a-f-]{36}$/i.test(String(v))) throw new Error(`"${campo}": referencia no válida.`)
      return String(v)
    case 'url': {
      let u
      try { u = new URL(String(v).trim()) } catch { throw new Error('URL no válida.') }
      if (!['http:', 'https:'].includes(u.protocol)) throw new Error('La URL debe empezar con http:// o https://')
      return u.toString()
    }
  }
  throw new Error(`Tipo desconocido en ${campo}.`)
}
