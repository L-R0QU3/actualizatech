import React, { useState } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) {
      setSent(true)
      setTimeout(() => setSent(false), 4000)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <section id="contacto" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <span className="badge-soft mb-4 inline-block">📬 Contacto</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-[#1A1A1A] dark:text-white">
            Hablemos
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg font-light">
            ¿Tienes un proyecto en mente? Escríbeme y conversemos sin compromiso.
          </p>

          <div className="mt-8 space-y-6">
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-teal-600 dark:text-teal-400 hover:text-amber dark:hover:text-amber transition group"
            >
              <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center group-hover:bg-amber/20 transition">
                <Phone size={22} className="text-teal-600 dark:text-teal-400 group-hover:text-amber transition" />
              </div>
              <span className="text-lg font-medium font-light">+56 9 1234 5678</span>
            </a>

            <a
              href="mailto:hola@actualizatech.cl"
              className="flex items-center gap-4 text-teal-600 dark:text-teal-400 hover:text-amber dark:hover:text-amber transition group"
            >
              <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center group-hover:bg-amber/20 transition">
                <Mail size={22} className="text-teal-600 dark:text-teal-400 group-hover:text-amber transition" />
              </div>
              <span className="text-lg font-medium font-light">hola@actualizatech.cl</span>
            </a>

            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <MapPin size={22} />
              </div>
              <span className="text-lg font-medium font-light">Atención remota · Alcance nacional, Chile</span>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber inline-flex items-center gap-2"
            >
              <Phone size={20} />
              Escríbeme por WhatsApp
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 dark:bg-surface-dark/60 p-8 rounded-2xl shadow-card border border-gray-200 dark:border-gray-700">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-[#1A1A1A] dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition font-light"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-[#1A1A1A] dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition font-light"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-[#1A1A1A] dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition font-light"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Enviar mensaje
            </button>
            {sent && (
              <p className="text-green-600 dark:text-green-400 text-sm text-center font-medium">
                ¡Mensaje enviado! (simulación)
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact