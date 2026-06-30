# Mi CRM — plantilla base (Vibe Coding Profesional)

> El prompt de arranque SDD REESCRIBE este archivo en la Fase 1 con los datos de tu CRM.
> Por ahora es solo una base para que el proyecto arranque y Claude se sitúe.

## Qué se construye
Un CRM personalizable estilo Airtable. Base que ya trae: Dashboard, Pipeline (kanban),
Leads y Tareas. Las demás secciones se añaden con el flujo SDD.

## Audiencia
Tú (y tu negocio). Alumno sin experiencia programando: explica con analogías, sin jerga.

## Stack y entorno
- Next.js 15 + React 19 + TypeScript + Tailwind.
- Supabase (Postgres) conectado por el conector de la app de escritorio.
- Node 18.17+. Comandos: `npm install`, luego `npm run dev` → http://localhost:3000.
- El schema está en `supabase/schema.sql`.

## Líneas rojas (obligatorias del módulo)
- No hacer commit sin pasar antes la skill `auditoria-seguridad`.
- No hacer deploy sin tests en verde.
- Plan mode obligatorio antes de cualquier cambio que toque más de un archivo.

## Skills activas en este proyecto
- `crm-sdd` — cuestionario de personalización → genera la spec SDD. (instalada)
- El resto (`auditoria-seguridad`, `git-workflow`, `tests-*`, `deploy-*`) se añaden
  copiando el kit de Vibe Coding Profesional en `.claude/skills/`.
