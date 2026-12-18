// GET: la sesión es válida (lo comprueba el middleware) → devuelve el correo. DELETE: cerrar sesión.
import { json, cerrarSesion } from '../../../servidor/util.js'

export const onRequestGet = ({ env }) => json({ email: env.ADMIN_EMAIL })
export const onRequestDelete = () => json({ ok: true }, 200, { 'set-cookie': cerrarSesion() })
