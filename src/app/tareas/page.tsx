"use client";

import { useState } from "react";
import { Plus, Check, Trash2, Pencil } from "lucide-react";
import { useTable } from "@/lib/hooks/use-table";
import { Tarea } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { EntityForm } from "@/components/entity-form";

const PRIORIDAD_COLORS: Record<string, string> = {
  baja: "bg-crm-muted/10 text-crm-muted border-crm-muted/30",
  media: "bg-crm-accent2/10 text-crm-accent2 border-crm-accent2/30",
  alta: "bg-crm-warning/10 text-crm-warning border-crm-warning/30",
  urgente: "bg-crm-danger/10 text-crm-danger border-crm-danger/30",
};

function groupByFecha(tareas: Tarea[]) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const manana = new Date(hoy); manana.setDate(manana.getDate() + 1);
  const proximos7 = new Date(hoy); proximos7.setDate(proximos7.getDate() + 7);

  const grupos = {
    vencidas: [] as Tarea[], hoy: [] as Tarea[], manana: [] as Tarea[],
    semana: [] as Tarea[], despues: [] as Tarea[], sinFecha: [] as Tarea[],
  };

  for (const t of tareas) {
    if (t.completada) continue;
    if (!t.fecha_vencimiento) { grupos.sinFecha.push(t); continue; }
    const f = new Date(t.fecha_vencimiento); f.setHours(0, 0, 0, 0);
    if (f < hoy) grupos.vencidas.push(t);
    else if (f.getTime() === hoy.getTime()) grupos.hoy.push(t);
    else if (f.getTime() === manana.getTime()) grupos.manana.push(t);
    else if (f <= proximos7) grupos.semana.push(t);
    else grupos.despues.push(t);
  }
  return grupos;
}

export default function TareasPage() {
  const { rows, loading, insert, update, remove } = useTable<Tarea>("tareas", "fecha_vencimiento");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Tarea | null>(null);

  const pendientes = rows.filter((r) => !r.completada);
  const completadas = rows.filter((r) => r.completada);
  const grupos = groupByFecha(pendientes);

  const toggleComplete = async (t: Tarea) => {
    await update(t.id, {
      completada: !t.completada,
      completada_en: !t.completada ? new Date().toISOString() : undefined,
    } as any);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    if (editing) await update(editing.id, values as Partial<Tarea>);
    else await insert(values as Partial<Tarea>);
    setModalOpen(false);
    setEditing(null);
  };

  const TareaItem = ({ t }: { t: Tarea }) => (
    <div className="crm-card p-3 flex items-start gap-3 hover:border-crm-accent/30 transition-colors group">
      <button
        onClick={() => toggleComplete(t)}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 shrink-0 transition-all ${
          t.completada ? "bg-crm-success border-crm-success" : "border-crm-border hover:border-crm-accent"
        }`}
      >
        {t.completada && <Check size={12} className="text-black" />}
      </button>
      <div className="flex-1 min-w-0">
        <div className={`font-medium text-sm ${t.completada ? "line-through text-crm-muted" : ""}`}>{t.titulo}</div>
        {t.descripcion && <div className="text-xs text-crm-muted mt-0.5 truncate">{t.descripcion}</div>}
        <div className="flex items-center gap-2 mt-2">
          <span className={`px-2 py-0.5 rounded-full text-[10px] border ${PRIORIDAD_COLORS[t.prioridad]}`}>{t.prioridad}</span>
          {t.fecha_vencimiento && <span className="text-[10px] text-crm-muted">{formatDate(t.fecha_vencimiento)}</span>}
        </div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => { setEditing(t); setModalOpen(true); }} className="p-1.5 rounded hover:bg-crm-accent/10 hover:text-crm-accent">
          <Pencil size={13} />
        </button>
        <button onClick={() => confirm("¿Eliminar tarea?") && remove(t.id)} className="p-1.5 rounded hover:bg-crm-danger/10 hover:text-crm-danger">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );

  const Grupo = ({ label, tareas, color }: { label: string; tareas: Tarea[]; color: string }) =>
    tareas.length > 0 ? (
      <div className="space-y-2">
        <h3 className="text-xs uppercase tracking-wider font-bold" style={{ color }}>
          {label} <span className="text-crm-muted">({tareas.length})</span>
        </h3>
        <div className="space-y-2">{tareas.map((t) => <TareaItem key={t.id} t={t} />)}</div>
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tareas</h1>
          <p className="text-sm text-crm-muted mt-1">
            {pendientes.length} pendientes · {completadas.length} completadas
          </p>
        </div>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}>
          <Plus size={16} /> Nueva tarea
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-crm-muted">Cargando...</div>
      ) : pendientes.length === 0 ? (
        <div className="crm-card p-10 text-center">
          <div className="text-crm-muted">No tienes tareas pendientes. ¡Enhorabuena!</div>
        </div>
      ) : (
        <div className="space-y-6">
          <Grupo label="Vencidas" tareas={grupos.vencidas} color="#ef4444" />
          <Grupo label="Hoy" tareas={grupos.hoy} color="#7c5cfc" />
          <Grupo label="Mañana" tareas={grupos.manana} color="#0fb5cc" />
          <Grupo label="Esta semana" tareas={grupos.semana} color="#8b5cf6" />
          <Grupo label="Más adelante" tareas={grupos.despues} color="#6b6b75" />
          <Grupo label="Sin fecha" tareas={grupos.sinFecha} color="#6b6b75" />
        </div>
      )}

      {completadas.length > 0 && (
        <details className="space-y-2">
          <summary className="cursor-pointer text-xs uppercase tracking-wider text-crm-muted">
            Completadas ({completadas.length})
          </summary>
          <div className="space-y-2 mt-3">{completadas.map((t) => <TareaItem key={t.id} t={t} />)}</div>
        </details>
      )}

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Editar tarea" : "Nueva tarea"}
        size="lg"
      >
        <EntityForm
          initial={editing ?? {}}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditing(null); }}
          fields={[
            { key: "titulo", label: "Título", required: true },
            { key: "descripcion", label: "Descripción", type: "textarea" },
            { key: "fecha_vencimiento", label: "Fecha vencimiento", type: "date" },
            { key: "prioridad", label: "Prioridad", type: "select", options: [
              { value: "baja", label: "Baja" },
              { value: "media", label: "Media" },
              { value: "alta", label: "Alta" },
              { value: "urgente", label: "Urgente" },
            ]},
          ]}
        />
      </Modal>
    </div>
  );
}
