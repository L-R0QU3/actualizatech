// ============================================================
// CONFIGURACIÓN CENTRAL DE ACTUALIZATECH
// Todo dato de contacto, precio o enlace se cambia SOLO aquí.
// ============================================================

export const SITE = {
  name: 'Actualizatech',
  owner: 'Luis Roque',
  // Número de WhatsApp en formato internacional, sin "+" ni espacios
  whatsapp: '56931120979',
  whatsappDisplay: '+56 9 3112 0979',
  // Cambia a hola@actualizatech.cl cuando tengas el dominio y el correo creados
  email: 'luis.roquetic@gmail.com',
  // Pega aquí el enlace de tu Instagram (si queda vacío, el ícono no se muestra)
  instagram: '',
  linkedin: 'https://www.linkedin.com/in/roque-dev/',
  github: 'https://github.com/L-R0QU3',
  region: 'Región de Valparaíso',
  attention: 'Respondo todos los días por WhatsApp',
  // Cupos con precio de lanzamiento (actualízalo a mano a medida que vendas)
  launchSpotsLeft: 5,
  launchDeadline: '31 de marzo de 2027',
}

// Enlace de WhatsApp con mensaje prellenado
export const wa = (text = 'Hola Luis, vi tu sitio Actualizatech y quiero cotizar.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const clp = (n) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n)
