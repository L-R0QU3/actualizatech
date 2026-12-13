// ============================================================
// PLANTILLAS DE WHATSAPP
// Edita los textos a tu gusto. {nombre} y {negocio} se reemplazan solos.
// Úsalas UNA a UNA, nunca envíos masivos (WhatsApp puede bloquear tu número).
// ============================================================
export const TEMPLATES = [
  {
    id: 'primer',
    label: 'Primer contacto (prospección)',
    text: 'Hola {nombre}, soy Luis, desarrollador web. Vi que {negocio} todavía no tiene sitio web (o no se ve bien en el celular). Preparé 3 mejoras rápidas que podrían traerles más consultas. ¿Te las envío por aquí? Sin compromiso.',
  },
  {
    id: 'respuesta',
    label: 'Respuesta a consulta del sitio',
    text: 'Hola {nombre}, soy Luis de Actualizatech. Recibí tu consulta, ¡gracias por escribir! Para entender bien lo que necesita {negocio}, ¿me cuentas por aquí a qué se dedican, qué te gustaría mostrar y si ya tienen dominio o fotos? Con eso te envío una propuesta.',
  },
  {
    id: 'seguimiento',
    label: 'Seguimiento (3 días sin respuesta)',
    text: 'Hola {nombre}, te escribo de nuevo por si se perdió mi mensaje. Si ahora no es buen momento, no hay problema. Quedo atento.',
  },
  {
    id: 'propuesta',
    label: 'Envío de propuesta',
    text: 'Hola {nombre}, te envío la propuesta para {negocio} con el alcance, el precio y los plazos. Cualquier duda la vemos por aquí o en una llamada corta.',
  },
  {
    id: 'saldo',
    label: 'Cobro del saldo (al publicar)',
    text: 'Hola {nombre}, ¡el sitio de {negocio} ya está publicado! Te dejo los datos para el 50% restante. Apenas lo reciba te envío los accesos y la guía de uso.',
  },
  {
    id: 'testimonio',
    label: 'Pedir testimonio',
    text: 'Hola {nombre}, ¿cómo te ha ido con el sitio? Si te sirvió, ¿me ayudarías con 2 o 3 líneas sobre tu experiencia? Las publicaría en actualizatech con tu nombre y el de {negocio}, solo si estás de acuerdo.',
  },
]

// Convierte "+56 9 1234 5678", "912345678", etc. a 56912345678
export function toWaNumber(raw = '') {
  const d = String(raw).replace(/\D/g, '')
  if (d.length === 9 && d.startsWith('9')) return `56${d}`
  if (d.length === 11 && d.startsWith('56')) return d
  return d.length >= 10 ? d : ''
}

export function fill(text, row = {}) {
  return text
    .replaceAll('{nombre}', (row.nombre || '').split(' ')[0] || 'hola')
    .replaceAll('{negocio}', row.negocio || 'tu negocio')
}

export function waLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
