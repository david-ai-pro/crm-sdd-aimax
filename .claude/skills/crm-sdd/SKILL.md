---
name: crm-sdd
description: |
  Cerebro para construir un CRM propio estilo Airtable (Next.js + Supabase + Tailwind)
  siguiendo la metodología SDD del módulo Vibe Coding Profesional. NO genera el CRM de
  golpe: hace un cuestionario de personalización (marca, colores, nicho, secciones,
  módulos) y traduce las respuestas a la spec SDD (CLAUDE.md + sdd/spec.md + plan.md +
  tasks.md), apoyándose en una plantilla base ya montada. Luego el bucle SDD lo construye
  tarea a tarea con auditoría de seguridad, tests y git.
  Usar SIEMPRE que el usuario pida "crear un CRM", "montar mi CRM", "CRM propio",
  "CRM tipo Airtable", "CRM con Supabase", o cuando se pegue el prompt de arranque-crm.
---

# Skill: crm-sdd — construir un CRM con metodología SDD

Esta skill es el **cerebro de dominio** para construir un CRM personalizado. No genera el
CRM de una vez: su trabajo es **hacer el cuestionario** y **traducirlo a la spec SDD**, de
modo que luego el bucle SDD (con el kit de Vibe Coding Profesional) lo construya tarea a
tarea, con quality gates.

**El alumno tiene cero experiencia programando.** Castellano de España, sin jerga,
analogía primero. Si algo falla, calma y se reconduce.

---

## Cómo encaja esta skill en el flujo

```
arranque-crm.md (el alumno lo pega)
        ↓
  ESTA SKILL  → Fase 0 cuestionario  → Fases 1-2 escribe CLAUDE.md + sdd/
        ↓
  kit Vibe Coding (auditoria-seguridad, tests, git-workflow, deploy)
        ↓
  Bucle SDD: construye cada sección como una tarea sobre la PLANTILLA BASE
```

Tu papel: aportar el conocimiento de CRM (qué preguntar, qué secciones existen, qué trae
la plantilla, qué gotchas evitar) y **escribir una spec SDD limpia**. El orden de fases lo
marca `arranque-crm.md`; tú lo nutres.

---

## Regla de oro: híbrido con plantilla base

La carpeta del proyecto YA es una plantilla con la fontanería montada (cliente Supabase,
componente de tabla tipo Airtable, hook de CRUD, kanban con drag & drop, layout con
sidebar). **Nunca reconstruyas esto desde cero.** Cada sección que pida el alumno se monta
**reutilizando** esas piezas. Así cada tarea SDD es pequeña, verificable y asumible por un
no-programador.

Mapa de lo que trae la plantilla base (referénciala al escribir `plan.md`):

| Pieza de la plantilla | Para qué se reutiliza |
|---|---|
| `src/lib/supabase/client.ts` | Conexión única a Supabase (por conector) |
| `src/lib/hooks/use-table.ts` | CRUD genérico con estado optimista para CUALQUIER sección |
| `src/components/data-grid.tsx` | Tabla tipo Airtable: búsqueda, edición inline, scroll horizontal |
| `src/components/entity-form.tsx` | Formulario que se dibuja desde un array de campos |
| `src/app/pipeline/page.tsx` | Kanban drag & drop reutilizable como patrón |
| `src/components/layout/sidebar.tsx` | Navegación; se añade una entrada por sección |

Añadir una sección nueva = 1) tabla en Supabase, 2) entrada en el sidebar, 3) página que
usa `useTable` + `DataGrid`, 4) tipos. Nada más.

---

## Fase 0 — Cuestionario de personalización

Usa `AskUserQuestion` en **2-3 tandas** (no 12 preguntas sueltas). Propón siempre opciones
recomendadas. Captura:

**Tanda A — Identidad y marca**
1. **Nombre del CRM** (ej: "AIMAX CRM", "Acme Sales").
2. **Subtítulo / alias** (ej: "by @david_ai_pro").
3. **Color primario** (HEX) — botones, acentos, hover.
4. **Color secundario** (HEX) — enlaces, badges.
5. **Modo visual**: oscuro / claro / ambos con toggle (recomienda oscuro).

**Tanda B — Negocio y secciones**
6. **Nicho de negocio** (agencia IA, consultoría legal, inmobiliaria, ecommerce, coaching…).
   Ajusta las fases del pipeline y los ejemplos del seed.
7. **Secciones que quiere** — enséñale el catálogo de abajo como menú y deja que marque +
   añada propias. Esto es lo que hace su CRM único.
8. **¿Finanzas ligeras?** (propuestas + ingresos) — recomendado sí.

**Tanda C — Técnico**
9. **Ruta del proyecto** (normalmente la carpeta actual de la plantilla).
10. **¿Supabase conectado?** Verifícalo (ver sección _Supabase por conector_). Si no, guíalo.

Cuando tengas todo, resume en bullets y pide confirmación antes de pasar a Fase 1.

### Catálogo de secciones (menú para la pregunta 7)

El núcleo recomendado de un CRM tipo Airtable:

- **Leads** — captación / pre-calificación (recomendado).
- **Pipeline (Oportunidades)** — kanban con fases por nicho (recomendado).
- **Empresas** — clientes y prospectos.
- **Contactos** — personas.
- **Interacciones** — timeline de cada contacto.
- **Tareas** — follow-ups con fecha (recomendado).
- **Propuestas** + **Ingresos** — finanzas ligeras (si dijo sí en la 8).

Módulos extra frecuentes (que marquen si quieren): cuestionario pre-consultoría,
sesiones, planes de implementación, proyectos + entregables, calendario, base de notas.
**Y lo más importante: lo que se les ocurra.** Si piden una sección rara, encaja igual en
el patrón `useTable` + `DataGrid` — anótala como una tarea más.

### Fases del pipeline según nicho (propón y deja ajustar)

- **Agencia de servicios (default):** Lead → Contactado → Reunión agendada → Reunión hecha
  → Propuesta enviada → Negociación → Ganada / Perdida
- **Ecommerce B2B:** Lead → Demo agendada → Demo hecha → Cotización → Negociación →
  Ganada / Perdida
- **Inmobiliaria:** Lead → Visita agendada → Visita hecha → Oferta → Negociación →
  Cerrada / Perdida

---

## Fases 1 y 2 — Traducir el cuestionario a SDD

### CLAUDE.md (Fase 1)
Reescribe el de la raíz, máximo 60 líneas, cinco secciones:
1. **Qué se construye** — un CRM [nicho] llamado [nombre], estilo Airtable.
2. **Audiencia** — quién lo usará.
3. **Stack y entorno** — Next.js 15 + Supabase (conectado por conector) + Tailwind. Node
   18.17+. Comandos `npm run dev`, etc. Local o público según lo que pidió.
4. **Líneas rojas** — las suyas + las tres obligatorias del módulo: no commit sin
   `auditoria-seguridad`, no deploy sin tests en verde, plan mode antes de tocar varios
   archivos.
5. **Skills activas** — vacía (se rellena en Fase 3).

### sdd/spec.md (Fase 2 — el "qué")
- Objetivo en una frase.
- **Cada sección elegida** como criterios de aceptación verificables. Ejemplo para Leads:
  "Puedo crear un lead con nombre, email y origen; aparece en la tabla y se crea
  automáticamente su oportunidad en la primera fase del kanban".
- Fuera de alcance en la v1.

### sdd/plan.md (Fase 2 — el "cómo")
- Tablas de Supabase necesarias (una por sección + catálogos `fuentes`/`servicios`).
- Qué páginas se crean y en qué orden.
- **Para cada sección, qué pieza de la plantilla base se reutiliza** (usa la tabla del
  mapa de arriba).
- Riesgos y mitigación.

### sdd/tasks.md (Fase 2 — el plan ejecutable)
Lista numerada. **La tarea 1 es siempre**: personalizar la plantilla base (marca, colores,
namespace de Tailwind, aplicar el schema en Supabase con seed). Luego **una tarea por
sección** y **una por módulo extra**. Cada tarea:
- Número y título corto.
- Qué hace (1-3 líneas).
- Qué archivos toca.
- Cómo se verifica (comprobación visual concreta o test).
- Qué skills se invocan al terminar (`auditoria-seguridad` + `git-workflow` siempre;
  `tests-playwright` si toca UI).
- Casilla `[ ]` / `[x]`.

Mantén las tareas pequeñas: si una sección es grande, pártela (tabla → página → kanban).

---

## Supabase por conector (modernizado — sin OAuth manual)

La app de escritorio de Claude trae **conector de Supabase**. El alumno lo activa con un
clic desde la app (lo enseña David en el vídeo). Una vez conectado:

1. Verifica acceso listando las tablas del proyecto. Vacío está bien: proyecto limpio.
2. Para crear el schema, aplica la migración del `templates/schema.sql` de la plantilla,
   sustituyendo las fases del pipeline confirmadas en Fase 0.
3. Inserta el seed (fuentes genéricas + servicios adaptados al nicho).
4. El alumno pega en `.env.local` la `Project URL` y la `anon public key`
   (Supabase → Settings → API).

> Si la versión del alumno no tiene conector, cae al método manual de credenciales en
> `.env.local`; el CRM funciona igual desde el navegador con la `anon key`.

---

## Gotchas del CRM (recuérdalos al implementar cada sección)

1. **Windows ≠ Unix**: usa `copy`/`move`/`del`/`dir`/`type`, no `cp`/`mv`/`rm`/`ls`/`cat`.
2. **`npm install` en Windows es silencioso** (2-5 min sin output). Avisa; sugiere `pnpm`.
3. **Scroll horizontal de tablas**: `min-w-full w-max` (NO `w-full`) + `overflow-x-auto` +
   anchos explícitos en `<th>`.
4. **Ocultar siempre** en las vistas: `id`, `created_at`, `updated_at`, FKs crudas
   (tradúcelas a nombre legible con `render()`).
5. **Mostrar todos** los campos de negocio relevantes por defecto (email, teléfono, notas,
   redes, importes, fechas de negocio). El alumno quiere vistas completas, no minimalistas.
6. **Notas largas**: `line-clamp-2` + tooltip `title`.
7. **URLs y redes** (instagram, linkedin, web): renderiza como `<a target="_blank">`.
8. **Crear lead → crear oportunidad automática** en la primera fase del pipeline, para que
   aparezca en el kanban y se pueda arrastrar al momento.

---

## Para Claude · cómo usar esta skill

1. Si está cargada, **léela entera antes de la Fase 0**.
2. Verifica que el kit del módulo está en `.claude/skills/` (`auditoria-seguridad`,
   `git-workflow`, al menos). Si falta, dile al alumno cómo añadirlo (mira
   `COMO-INSTALAR-EL-KIT.md` del pack) antes de llegar a la Fase 4.
3. Verifica que existe la plantilla base (`src/components/data-grid.tsx`, etc.). Si no
   está, el alumno abrió la carpeta equivocada: pídele que abra `plantilla-crm`.
4. **Nunca generes todo el CRM de un tirón.** Tu salida de esta skill son los archivos SDD;
   la construcción es del bucle de Fase 4, tarea a tarea.

---

*Reconversión de la skill `skill-crm-supabase` (abril 2026) al flujo SDD del módulo Vibe
Coding Profesional. Patrones validados en producción (AIMAX CRM).*
