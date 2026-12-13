# Actualizatech

Sitio web de Actualizatech (soluciones digitales para pymes de Chile) con panel de administración propio en `/admin`.

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · Supabase (formulario y panel) · Vercel (hosting)

## Ejecutar en local

```bash
pnpm install
cp .env.example .env.local   # y completa los datos de Supabase
pnpm dev                     # http://localhost:5173  ·  panel: http://localhost:5173/admin
```

Sin `.env.local` el sitio funciona igual: el formulario de contacto abre WhatsApp y `/admin` muestra cómo conectarlo.

## Conectar Supabase (una sola vez)

1. Crea un proyecto gratis en supabase.com (región São Paulo, la más cercana a Chile).
2. **SQL Editor → New query**: pega `supabase/schema.sql` y presiona **Run**. Crea las tablas `leads`, `clientes`, `sitios` y `admins` con seguridad RLS.
3. **Authentication → Users → Add user**: crea tu usuario con `luis.roquetic@gmail.com` y una contraseña segura.
4. **Authentication → Sign In / Providers → Email**: desactiva *Allow new users to sign up*, para que nadie más pueda registrarse.
5. **Project Settings → API**: copia *Project URL* y la clave *anon public* en `.env.local` y en Vercel (**Settings → Environment Variables**) como `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. Vuelve a desplegar.

> La clave `anon` es pública por diseño. Lo que protege tus datos son las políticas RLS: los visitantes solo pueden **crear** una consulta, y solo el correo de la tabla `admins` puede leer o modificar.

## Dónde cambiar cosas

| Quiero cambiar… | Archivo |
|---|---|
| WhatsApp, correo, Instagram, cupos de lanzamiento | `src/config.js` |
| Precios y qué incluye cada plan | `src/components/Pricing.jsx` |
| Proyectos y capturas | `src/components/Projects.jsx` y `public/img/` |
| Capturas que rotan en el hero | `SHOWCASE` en `src/components/Hero.jsx` |
| Preguntas frecuentes | `src/components/FAQ.jsx` |
| Pasos del proceso | `src/components/HowWeWork.jsx` |
| Plantillas de WhatsApp del panel | `src/admin/templates.js` |

## Estructura

```
src/
  config.js              datos de contacto y precios de lanzamiento
  App.jsx                orden de las secciones y ruta /admin
  components/            secciones del sitio
  admin/Admin.jsx        panel: resumen, prospectos, clientes, sitios
  admin/templates.js     mensajes de WhatsApp
  lib/                   conexión a Supabase (se carga solo cuando hace falta)
supabase/schema.sql      base de datos y seguridad
vercel.json              rutas de /admin y cabeceras de seguridad
```

## Desplegar

Cada `git push` a `main` despliega solo en Vercel. Antes de subir, revisa con `pnpm build` que no haya errores.
