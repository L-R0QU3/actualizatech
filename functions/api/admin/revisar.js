// POST /api/admin/revisar — { url } → revisa desde Cloudflare si el sitio responde y con qué código.
// Reemplaza la revisión "no-cors" del navegador, que no podía ver el estado real.
import { json, error } from '../../../servidor/util.js'

export async function onRequestPost({ request }) {
  let url
  try { url = new URL((await request.json()).url) } catch { return error('URL no válida.') }
  if (!['http:', 'https:'].includes(url.protocol)) return error('URL no válida.')
  const inicio = Date.now()
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'Actualizatech-monitor/1.0' } })
    return json({ estado: r.ok ? 'en línea' : `error ${r.status}`, codigo: r.status, ms: Date.now() - inicio })
  } catch {
    return json({ estado: 'sin respuesta', codigo: null, ms: Date.now() - inicio })
  }
}
