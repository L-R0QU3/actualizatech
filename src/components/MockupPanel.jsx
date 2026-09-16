import React, { useState, useEffect } from 'react'
import { Pencil, Trash2, Plus, FileText, Image, Phone, Check } from 'lucide-react'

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

const SECCIONES = {
  noticias: {
    icono: FileText,
    label: 'Noticias',
    items: [
      { titulo: 'Matrículas 2027 abiertas', meta: 'Hoy · 14:32', estado: 'Publicado' },
      { titulo: 'Cambio de horario de atención', meta: 'Ayer', estado: 'Publicado' },
      { titulo: 'Reunión de apoderados', meta: 'Hace 3 días', estado: 'Borrador' },
    ],
  },
  galeria: {
    icono: Image,
    label: 'Galería',
    items: [
      { titulo: 'Aniversario institucional', meta: '24 fotos', estado: 'Publicado' },
      { titulo: 'Feria científica', meta: '11 fotos', estado: 'Publicado' },
      { titulo: 'Salida pedagógica', meta: '8 fotos', estado: 'Borrador' },
    ],
  },
  contacto: {
    icono: Phone,
    label: 'Contacto',
    items: [
      { titulo: 'Teléfono principal', meta: '+56 9 1234 5678', estado: 'Publicado' },
      { titulo: 'Correo de admisión', meta: 'admision@colegio.cl', estado: 'Publicado' },
      { titulo: 'Horario de secretaría', meta: 'Lun a Vie · 8:00–17:00', estado: 'Publicado' },
    ],
  },
}

export default function MockupPanel() {
  const [activa, setActiva] = useState('noticias')
  const [guardado, setGuardado] = useState(false)
  const seccion = SECCIONES[activa]

  // Demostración: al agregar, muestra confirmación breve
  const simularGuardado = () => {
    setGuardado(true)
    const t = setTimeout(() => setGuardado(false), 1800)
    return () => clearTimeout(t)
  }

  useEffect(() => {
    if (!guardado) return
    const t = setTimeout(() => setGuardado(false), 1800)
    return () => clearTimeout(t)
  }, [guardado])

  return (
    <div style={wrap}>
      <style>{css}</style>

      {/* Barra superior tipo navegador */}
      <div style={chrome}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={dot('#FF5F57')} />
          <span style={dot('#FEBC2E')} />
          <span style={dot('#28C840')} />
        </div>
        <div style={urlBar}>panel.actualizatech.cl</div>
        <span style={{ fontSize: 10, color: C.gray, letterSpacing: '.04em' }}>ADMIN</span>
      </div>

      <div style={body}>
        {/* Navegación lateral */}
        <nav style={sidebar}>
          <p style={sidebarTitle}>Contenido</p>
          {Object.entries(SECCIONES).map(([clave, s]) => {
            const Icono = s.icono
            const act = clave === activa
            return (
              <button
                key={clave}
                onClick={() => setActiva(clave)}
                style={navBtn(act)}
                className="mp-nav"
              >
                <Icono size={14} />
                <span>{s.label}</span>
                {act && <span style={navMarker} />}
              </button>
            )
          })}

          <div style={sidebarFoot}>
            <div style={avatarRow}>
              <span style={avatar}>LR</span>
              <div style={{ lineHeight: 1.2 }}>
                <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: C.ink }}>Tu equipo</p>
                <p style={{ margin: 0, fontSize: 9.5, color: C.gray }}>Editor</p>
              </div>
            </div>
          </div>
        </nav>

        {/* Contenido */}
        <section style={content}>
          <header style={contentHead}>
            <div>
              <h4 style={h4}>{seccion.label}</h4>
              <p style={sub}>{seccion.items.length} entradas · actualizado hoy</p>
            </div>
            <button onClick={simularGuardado} style={addBtn} className="mp-add">
              {guardado ? <Check size={13} /> : <Plus size={13} />}
              {guardado ? 'Guardado' : 'Agregar'}
            </button>
          </header>

          <ul key={activa} style={list}>
            {seccion.items.map((item, i) => (
              <li
                key={item.titulo}
                className="mp-row"
                style={{ ...row, animationDelay: `${i * 90}ms` }}
              >
                <span style={rowBar(item.estado)} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={rowTitle}>{item.titulo}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
                    <span style={{ fontSize: 10, color: C.gray }}>{item.meta}</span>
                    <span style={chip(item.estado)}>{item.estado}</span>
                  </div>
                </div>
                <div className="mp-actions" style={actions}>
                  <span style={iconBtn}><Pencil size={12} color={C.amber} /></span>
                  <span style={iconBtn}><Trash2 size={12} color="#C0483F" /></span>
                </div>
              </li>
            ))}
          </ul>

          <p style={hint}>Edita cualquier contenido sin tocar una línea de código.</p>
        </section>
      </div>
    </div>
  )
}

/* ---------- estilos ---------- */

const wrap = {
  width: 560,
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

const body = { display: 'flex', height: 272 }

const sidebar = {
  width: 148,
  flexShrink: 0,
  background: C.soft,
  borderRight: `1px solid ${C.line}`,
  padding: '14px 10px',
  display: 'flex',
  flexDirection: 'column',
}

const sidebarTitle = {
  margin: '0 0 8px 6px',
  fontSize: 9.5,
  letterSpacing: '.12em',
  textTransform: 'uppercase',
  color: C.gray,
  fontWeight: 700,
}

const navBtn = (act) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  width: '100%',
  padding: '8px 10px',
  marginBottom: 3,
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: act ? 700 : 500,
  fontFamily: 'inherit',
  textAlign: 'left',
  color: act ? C.navy : C.gray,
  background: act ? '#fff' : 'transparent',
  boxShadow: act ? '0 1px 3px rgba(18,48,92,.10)' : 'none',
  transition: 'background .18s, color .18s',
})

const navMarker = {
  position: 'absolute',
  left: 0,
  top: 8,
  bottom: 8,
  width: 3,
  borderRadius: 2,
  background: C.amber,
}

const sidebarFoot = { marginTop: 'auto', paddingTop: 12, borderTop: `1px solid ${C.line}` }

const avatarRow = { display: 'flex', alignItems: 'center', gap: 8, padding: '0 6px' }

const avatar = {
  width: 26,
  height: 26,
  borderRadius: '50%',
  background: C.navy,
  color: '#fff',
  fontSize: 10,
  fontWeight: 700,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const content = {
  flex: 1,
  minWidth: 0,
  padding: '14px 16px 12px',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
}

const contentHead = {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  marginBottom: 12,
}

const h4 = { margin: 0, fontSize: 15, fontWeight: 700, color: C.ink }
const sub = { margin: '2px 0 0', fontSize: 10.5, color: C.gray }

const addBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 11,
  fontWeight: 700,
  padding: '6px 12px',
  borderRadius: 7,
  color: C.navy,
  background: 'rgba(217,154,53,.16)',
  transition: 'background .18s, transform .18s',
}

const list = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gap: 6,
  gridAutoRows: 'min-content',
  alignContent: 'start',
  flex: 1,
  overflow: 'hidden',
}

const row = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '9px 10px 9px 12px',
  border: `1px solid ${C.line}`,
  borderRadius: 9,
  background: '#fff',
  opacity: 0,
  animation: 'mpIn .42s ease forwards',
  transition: 'border-color .18s, transform .18s',
}

const rowBar = (estado) => ({
  position: 'absolute',
  left: 0,
  top: 8,
  bottom: 8,
  width: 3,
  borderRadius: 2,
  background: estado === 'Publicado' ? C.teal : C.amber,
})

const rowTitle = {
  margin: 0,
  fontSize: 12.5,
  fontWeight: 600,
  color: C.ink,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const chip = (estado) => ({
  fontSize: 8.5,
  fontWeight: 800,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  padding: '2px 6px',
  borderRadius: 999,
  color: estado === 'Publicado' ? C.teal : '#8A6314',
  background: estado === 'Publicado' ? 'rgba(31,111,99,.12)' : 'rgba(217,154,53,.18)',
})

const actions = { display: 'flex', gap: 4, opacity: 0.45, transition: 'opacity .18s' }

const iconBtn = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 24,
  height: 24,
  borderRadius: 6,
  background: C.soft,
}

const hint = {
  margin: '10px 0 0',
  paddingTop: 10,
  borderTop: `1px solid ${C.line}`,
  fontSize: 10,
  color: C.gray,
  textAlign: 'center',
  flexShrink: 0,
}

const css = `
@keyframes mpIn { from { opacity:0; transform: translateY(6px) } to { opacity:1; transform:none } }
.mp-row:hover { border-color: rgba(217,154,53,.55); transform: translateX(2px); }
.mp-row:hover .mp-actions { opacity: 1; }
.mp-nav:hover { background:#fff; color:${C.navy}; }
.mp-add:hover { background: rgba(217,154,53,.3); transform: translateY(-1px); }
@media (prefers-reduced-motion: reduce) {
  .mp-row { animation: none !important; opacity: 1 !important; }
}
`