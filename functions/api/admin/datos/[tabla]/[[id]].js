// /api/admin/datos/:tabla[/:id]   (tabla = leads | clientes | sitios | tareas)
// GET lista (más recientes primero) · POST crea · PUT /:id actualiza lo enviado · DELETE /:id borra
import { json, error, nuevoId } from '../../../../../servidor/util.js'
import { TABLAS, limpiar } from '../../../../../servidor/tablas.js'

export async function onRequest({ request, env, params }) {
  const tabla = params.tabla
  const def = TABLAS[tabla]
  if (!def) return error('Tabla desconocida.', 404)
  const id = params.id?.[0] || null
  if (params.id && (params.id.length > 1 || !/^[0-9a-f-]{36}$/i.test(id))) return error('Id no válido.', 400)

  try {
    if (request.method === 'GET' && !id) {
      const { results } = await env.DB.prepare(`SELECT * FROM ${tabla} ORDER BY created_at DESC`).all()
      return json(results)
    }

    if (request.method === 'POST' && !id) {
      const body = await request.json()
      const fila = { id: nuevoId() }
      for (const [campo, d] of Object.entries(def)) {
        if (campo in body || d.req) fila[campo] = limpiar(campo, d, body[campo])
      }
      const cols = Object.keys(fila)
      const creada = await env.DB.prepare(
        `INSERT INTO ${tabla} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')}) RETURNING *`,
      ).bind(...cols.map((c) => fila[c])).first()
      return json(creada, 201)
    }

    if (!id) return error('Método no permitido.', 405)

    if (request.method === 'PUT') {
      const body = await request.json()
      const cambios = {}
      for (const [campo, d] of Object.entries(def)) if (campo in body) cambios[campo] = limpiar(campo, d, body[campo])
      const cols = Object.keys(cambios)
      if (!cols.length) return error('No hay cambios.')
      const fila = await env.DB.prepare(
        `UPDATE ${tabla} SET ${cols.map((c) => `${c} = ?`).join(', ')} WHERE id = ? RETURNING *`,
      ).bind(...cols.map((c) => cambios[c]), id).first()
      return fila ? json(fila) : error('No existe.', 404)
    }

    if (request.method === 'DELETE') {
      const r = await env.DB.prepare(`DELETE FROM ${tabla} WHERE id = ?`).bind(id).run()
      return r.meta.changes ? json({ ok: true }) : error('No existe.', 404)
    }
    return error('Método no permitido.', 405)
  } catch (e) {
    if (e instanceof SyntaxError) return error('Datos mal formados.')
    if (/FOREIGN KEY/i.test(e.message)) return error('El registro relacionado no existe.')
    if (/CHECK constraint/i.test(e.message)) return error('Algún valor no es válido.')
    return error(e.message || 'Error al guardar.')
  }
}
