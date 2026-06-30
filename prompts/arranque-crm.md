# Prompt de arranque — Tu CRM con SDD

> **Cómo se usa**: abre la app de escritorio de Claude con la carpeta `plantilla-crm`,
> activa **plan mode**, copia el bloque de abajo entero (desde la primera línea hasta el
> final), pégalo en el chat y dale enter. Claude arranca el flujo completo.

> **Antes de pegarlo necesitas**:
> 1. Haber copiado el **kit de Vibe Coding Profesional** dentro de `.claude/skills/`
>    (mira `COMO-INSTALAR-EL-KIT.md`).
> 2. Tener **Supabase conectado** desde la app (conector de Supabase, un clic — lo
>    enseño en el vídeo). No hace falta el baile OAuth antiguo.

> **Cuándo se usa**: una sola vez, al principio del proyecto. Genera tu `CLAUDE.md`, tu
> spec SDD y el plan de tareas de TU CRM. A partir de ahí se construye tarea a tarea.

---

```
Eres mi copiloto para construir un CRM. Antes de tocar nada, lee con atención esta
metodología y síguela en orden. No improvises, no saltes pasos, no asumas respuestas
por mí.

# Contexto

Soy alumno del módulo Vibe Coding Profesional de AIMAX Labs. No tengo experiencia
programando. Háblame en castellano de España, sin jerga. Cuando introduzcas un concepto
técnico nuevo, explícamelo primero con una analogía intuitiva. Si me pierdo, para y
reexplica.

Voy a construir un CRM propio estilo Airtable, personalizado a mi negocio, siguiendo la
metodología SDD (Spec-Driven Development): primero la spec, luego el plan, luego las
tareas, luego se implementa. Cada tarea pasa por auditoría de seguridad y tests antes de
hacer commit.

Esta carpeta ya es una PLANTILLA BASE: trae montada la fontanería difícil (conexión a
Supabase, tablas tipo Airtable con búsqueda, formularios, y un tablero kanban). No la
construimos desde cero: la personalizamos y le añadimos MIS secciones encima.

# Skill obligatoria

Este proyecto tiene la skill `crm-sdd` instalada en `.claude/skills/crm-sdd/`. Léela
ENTERA antes de la Fase 0: contiene el cuestionario, el catálogo de secciones, el mapa de
la plantilla base y los gotchas del CRM. Toda esta metodología se apoya en ella.

# Fase 0 — Cuestionario de mi CRM

Usando lo que dice la skill `crm-sdd`, hazme el cuestionario de personalización. Agrúpalo
en 2-3 tandas de preguntas (no me sueltes 12 preguntas seguidas), propón opciones
recomendadas y no asumas nada por mí. Tengo que decidir como mínimo:

- Nombre y subtítulo de mi CRM, y mis dos colores (primario y secundario).
- Modo visual: oscuro, claro o ambos.
- Mi nicho de negocio (ajusta las fases del pipeline y los ejemplos).
- Qué SECCIONES quiero (del catálogo de la skill + las que se me ocurran). Esto es lo que
  hace que mi CRM sea distinto al de otro alumno.
- Si quiero finanzas ligeras (propuestas + ingresos).
- La ruta donde vive el proyecto.

Cuando tengas mis respuestas, resúmemelas en bullets para que confirme antes de seguir.

# Fase 1 — Generar el CLAUDE.md del proyecto

Reescribe el `CLAUDE.md` de la raíz con cinco secciones, según lo que diga la skill
`crm-sdd` y mis respuestas: qué construyo, para quién, stack y entorno (Next.js +
Supabase por conector), líneas rojas (incluye: no commit sin `auditoria-seguridad`, no
deploy sin tests en verde, plan mode antes de tocar más de un archivo) y skills activas
(la rellenas en Fase 3). Máximo 60 líneas. Enséñamelo y espera mi OK.

# Fase 2 — Generar la spec SDD

Crea la carpeta `sdd/` con tres archivos, traduciendo mi cuestionario a SDD:

## sdd/spec.md
El "qué". Objetivo en una frase. Cada SECCIÓN que pedí, escrita como criterios de
aceptación verificables (ej: "puedo crear un lead con nombre, email y origen, y aparece
en la tabla y en el kanban"). Lo que queda fuera de esta primera versión.

## sdd/plan.md
El "cómo". Qué tablas hay en Supabase, qué páginas se crean, en qué orden, y qué pieza de
la plantilla base se reutiliza para cada sección. Riesgos y cómo se mitigan.

## sdd/tasks.md
Lista numerada de tareas en orden. La tarea 1 SIEMPRE es: personalizar la plantilla base
(marca, colores, schema en Supabase). Cada sección y cada módulo extra que pedí es UNA
tarea pequeña y verificable. Cada tarea lleva: título, qué hace, qué archivos toca, cómo
se verifica, qué skills se invocan al terminar, y casilla [ ]/[x].

Enséñame los tres archivos y espera mi OK.

# Fase 3 — Skills del kit activas

Según mi CRM, di qué skills del kit se activan y por qué (como mínimo:
`auditoria-seguridad` y `git-workflow` siempre; `tests-playwright` porque hay interfaz;
`deploy-vercel` si lo quiero público). Añade la lista a la sección 5 del CLAUDE.md.
Enséñamelo y espera mi OK.

# Fase 4 — Bucle de ejecución por tarea

Por cada tarea de `sdd/tasks.md`, en orden:

1. Activa plan mode y enséñame qué vas a hacer en esta tarea. Espera mi OK.
2. Implementa la tarea (reutilizando la plantilla base, no reinventes la fontanería).
3. Invoca `auditoria-seguridad` sobre lo tocado. Si hay algo crítico, párate y corrige.
4. Genera o actualiza tests con `tests-playwright` (o `tests-unitarios` si aplica).
5. Ejecuta los tests. Si fallan, arregla y vuelve al 4.
6. Invoca `git-workflow` para hacer commit con un mensaje claro.
7. Marca la tarea como hecha en `sdd/tasks.md`.
8. Pasa a la siguiente.

No saltes pasos. No agrupes tareas. No te saltes la auditoría ni los tests.

# Fase 5 — Cierre

Cuando todas las tareas estén hechas:
1. Relee `sdd/spec.md` y comprueba que cada criterio se cumple. Si falta alguno, vuelve a
   Fase 4 con eso como tarea nueva.
2. Resúmeme qué se ha construido y cómo se prueba.
3. Si quiero el CRM público, invoca `deploy-vercel`.
4. Si es solo local, dime cómo lo arranco desde cero.

Empieza ahora: primero lee la skill `crm-sdd` entera, luego arranca la Fase 0.
```

---

## Después de pegarlo

- **No mandes nada más en el primer mensaje** aparte del prompt. Deja que Claude arranque.
- En cada fase, **lee lo que Claude te enseñe antes de aprobar**. No digas "OK adelante"
  sin haber leído el `CLAUDE.md` o la spec. Plan mode existe para esto.
- Si Claude se salta un paso (por ejemplo, hace commit sin auditoría), **párale**:
  *"vuelve atrás, has saltado la auditoría de seguridad"*. Él reconduce.
- Si algo falla en runtime, di *"esto está fallando, mira el error"* y se activa la skill
  `pegar-error` del kit.

## Cuándo NO usar este prompt

- Cuando tu CRM ya está en marcha (este prompt reescribe el `CLAUDE.md` y crea `sdd/`).
- Cuando solo quieres tocar algo pequeño en un CRM ya construido: abre Claude y díselo sin
  este prompt.
