import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { useLang } from '../i18n'


const FAQ = () => {
  const { t } = useLang()
  const faqs = t.faq.items
  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <section id="faq" className="section-padding bg-white dark:bg-surface-dark transition-colors">
      <div className="container mx-auto max-w-4xl px-5 lg:px-6">
        <SectionTitle title={t.faq.title} />

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-surface-dark rounded-2xl shadow-card border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-hover transition duration-300"
            >
              <button
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                className="w-full px-6 py-5 flex justify-between items-center text-left font-semibold text-ink dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50 transition"
              >
                <span className="text-lg">{item.q}</span>
                {openIndex === i ? (
                  <ChevronUp size={24} className="flex-shrink-0 text-teal" />
                ) : (
                  <ChevronDown size={24} className="flex-shrink-0 text-teal" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ