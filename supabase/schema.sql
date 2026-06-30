-- ============================================================
-- Mi CRM — Schema inicial v1
-- Aplícalo con el conector de Supabase (o pégalo en el SQL Editor de
-- Supabase y pulsa Run). El pipeline trae el default de "agencia de
-- servicios"; el prompt de arranque SDD lo re-genera según tu nicho.
-- ============================================================

create extension if not exists "uuid-ossp";

-- ============================================================
-- CATÁLOGOS
-- ============================================================

create table if not exists fuentes (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null unique,
  tipo text check (tipo in ('rrss','web','referido','cold_outreach','comunidad','evento','otro')) default 'otro',
  color text default '#7c5cfc',
  activo boolean default true,
  created_at timestamptz default now()
);

create table if not exists servicios (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  descripcion text,
  categoria text default 'otro',
  precio_base numeric(10,2),
  moneda text default 'EUR',
  activo boolean default true,
  created_at timestamptz default now()
);

-- ============================================================
-- NÚCLEO CRM
-- ============================================================

create table if not exists empresas (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  sector text,
  tamano text check (tamano in ('1','2-10','11-50','51-200','201-500','500+')) default '1',
  pais text,
  web text,
  logo_url text,
  notas text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists contactos (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  apellidos text,
  email text,
  telefono text,
  cargo text,
  instagram text,
  linkedin text,
  empresa_id uuid references empresas(id) on delete set null,
  empresa_nombre text,
  notas text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists leads (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  email text,
  telefono text,
  empresa text,
  mensaje text,
  fuente_id uuid references fuentes(id) on delete set null,
  estado text check (estado in ('nuevo','contactado','calificado','descartado','convertido')) default 'nuevo',
  contacto_id uuid references contactos(id) on delete set null,
  owner text default 'Me',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- OPORTUNIDADES (PIPELINE)
-- Fases default de "agencia de servicios". Si tu nicho es otro,
-- el prompt de arranque SDD cambia esta lista y los tipos de TS.
-- ============================================================

create table if not exists oportunidades (
  id uuid primary key default uuid_generate_v4(),
  titulo text not null,
  empresa_id uuid references empresas(id) on delete set null,
  contacto_id uuid references contactos(id) on delete set null,
  servicio_id uuid references servicios(id) on delete set null,
  valor numeric(10,2) default 0,
  moneda text default 'EUR',
  probabilidad int default 20 check (probabilidad between 0 and 100),
  fase text not null default 'lead' check (fase in ('lead','contactado','reunion_agendada','reunion_hecha','propuesta_enviada','negociacion','ganada','perdida')),
  motivo_perdida text,
  fecha_cierre_estimada date,
  fecha_cierre_real date,
  notas text,
  owner text default 'Me',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists interacciones (
  id uuid primary key default uuid_generate_v4(),
  tipo text not null check (tipo in ('llamada','email','reunion','dm','whatsapp','nota','otro')),
  titulo text not null,
  descripcion text,
  fecha timestamptz default now(),
  contacto_id uuid references contactos(id) on delete cascade,
  empresa_id uuid references empresas(id) on delete cascade,
  oportunidad_id uuid references oportunidades(id) on delete cascade,
  lead_id uuid references leads(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists tareas (
  id uuid primary key default uuid_generate_v4(),
  titulo text not null,
  descripcion text,
  fecha_vencimiento timestamptz,
  prioridad text check (prioridad in ('baja','media','alta','urgente')) default 'media',
  completada boolean default false,
  completada_en timestamptz,
  oportunidad_id uuid references oportunidades(id) on delete cascade,
  contacto_id uuid references contactos(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  owner text default 'Me',
  created_at timestamptz default now()
);

-- ============================================================
-- FINANZAS LIGERAS (las páginas se añaden por SDD si las quieres)
-- ============================================================

create table if not exists propuestas (
  id uuid primary key default uuid_generate_v4(),
  titulo text not null,
  oportunidad_id uuid references oportunidades(id) on delete cascade,
  importe numeric(10,2) not null,
  moneda text default 'EUR',
  estado text check (estado in ('borrador','enviada','aceptada','rechazada','expirada')) default 'borrador',
  enviada_en timestamptz,
  aceptada_en timestamptz,
  url_documento text,
  notas text,
  created_at timestamptz default now()
);

create table if not exists ingresos (
  id uuid primary key default uuid_generate_v4(),
  concepto text not null,
  empresa_id uuid references empresas(id) on delete set null,
  oportunidad_id uuid references oportunidades(id) on delete set null,
  servicio_id uuid references servicios(id) on delete set null,
  importe numeric(10,2) not null,
  moneda text default 'EUR',
  fecha date not null default current_date,
  estado text check (estado in ('pendiente','cobrado','cancelado')) default 'pendiente',
  notas text,
  created_at timestamptz default now()
);

-- ============================================================
-- TRIGGERS
-- ============================================================

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_empresas_updated before update on empresas
  for each row execute function set_updated_at();
create trigger trg_contactos_updated before update on contactos
  for each row execute function set_updated_at();
create trigger trg_leads_updated before update on leads
  for each row execute function set_updated_at();
create trigger trg_oportunidades_updated before update on oportunidades
  for each row execute function set_updated_at();

-- ============================================================
-- ÍNDICES
-- ============================================================

create index if not exists idx_leads_estado on leads(estado);
create index if not exists idx_oportunidades_fase on oportunidades(fase);
create index if not exists idx_tareas_vencimiento on tareas(fecha_vencimiento) where completada = false;
create index if not exists idx_interacciones_fecha on interacciones(fecha desc);

-- ============================================================
-- SEED MÍNIMO (canales de captación genéricos)
-- Los servicios los siembra el prompt SDD según tu nicho.
-- ============================================================

insert into fuentes (nombre, tipo) values
  ('Instagram', 'rrss'),
  ('Web', 'web'),
  ('Referido', 'referido'),
  ('Cold outreach', 'cold_outreach'),
  ('Comunidad', 'comunidad')
on conflict (nombre) do nothing;
