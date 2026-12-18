// Protege /api/admin/* salvo el inicio de sesión. Bloquea escrituras de otros orígenes (CSRF).
import { error, sesionValida } from '../../../servidor/util.js'

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url)
  if (url.pathname === '/api/admin/login') return next()
  if (!(await sesionValida(request, env))) return error('Sesión vencida. Vuelve a entrar.', 401)
  if (request.method !== 'GET') {
    const origen = request.headers.get('origin')
    if (request.headers.get('x-panel') !== '1' || (origen && origen !== url.origin)) return error('Solicitud rechazada.', 403)
  }
  return next()
}
