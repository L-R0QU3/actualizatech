import { useEffect, useRef, useState } from 'react'

// Devuelve [ref, visible]: visible pasa a true cuando el elemento entra en pantalla.
// Con "movimiento reducido" activado, se considera visible desde el inicio.
export default function useInView(threshold = 0.35) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, visible]
}
