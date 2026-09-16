import React, { useState, useEffect, useRef } from 'react'
import { Bot, Send, Calendar, Zap, MessageSquare, Clock } from 'lucide-react'

const C = {
  navy: '#12305C',
  navyLight: '#1B4F96',
  amber: '#D99A35',
  teal: '#1F6F63',
  ink: '#1B1F27',
  gray: '#5B6472',
  line: '#E6E9EF',
  soft: '#F7F8FA',
}

const GUION = [
  { de: 'cliente', texto: '¿Tienen turno mañana?' },
  { de: 'bot', texto: '¡Hola! Sí, tengo disponible a las 10:00 y 15:00. ¿Cuál prefieres?' },
  { de: 'cliente', texto: 'A las 10:00 me sirve' },
  { de: 'bot', texto: 'Listo, agendado para mañana a las 10:00.', accion: 'agenda' },
]

export default function MockupChat() {
  const [visibles, setVisibles] = useState(0)
  const [escribiendo, setEscribiendo] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setVisibles(GUION.length); return }

    const limpiar = () => timers.current.forEach(clearTimeout)
    const correr = () => {
      limpiar()
      timers.current = []
      setVisibles(0)
      setEscribiendo(false)

      let t = 600
      GUION.forEach((m, i) => {
        if (m.de === 'bot') {
          timers.current.push(setTimeout(() => setEscribiendo(true), t))
          t += 900
          timers.current.push(setTimeout(() => {
            setEscribiendo(false)
            setVisibles(i + 1)
          }, t))
        } else {
          timers.current.push(setTimeout(() => setVisibles(i + 1), t))
        }
        t += 850
      })
      // reinicia el ciclo
      timers.current.push(setTimeout(correr, t + 3200))
    }

    correr()
    return limpiar
  }, [])

  return (
    <div style={wrap}>
      <style>{css}</style>

      {/* Barra superior */}
      <div style={chrome}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={dot('#FF5F57')} />
          <span style={dot('#FEBC2E')} />
          <span style={dot('#28C840')} />
        </div>
        <div style={urlBar}>asistente.actualizatech.cl</div>
        <span style={liveChip}>
          <span style={pulse} /> activo 24/7
        </span>
      </div>

      <div style={body}>
        {/* Columna lateral: qué hace el asistente */}
        <aside style={side}>
          <div style={botHead}>
            <span style={botAvatar}><Bot size={16} color={C.navy} /></span>
            <div style={{ lineHeight: 1.25 }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: C.ink }}>Asistente</p>
              <p style={{ margin: 0, fontSize: 9.5, color: C.teal, fontWeight: 600 }}>En línea</p>
            </div>
          </div>

          <p style={sideTitle}>Resuelve solo</p>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
            {[
              { i: Calendar, t: 'Agenda citas' },
              { i: MessageSquare, t: 'Responde dudas' },
              { i: Zap, t: 'Deriva a ti si hace falta' },
            ].map(({ i: Icono, t }) => (
              <li key={t} style={sideItem}>
                <span style={sideIcon}><Icono size={11} color={C.amber} /></span>
                {t}
              </li>
            ))}
          </ul>

          <div style={statBox}>
            <Clock size={11} color={C.teal} />
            <div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: C.ink, lineHeight: 1 }}>~2 seg</p>
              <p style={{ margin: '2px 0 0', fontSize: 8.5, color: C.gray }}>tiempo de respuesta</p>
            </div>
          </div>
        </aside>

        {/* Conversación */}
        <section style={thread}>
          <div style={threadInner}>
            {GUION.slice(0, visibles).map((m, i) => (
              <div key={i} className="mc-msg" style={msgRow(m.de)}>
                {m.de === 'bot' && <span style={miniAvatar}><Bot size={11} color={C.amber} /></span>}
                <div style={{ maxWidth: 240, minWidth: 0 }}>
                  <div style={bubble(m.de)}>{m.texto}</div>
                  {m.accion === 'agenda' && (
                    <div className="mc-card" style={agendaCard}>
                      <Calendar size={12} color={C.teal} />
                      <div>
                        <p style={{ margin: 0, fontSize: 10.5, fontWeight: 700, color: C.ink }}>
                          Cita confirmada
                        </p>
                        <p style={{ margin: 0, fontSize: 9.5, color: C.gray }}>Mañana · 10:00 hrs</p>
                      </div>
                      <span style={okChip}>✓</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {escribiendo && (
              <div className="mc-msg" style={msgRow('bot')}>
                <span style={miniAvatar}><Bot size={11} color={C.amber} /></span>
                <div style={{ ...bubble('bot'), display: 'flex', gap: 4, alignItems: 'center', padding: '10px 12px' }}>
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="mc-dot" style={{ ...typingDot, animationDelay: `${i * 140}ms` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Campo de entrada */}
          <div style={inputRow}>
            <div style={fakeInput}>Escribe tu mensaje…</div>
            <span style={sendBtn}><Send size={12} color={C.navy} /></span>
          </div>
        </section>
      </div>
    </div>
  )
}

/* ---------- estilos ---------- */

const wrap = {
  width: 440,
  maxWidth: '100%',
  boxSizing: 'border-box',
  background: '#fff',
  borderRadius: 14,
  border: `1px solid ${C.line}`,
  boxShadow: '0 18px 40px -22px rgba(18,48,92,.45)',
  overflow: 'hidden',
  fontFamily: 'Assistant, system-ui, sans-serif',
}

const chrome = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '9px 14px',
  background: C.soft,
  borderBottom: `1px solid ${C.line}`,
}

const dot = (bg) => ({ width: 9, height: 9, borderRadius: '50%', background: bg, display: 'block' })

const urlBar = {
  flex: 1,
  fontSize: 10.5,
  color: C.gray,
  background: '#fff',
  border: `1px solid ${C.line}`,
  borderRadius: 999,
  padding: '3px 12px',
  fontFamily: 'ui-monospace, monospace',
}

const liveChip = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  fontSize: 9,
  fontWeight: 700,
  color: C.teal,
  background: 'rgba(31,111,99,.12)',
  padding: '3px 8px',
  borderRadius: 999,
  whiteSpace: 'nowrap',
}

const pulse = {
  width: 5,
  height: 5,
  borderRadius: '50%',
  background: C.teal,
  display: 'block',
  animation: 'mcPulse 1.6s ease-in-out infinite',
}

const body = { display: 'flex', height: 288 }

const side = {
  width: 158,
  flexShrink: 0,
  background: C.soft,
  borderRight: `1px solid ${C.line}`,
  padding: '14px 12px',
  display: 'flex',
  flexDirection: 'column',
}

const botHead = { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }

const botAvatar = {
  width: 30,
  height: 30,
  borderRadius: '50%',
  background: C.amber,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}

const sideTitle = {
  margin: '0 0 7px',
  fontSize: 9,
  letterSpacing: '.12em',
  textTransform: 'uppercase',
  color: C.gray,
  fontWeight: 700,
}

const sideItem = {
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  fontSize: 11,
  color: C.ink,
  fontWeight: 500,
}

const sideIcon = {
  width: 20,
  height: 20,
  borderRadius: 6,
  background: 'rgba(217,154,53,.16)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}

const statBox = {
  marginTop: 'auto',
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  background: '#fff',
  border: `1px solid ${C.line}`,
  borderRadius: 9,
  padding: '8px 10px',
}

const thread = {
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  background: '#FCFCFD',
  overflow: 'hidden',
}

const threadInner = {
  flex: 1,
  minHeight: 0,
  padding: '14px 14px 6px',
  display: 'flex',
  flexDirection: 'column',
  gap: 9,
  justifyContent: 'flex-end',
  overflow: 'hidden',
}

const msgRow = (de) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 6,
  justifyContent: de === 'cliente' ? 'flex-end' : 'flex-start',
  animation: 'mcIn .34s ease backwards',
})

const miniAvatar = {
  width: 22,
  height: 22,
  borderRadius: '50%',
  background: 'rgba(217,154,53,.18)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  marginTop: 2,
}

const bubble = (de) => ({
  fontSize: 11.5,
  lineHeight: 1.5,
  padding: '8px 12px',
  borderRadius: 13,
  borderBottomRightRadius: de === 'cliente' ? 4 : 13,
  borderBottomLeftRadius: de === 'bot' ? 4 : 13,
  background: de === 'cliente' ? C.navy : '#fff',
  color: de === 'cliente' ? '#fff' : C.ink,
  border: de === 'bot' ? `1px solid ${C.line}` : 'none',
})

const agendaCard = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginTop: 6,
  background: '#fff',
  border: `1px solid rgba(31,111,99,.3)`,
  borderRadius: 9,
  padding: '7px 10px',
  animation: 'mcPop .38s cubic-bezier(.22,1,.36,1) backwards',
  animationDelay: '.2s',
}

const okChip = {
  marginLeft: 'auto',
  width: 18,
  height: 18,
  borderRadius: '50%',
  background: 'rgba(31,111,99,.14)',
  color: C.teal,
  fontSize: 10,
  fontWeight: 800,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const typingDot = {
  width: 5,
  height: 5,
  borderRadius: '50%',
  background: '#B9C0CC',
  display: 'block',
  animation: 'mcBounce 1s infinite',
}

const inputRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  padding: '9px 12px',
  borderTop: `1px solid ${C.line}`,
  background: '#fff',
  flexShrink: 0,
}

const fakeInput = {
  flex: 1,
  fontSize: 10.5,
  color: '#A8AFBB',
  background: C.soft,
  borderRadius: 999,
  padding: '7px 12px',
}

const sendBtn = {
  width: 28,
  height: 28,
  borderRadius: '50%',
  background: C.amber,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}

const css = `
@keyframes mcIn { from { opacity:0; transform: translateY(7px) } to { opacity:1; transform:none } }
@keyframes mcPop { from { opacity:0; transform: scale(.94) } to { opacity:1; transform:none } }
@keyframes mcBounce { 0%,60%,100% { transform: translateY(0) } 30% { transform: translateY(-4px) } }
@keyframes mcPulse { 0%,100% { opacity:1; transform: scale(1) } 50% { opacity:.4; transform: scale(.8) } }
@media (prefers-reduced-motion: reduce) {
  .mc-msg, .mc-card, .mc-dot { animation: none !important; }
}
`