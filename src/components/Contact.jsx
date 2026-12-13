import React, { useState } from 'react'
import { Phone, Mail, Video, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa } from '../config'
import { supabaseConfigured, loadSupabase } from '../lib/supabase'

const NEEDS = ['Landing', 'Sitio Pro con panel', 'Asistente de WhatsApp', 'Sistema a medida', 'Aún no lo sé']
const empty = { name: '', business: '', need: NEEDS[0], contact: '', message: '', consent: false, website: '' }

const inputCls =
  'w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-[#1A1A1A] dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition font-light'

const Contact = () => {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  const set = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const waText = () =>
    `Hola Luis, soy ${form.name}${form.business ? ` de ${form.business}` : ''}. Me interesa: ${form.need}. ${form.message}`.trim()

  const submit = async (e) => {
    e.preventDefault()
    if (form.website) return // campo trampa contra bots
    setStatus('sending')

    // Sin Supabase configurado: el mensaje sigue por WhatsApp para no perder el contacto
    if (!supabaseConfigured) {
      window.open(wa(waText()), '_blank', 'noopener')
      setStatus('ok')
      setForm(empty)
      return
    }

    const supabase = await loadSupabase()
    const { error } = await supabase.from('leads').insert({
      nombre: form.name,
      negocio: form.business || null,
      necesidad: form.need,
      contacto: form.contact,
      mensaje: form.message || null,
      origen: 'formulario web',
    })
    if (error) {
      setStatus('error')
    } else {
      setStatus('ok')
      setForm(empty)
    }
  }

  return (
    <section id="contacto" className="section-padding bg-[#F1F3F6] dark:bg-[#0B1220] transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionTitle align="left" badge="Contacto" title="Conversemos sobre" highlight="tu negocio"
            subtitle="Cuéntame qué necesitas y te respondo el mismo día con una idea clara de cómo puedo ayudarte." />

          <div className="space-y-5 -mt-4">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-full flex items-center justify-center bg-teal-50 dark:bg-teal-900/30">
                <Phone size={22} style={{ color: '#1F6F63' }} />
              </span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">WhatsApp · respuesta el mismo día</span>
                <span className="text-lg font-semibold text-[#1A1A1A] dark:text-white group-hover:text-[#1F6F63]">{SITE.whatsappDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-full flex items-center justify-center bg-teal-50 dark:bg-teal-900/30">
                <Mail size={22} style={{ color: '#1F6F63' }} />
              </span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">Correo</span>
                <span className="text-lg font-semibold text-[#1A1A1A] dark:text-white group-hover:text-[#1F6F63] break-all">{SITE.email}</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                <Video size={22} className="text-gray-500" />
              </span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">Reuniones</span>
                <span className="text-lg font-semibold text-[#1A1A1A] dark:text-white">Google Meet o videollamada</span>
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5 bg-white dark:bg-surface-dark p-7 md:p-8 rounded-2xl shadow-card border border-gray-200 dark:border-gray-700">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">Tu nombre</label>
              <input id="name" name="name" required value={form.name} onChange={set} className={inputCls} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="business" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">Tu negocio</label>
              <input id="business" name="business" value={form.business} onChange={set} className={inputCls} autoComplete="organization" />
            </div>
          </div>
          <div>
            <label htmlFor="need" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">¿Qué necesitas?</label>
            <select id="need" name="need" value={form.need} onChange={set} className={inputCls}>
              {NEEDS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">WhatsApp o correo para responderte</label>
            <input id="contact" name="contact" required value={form.contact} onChange={set} className={inputCls} placeholder="+56 9 ... o tu@correo.cl" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">Cuéntame un poco (opcional)</label>
            <textarea id="message" name="message" rows="3" value={form.message} onChange={set} className={inputCls} />
          </div>
          {/* Campo trampa invisible para bots */}
          <input type="text" name="website" value={form.website} onChange={set} tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
          <label className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
            <input type="checkbox" name="consent" required checked={form.consent} onChange={set} className="mt-1 accent-[#1F6F63]" />
            <span>Acepto que Actualizatech use estos datos solo para responder mi consulta. Puedo pedir que se borren cuando quiera.</span>
          </label>
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
            <Send size={18} /> {status === 'sending' ? 'Enviando…' : 'Enviar consulta'}
          </button>
          {status === 'ok' && (
            <p className="flex items-center gap-2 text-green-700 dark:text-green-400 text-sm font-medium" role="status">
              <CheckCircle2 size={18} /> ¡Listo! Te escribo hoy mismo.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-red-600 text-sm font-medium" role="alert">
              <AlertCircle size={18} /> No se pudo enviar. Escríbeme directo por{' '}
              <a href={wa(waText())} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
