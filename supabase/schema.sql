-- ============================================================
-- ACTUALIZATECH · ESQUEMA DE BASE DE DATOS (Supabase)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo → Run.
-- Se puede ejecutar más de una vez sin romper nada.
-- ============================================================

-- 1) Quién puede entrar al panel admin
create table if not exists public.admins (
  email text primary key
);
-- CAMBIA este correo si usarás otro para entrar al panel
insert into public.admins (email) values ('luis.roquetic@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where email = (auth.jwt() ->> 'email'));
$$;

-- 2) Prospectos y consultas (formulario web + negocios que tú contactas)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 1 and 120),
  negocio text check (char_length(negocio) <= 120),
  necesidad text check (char_length(necesidad) <= 60),
  contacto text not null check (char_length(contacto) between 3 and 120),
  mensaje text check (char_length(mensaje) <= 2000),
  origen text not null default 'formulario web' check (char_length(origen) <= 60),
  estado text not null default 'nuevo'
    check (estado in ('nuevo', 'contactado', 'reunion', 'propuesta', 'ganado', 'perdido')),
  proximo_contacto date,
  notas text
);

-- 3) Clientes
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  negocio text,
  whatsapp text,
  email text,
  plan text check (plan in ('Landing', 'Sitio Pro', 'Personalizado', 'Otro')),
  monto_proyecto integer default 0,
  mantencion_mensual integer default 0,
  estado_pago text not null default 'pendiente' check (estado_pago in ('al día', 'pendiente', 'atrasado')),
  fecha_inicio date default current_date,
  testimonio text,
  notas text,
  lead_id uuid references public.leads (id) on delete set null
);

-- 4) Sitios publicados (seguimiento)
create table if not exists public.sitios (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  cliente_id uuid references public.clientes (id) on delete cascade,
  nombre text not null,
  url text not null,
  hosting text,
  repositorio text,
  dominio_vence date,
  ultimo_estado text,
  ultima_revision timestamptz,
  notas text
);

-- 5) Seguridad (RLS): nadie ve nada salvo el admin.
--    Los visitantes del sitio SOLO pueden crear una consulta nueva.
alter table public.admins enable row level security;
alter table public.leads enable row level security;
alter table public.clientes enable row level security;
alter table public.sitios enable row level security;

drop policy if exists "visitantes crean consultas" on public.leads;
create policy "visitantes crean consultas" on public.leads
  for insert to anon
  with check (estado = 'nuevo' and origen = 'formulario web' and notas is null and proximo_contacto is null);

drop policy if exists "admin gestiona leads" on public.leads;
create policy "admin gestiona leads" on public.leads
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin gestiona clientes" on public.clientes;
create policy "admin gestiona clientes" on public.clientes
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin gestiona sitios" on public.sitios;
create policy "admin gestiona sitios" on public.sitios
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin ve admins" on public.admins;
create policy "admin ve admins" on public.admins
  for select to authenticated using (public.is_admin());

-- Índices útiles
create index if not exists leads_estado_idx on public.leads (estado, created_at desc);
create index if not exists sitios_cliente_idx on public.sitios (cliente_id);
