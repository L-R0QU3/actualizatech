// Variables definidas en .env.local (local) y en Vercel → Settings → Environment Variables.
// Si faltan, el sitio sigue funcionando: el formulario deriva a WhatsApp
// y el panel admin muestra cómo configurarlo.
export const supabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
)

export const loadSupabase = () => import('./supabaseClient').then((m) => m.supabase)
