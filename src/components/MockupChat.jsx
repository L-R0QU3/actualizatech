import React, { useEffect, useState } from 'react'
import { ChevronLeft, Bot, Check } from 'lucide-react'
import useInView from './useInView'
import { useLang } from '../i18n'

// Ilustración: asistente de WhatsApp de un negocio ficticio.
// Los mensajes aparecen en secuencia mientras el teléfono está en pantalla.

const MockupChat = () => {
  const { t, lang } = useLang()
  const C = t.mock.chat
  const SCRIPT = C.script
  const [ref, visible] = useInView()
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => { setShown(0) }, [lang])

  useEffect(() => {
    if (!visible) { setShown(0); setTyping(false); return }
    if (shown >= SCRIPT.length) {
      const t = setTimeout(() => setShown(0), 4000)
      return () => clearTimeout(t)
    }
    const next = SCRIPT[shown]
    const isBot = next.from === 'bot'
    setTyping(isBot && !next.chips)
    const t = setTimeout(() => { setTyping(false); setShown((n) => n + 1) }, isBot && !next.chips ? 1500 : 900)
    return () => clearTimeout(t)
  }, [visible, shown, SCRIPT])

  return (
    <div ref={ref} className="w-[280px] sm:w-[300px] mx-auto rounded-[38px] bg-ink p-2.5 shadow-lift select-none" aria-hidden="true">
      <div className="relative rounded-[30px] overflow-hidden bg-[#EEF3F1] h-[520px] flex flex-col">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-ink z-10" />
        <div className="bg-teal text-white pt-9 pb-3 px-3 flex items-center gap-2">
          <ChevronLeft size={18} />
          <span className="w-8 h-8 rounded-full bg-white/20 grid place-items-center"><Bot size={16} /></span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold">{C.business}</span>
            <span className="block text-[10px] text-white/75">{typing ? C.typing : C.bot}</span>
          </span>
        </div>

        <div className="flex-1 px-3 py-3 space-y-2 overflow-hidden flex flex-col justify-end text-[12.5px] leading-snug">
          <p className="self-center text-[10px] text-gray-500 bg-white/70 rounded-md px-2 py-0.5">{C.when}</p>
          {SCRIPT.slice(0, shown).map((m, n) =>
            m.chips ? (
              <div key={n} className="flex flex-wrap gap-1.5 self-start animate-pop">
                {m.chips.map((c, ci) => (
                  <span key={c} className={`rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ${shown > 3 && ci === 0 ? 'bg-teal text-white ring-teal' : 'bg-white text-teal ring-teal/40'}`}>{c}</span>
                ))}
              </div>
            ) : (
              <div
                key={n}
                className={`max-w-[85%] rounded-2xl px-3 py-2 shadow-sm animate-pop ${m.from === 'client' ? 'self-end bg-[#D7F2EC] rounded-br-md' : 'self-start bg-white rounded-bl-md'}`}
              >
                {m.text}
                {m.from === 'client' && <Check size={11} className="inline ml-1 text-teal" />}
              </div>
            )
          )}
          {typing && (
            <div className="self-start bg-white rounded-2xl rounded-bl-md px-3 py-2.5 flex gap-1 shadow-sm">
              {[0, 1, 2].map((d) => <span key={d} className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-typing" style={{ animationDelay: `${d * 0.15}s` }} />)}
            </div>
          )}
        </div>

        <div className="bg-white px-3 py-2.5 flex items-center gap-2 border-t border-gray-200">
          <span className="flex-1 rounded-full bg-gray-100 px-3 py-1.5 text-[11px] text-gray-400">{C.input}</span>
          <span className="w-8 h-8 rounded-full bg-teal" />
        </div>
      </div>
    </div>
  )
}

export default MockupChat
