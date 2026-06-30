# Mi CRM — plantilla base

Plantilla base de un CRM estilo Airtable (Next.js 15 + Supabase + Tailwind) del módulo
**Vibe Coding Profesional** de AIMAX Labs. No es un CRM cerrado: es el punto de partida que
**tú personalizas y amplías** hablando con Claude, siguiendo la metodología SDD.

Trae ya montado y funcionando: **Dashboard**, **Pipeline** (kanban con arrastrar y soltar),
**Leads** y **Tareas**. Lo demás (Empresas, Contactos, Interacciones, finanzas, o lo que se
te ocurra) lo añades como tareas SDD.

## Cómo se arranca (resumen — el paso a paso está en el vídeo de la clase)

1. Abre **esta carpeta** con la app de escritorio de Claude.
2. Copia el **kit de Vibe Coding Profesional** dentro de `.claude/skills/` de este proyecto
   (no en global). Está en [github.com/david-ai-pro/skills-vibe-coding](https://github.com/david-ai-pro/skills-vibe-coding).
3. Conecta **Supabase** desde la app (conector, un clic, sin modo solo-lectura) y crea las
   tablas: pídeselo a Claude o pega `supabase/schema.sql` en el SQL Editor de Supabase y dale Run.
4. Crea tu proyecto en [Supabase](https://supabase.com), copia `.env.example` a
   `.env.local` y pega tus credenciales (Settings → API).
5. Activa **plan mode**, copia el prompt de `prompts/arranque-crm.md` y pégalo en el chat.

A partir de ahí Claude te hace el cuestionario, escribe la spec de tu CRM y lo construye
contigo tarea a tarea, pasando cada una por auditoría de seguridad, tests y commit.

## Arrancar en local

```bash
npm install        # en Windows puede tardar 2-5 min en silencio; pnpm install es más rápido
npm run dev        # http://localhost:3000
```

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind · Supabase · dnd-kit

## Licencia

MIT · [AIMAX Labs](https://github.com/david-ai-pro) · [@david_ai_pro](https://instagram.com/david_ai_pro)
