-- ============================================================
-- ACTUALIZATECH · ESQUEMA DE BASE DE DATOS (Cloudflare D1 / SQLite)
-- Local:   pnpm db:local
-- Remoto:  pnpm db:remoto
-- Se puede ejecutar más de una vez sin romper nada.
-- ============================================================

-- Prospectos y consultas (formulario web + negocios que contactas tú)
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  nombre TEXT NOT NULL CHECK (length(nombre) BETWEEN 1 AND 120),
  negocio TEXT CHECK (negocio IS NULL OR length(negocio) <= 120),
  necesidad TEXT CHECK (necesidad IS NULL OR length(necesidad) <= 60),
  contacto TEXT NOT NULL CHECK (length(contacto) BETWEEN 3 AND 120),
  mensaje TEXT CHECK (mensaje IS NULL OR length(mensaje) <= 2000),
  origen TEXT NOT NULL DEFAULT 'formulario web' CHECK (length(origen) <= 60),
  estado TEXT NOT NULL DEFAULT 'nuevo'
    CHECK (estado IN ('nuevo', 'contactado', 'reunion', 'propuesta', 'ganado', 'perdido')),
  proximo_contacto TEXT,
  notas TEXT
);

-- Clientes
CREATE TABLE IF NOT EXISTS clientes (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  nombre TEXT NOT NULL,
  negocio TEXT,
  whatsapp TEXT,
  email TEXT,
  plan TEXT CHECK (plan IS NULL OR plan IN ('Landing', 'Sitio Pro', 'Personalizado', 'Otro')),
  monto_proyecto INTEGER NOT NULL DEFAULT 0,
  mantencion_mensual INTEGER NOT NULL DEFAULT 0,
  estado_pago TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado_pago IN ('al día', 'pendiente', 'atrasado')),
  fecha_inicio TEXT DEFAULT (date('now')),
  testimonio TEXT,
  notas TEXT,
  lead_id TEXT REFERENCES leads (id) ON DELETE SET NULL
);

-- Sitios publicados (seguimiento)
CREATE TABLE IF NOT EXISTS sitios (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  cliente_id TEXT REFERENCES clientes (id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  url TEXT NOT NULL,
  hosting TEXT,
  repositorio TEXT,
  dominio_vence TEXT,
  ultimo_estado TEXT,
  ultima_revision TEXT,
  notas TEXT
);

-- Agenda: tareas, notas y agendamientos (módulo Calendario y tareas)
CREATE TABLE IF NOT EXISTS tareas (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  titulo TEXT NOT NULL CHECK (length(titulo) BETWEEN 1 AND 160),
  notas TEXT,
  fecha TEXT NOT NULL,               -- AAAA-MM-DD
  hora TEXT,                         -- HH:MM (vacío = todo el día)
  duracion_min INTEGER NOT NULL DEFAULT 60,
  tipo TEXT NOT NULL DEFAULT 'tarea' CHECK (tipo IN ('tarea', 'reunion', 'entrega', 'seguimiento', 'recordatorio')),
  prioridad TEXT NOT NULL DEFAULT 'media' CHECK (prioridad IN ('alta', 'media', 'baja')),
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en curso', 'hecho')),
  lead_id TEXT REFERENCES leads (id) ON DELETE SET NULL,
  cliente_id TEXT REFERENCES clientes (id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS tareas_fecha_idx ON tareas (fecha, estado);

-- Control de abuso: intentos de login fallidos y envíos del formulario por IP
CREATE TABLE IF NOT EXISTS intentos (
  tipo TEXT NOT NULL,      -- 'login' | 'consulta'
  ip TEXT NOT NULL,
  momento INTEGER NOT NULL -- milisegundos
);

CREATE INDEX IF NOT EXISTS leads_estado_idx ON leads (estado, created_at DESC);
CREATE INDEX IF NOT EXISTS sitios_cliente_idx ON sitios (cliente_id);
CREATE INDEX IF NOT EXISTS intentos_idx ON intentos (tipo, ip, momento);
