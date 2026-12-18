// POST /api/admin/login — { email, clave }. Máximo 5 intentos fallidos cada 15 minutos por IP.
// El correo y la contraseña del administrador son secrets de Cloudflare (ADMIN_EMAIL, ADMIN_PASSWORD).
import { json, error, igualSeguro, crearSesion, ip, contarIntentos, anotarIntento } from '../../../servidor/util.js'

const MAX = 5
const VENTANA = 15 * 60 * 1000

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.SESSION_SECRET)
    return error('El panel no está configurado: faltan ADMIN_EMAIL, ADMIN_PASSWORD o SESSION_SECRET.', 500)
  const quien = ip(request)
  const n = await contarIntentos(env, 'login', quien, VENTANA)
  if (n >= MAX) return error('Demasiados intentos. Espera 15 minutos.', 429)

  let body = {}
  try { body = await request.json() } catch {}
  const emailOk = await igualSeguro(String(body.email || '').trim().toLowerCase(), env.ADMIN_EMAIL.trim().toLowerCase())
  const claveOk = await igualSeguro(String(body.clave || ''), env.ADMIN_PASSWORD)
  if (!emailOk || !claveOk) {
    await anotarIntento(env, 'login', quien)
    return error('Correo o contraseña incorrectos.', 401)
  }
  await env.DB.prepare("DELETE FROM intentos WHERE tipo = 'login' AND ip = ?").bind(quien).run()
  return json({ email: env.ADMIN_EMAIL }, 200, { 'set-cookie': await crearSesion(env) })
}
