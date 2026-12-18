// POST /api/consultas — formulario de contacto del sitio público.
// Reemplaza la política RLS "visitantes crean consultas": solo se puede crear, nunca leer.
import { json, error, ip, contarIntentos, anotarIntento, nuevoId } from '../../servidor/util.js'
import { TABLAS, limpiar } from '../../servidor/tablas.js'

const MAX_POR_HORA = 5

export async function onRequestPost({ request, env }) {
  let body
  try { body = await request.json() } catch { return error('Datos mal formados.') }
  if (body.website) return json({ ok: true }) // campo trampa: un bot lo llenó; se descarta en silencio

  const quien = ip(request)
  if ((await contarIntentos(env, 'consulta', quien, 3600 * 1000)) >= MAX_POR_HORA)
    return error('Recibimos varias consultas desde tu conexión. Escríbenos por WhatsApp, por favor.', 429)

  try {
    const def = TABLAS.leads
    const fila = {
      id: nuevoId(),
      nombre: limpiar('nombre', def.nombre, body.nombre),
      negocio: limpiar('negocio', def.negocio, body.negocio),
      necesidad: limpiar('necesidad', def.necesidad, body.necesidad),
      contacto: limpiar('contacto', def.contacto, body.contacto),
      mensaje: limpiar('mensaje', def.mensaje, body.mensaje),
    }
    if (fila.contacto.length < 3) throw new Error('Revisa tu WhatsApp o correo.')
    await env.DB.prepare(
      `INSERT INTO leads (id, nombre, negocio, necesidad, contacto, mensaje, origen, estado)
       VALUES (?, ?, ?, ?, ?, ?, 'formulario web', 'nuevo')`,
    ).bind(fila.id, fila.nombre, fila.negocio, fila.necesidad, fila.contacto, fila.mensaje).run()
    await anotarIntento(env, 'consulta', quien)
    return json({ ok: true }, 201)
  } catch (e) {
    return error(e.message || 'No se pudo guardar la consulta.')
  }
}
