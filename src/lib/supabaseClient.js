import { createClient } from '@supabase/supabase-js'

// Cliente real de Supabase. Se carga solo cuando se necesita
// (al enviar el formulario o al entrar a /admin) para que el sitio cargue rápido.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && anonKey ? createClient(url, anonKey) : null
