# Actualizatech

Sitio web de Actualizatech (soluciones digitales para pymes de Chile) con panel de administración propio en `/admin`.

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · Cloudflare Pages (sitio) + Pages Functions (API) + D1 (base de datos)

Todo vive en una sola cuenta de Cloudflare: sin pausas por inactividad y sin costo mientras se esté en el plan gratis.

## Ejecutar en local

```bash
pnpm install
cp .dev.vars.ejemplo .dev.vars   # correo y contraseña del panel para pruebas
pnpm db:local                    # crea las tablas en la base D1 local
pnpm local                       # http://localhost:8788  ·  panel: http://localhost:8788/admin
```

`pnpm dev` (puerto 5173) sirve solo el diseño, sin API: el formulario mostrará el aviso de error y el panel no podrá entrar. Para probar todo, usa `pnpm local`.

## Publicar en Cloudflare (una sola vez)

```bash
npx wrangler login
npx wrangler d1 create actualizatech          # copia el database_id en wrangler.toml
pnpm db:remoto                                # crea las tablas en la base real
npx wrangler pages project create actualizatech --production-branch main
npx wrangler pages secret put ADMIN_EMAIL --project-name actualizatech
npx wrangler pages secret put ADMIN_PASSWORD --project-name actualizatech
npx wrangler pages secret put SESSION_SECRET --project-name actualizatech
pnpm publicar
```

- `SESSION_SECRET`: una cadena larga y aleatoria, por ejemplo `node -e "console.log(crypto.randomUUID()+crypto.randomUUID())"`.
- El sitio queda en `https://actualizatech.pages.dev`. Si Cloudflare asigna otro subdominio, cámbialo en `index.html`, `public/robots.txt` y `public/sitemap.xml`.
- Para el dominio propio: Cloudflare → Workers & Pages → actualizatech → **Custom domains**.

Después, cada cambio se publica con `pnpm publicar`. Si prefieres que cada `git push` publique solo, conecta el repositorio en Cloudflare → Workers & Pages → actualizatech → Settings → Builds (comando `pnpm build`, carpeta `dist`).

## Respaldo

`pnpm respaldo` descarga toda la base de datos en `respaldo-actualizatech.sql` (no se sube a GitHub).

## Seguridad

- El formulario público solo puede **crear** consultas (máximo 5 por hora por conexión, con campo trampa contra bots).
- El panel exige correo y contraseña guardados como *secrets* de Cloudflare; 5 intentos fallidos bloquean esa IP por 15 minutos.
- Sesión en cookie `HttpOnly`, `Secure`, `SameSite=Strict`, firmada y de 12 horas; toda escritura exige la cabecera `x-panel` y el mismo origen.
- Cada campo se valida en el servidor (`servidor/tablas.js`) y la base tiene restricciones `CHECK`.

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
| Campos y validaciones de la base | `db/schema.sql` y `servidor/tablas.js` |

## Estructura

```
src/
  config.js              datos de contacto y precios de lanzamiento
  App.jsx                orden de las secciones y ruta /admin
  components/            secciones del sitio
  admin/Admin.jsx        panel: resumen, prospectos, clientes, sitios
  admin/templates.js     mensajes de WhatsApp
  lib/api.js             llamadas a la API propia
functions/api/           API en Cloudflare Pages Functions
  consultas.js           formulario de contacto (público)
  admin/                 login, sesión, datos y revisión de sitios (protegido)
servidor/                validaciones y utilidades de la API
db/schema.sql            tablas de D1
wrangler.toml            proyecto de Cloudflare y enlace a la base D1
public/_headers          cabeceras de seguridad
```
