import React, { createContext, useContext, useEffect, useState } from 'react'
import es from './es'
import en from './en'
import { SITE } from '../config'

const DICTS = { es, en }
const KEY = 'actualizatech-lang'
const LangContext = createContext({ t: es, lang: 'es', setLang: () => {} })

// Idioma inicial: el guardado; si no hay, español (el sitio es para Chile).
// Se puede forzar con ?lang=en en la URL, útil para compartir la versión en inglés.
function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q && DICTS[q]) return q
    const saved = localStorage.getItem(KEY)
    if (saved && DICTS[saved]) return saved
  } catch { /* sin acceso a localStorage */ }
  return 'es'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const t = DICTS[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'es-CL'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* sin acceso */ }
  }

  return <LangContext.Provider value={{ t, lang, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Formato de pesos chilenos según idioma: $59.990 en español, CLP $59,990 en inglés
export const money = (n, lang) =>
  lang === 'en'
    ? `CLP $${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n)}`
    : new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n)

// Fecha límite de lanzamiento en cada idioma
export const deadline = (lang) => (lang === 'en' ? 'March 31, 2027' : SITE.launchDeadline)
