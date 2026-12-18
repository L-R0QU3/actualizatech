// Código compartido por las funciones de Cloudflare Pages (esta carpeta no es una ruta).

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  })

export const error = (mensaje, status = 400) => json({ error: mensaje }, status)

const enc = new TextEncoder()
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

async function hmac(secreto, texto) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(texto)))
}

// Comparación en tiempo constante
export async function igualSeguro(a, b) {
  const ha = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(String(a))))
  const hb = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(String(b))))
  let dif = 0
  for (let i = 0; i < ha.length; i++) dif |= ha[i] ^ hb[i]
  return dif === 0
}

export const COOKIE = 'at_sesion'
const DURACION = 12 * 60 * 60 // 12 horas

export async function crearSesion(env) {
  const vence = Math.floor(Date.now() / 1000) + DURACION
  return `${COOKIE}=${vence}.${await hmac(env.SESSION_SECRET, String(vence))}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${DURACION}`
}
export const cerrarSesion = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`

export async function sesionValida(request, env) {
  if (!env.SESSION_SECRET) return false
  const m = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`))
  if (!m) return false
  const [vence, firma] = m[1].split('.')
  if (!vence || !firma || Number(vence) < Date.now() / 1000) return false
  return igualSeguro(firma, await hmac(env.SESSION_SECRET, vence))
}

export const ip = (request) => request.headers.get('cf-connecting-ip') || 'local'

// Cuenta eventos recientes de una IP (login fallido, consulta enviada) y limpia los viejos.
export async function contarIntentos(env, tipo, ipCliente, ventanaMs) {
  const desde = Date.now() - ventanaMs
  await env.DB.prepare('DELETE FROM intentos WHERE momento < ?').bind(Date.now() - 24 * 3600 * 1000).run()
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM intentos WHERE tipo = ? AND ip = ? AND momento >= ?').bind(tipo, ipCliente, desde).first()
  return n
}
export const anotarIntento = (env, tipo, ipCliente) =>
  env.DB.prepare('INSERT INTO intentos (tipo, ip, momento) VALUES (?, ?, ?)').bind(tipo, ipCliente, Date.now()).run()

export const nuevoId = () => crypto.randomUUID()
export const ahora = () => new Date().toISOString()
