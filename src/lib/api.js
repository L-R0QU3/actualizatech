// Comunicación con la API propia (Cloudflare Pages Functions + D1).
// La cabecera x-panel es parte de la defensa contra CSRF del panel.
export class SinSesion extends Error {}

export async function api(ruta, { metodo = 'GET', datos } = {}) {
  const headers = { 'x-panel': '1' }
  if (datos !== undefined) headers['content-type'] = 'application/json'
  const r = await fetch(`/api/${ruta}`, {
    method: metodo,
    headers,
    body: datos !== undefined ? JSON.stringify(datos) : undefined,
    credentials: 'same-origin',
  })
  if (r.status === 401 && ruta.startsWith('admin/') && ruta !== 'admin/login') throw new SinSesion()
  const json = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(json.error || `Error ${r.status}`)
  return json
}
