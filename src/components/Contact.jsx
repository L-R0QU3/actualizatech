import React, { useState } from 'react'
import { Phone, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { SITE, wa } from '../config'
import { supabaseConfigured, loadSupabase } from '../lib/supabase'
import { useLang } from '../i18n'

const inputCls =
  'w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-[#1E3A55] bg-white dark:bg-[#0C1E31] text-ink dark:text-white focus:ring-2 focus:ring-teal focus:border-transparent transition'

const Contact = () => {
  const { t } = useLang()
  const C = t.contact
  const empty = { name: '', business: '', need: C.needs[0], contact: '', message: '', consent: false, website: '' }
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  const set = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (form.website) return // campo trampa contra bots
    setStatus('sending')

    // Sin Supabase configurado: el mensaje sigue por WhatsApp para no perder el contacto
    if (!supabaseConfigured) {
      window.open(wa(C.waMsg(form)), '_blank', 'noopener')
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

  const label = 'block text-sm font-semibold text-ink dark:text-white mb-1'

  return (
    <section id="contacto" className="section-padding bg-niebla dark:bg-[#08141F] transition-colors">
      <div className="container mx-auto max-w-6xl px-5 lg:px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionTitle title={C.title} subtitle={C.subtitle} />

          <div className="space-y-5 -mt-4">
            <a href={wa(t.wa.default)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-full flex items-center justify-center bg-teal-50 dark:bg-teal/20">
                <Phone size={22} className="text-teal dark:text-teal-400" />
              </span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">{C.waLabel}</span>
                <span className="text-lg font-semibold text-ink dark:text-white group-hover:text-teal">{SITE.whatsappDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-full flex items-center justify-center bg-teal-50 dark:bg-teal/20">
                <Mail size={22} className="text-teal dark:text-teal-400" />
              </span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">{C.emailLabel}</span>
                <span className="text-lg font-semibold text-ink dark:text-white group-hover:text-teal break-all">{SITE.email}</span>
              </span>
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5 bg-white dark:bg-surface-dark p-7 md:p-8 rounded-2xl border border-gray-200 dark:border-[#1E3A55]">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className={label}>{C.name}</label>
              <input id="name" name="name" required value={form.name} onChange={set} className={inputCls} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="business" className={label}>{C.business}</label>
              <input id="business" name="business" value={form.business} onChange={set} className={inputCls} autoComplete="organization" />
            </div>
          </div>
          <div>
            <label htmlFor="need" className={label}>{C.need}</label>
            <select id="need" name="need" value={form.need} onChange={set} className={inputCls}>
              {C.needs.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="contact" className={label}>{C.reach}</label>
            <input id="contact" name="contact" required value={form.contact} onChange={set} className={inputCls} placeholder={C.reachPh} />
          </div>
          <div>
            <label htmlFor="message" className={label}>{C.message}</label>
            <textarea id="message" name="message" rows="3" value={form.message} onChange={set} className={inputCls} />
          </div>
          {/* Campo trampa invisible para bots */}
          <input type="text" name="website" value={form.website} onChange={set} tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
          <label className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
            <input type="checkbox" name="consent" required checked={form.consent} onChange={set} className="mt-1 accent-[#0E7C74]" />
            <span>{C.consent}</span>
          </label>
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
            <Send size={18} /> {status === 'sending' ? C.sending : C.send}
          </button>
          {status === 'ok' && (
            <p className="flex items-center gap-2 text-green-700 dark:text-green-400 text-sm font-medium" role="status">
              <CheckCircle2 size={18} /> {C.ok}
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-red-600 text-sm font-medium" role="alert">
              <AlertCircle size={18} /> {C.errorPre}{' '}
              <a href={wa(C.waMsg(form))} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
