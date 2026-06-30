"use client";

import { useState } from "react";
import {
  DndContext, DragEndEvent, DragOverlay, PointerSensor,
  useDraggable, useDroppable, useSensor, useSensors,
} from "@dnd-kit/core";
import { Plus } from "lucide-react";
import { useTable } from "@/lib/hooks/use-table";
import { Oportunidad, FASES_PIPELINE, FaseOportunidad, Empresa, Servicio } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { EntityForm } from "@/components/entity-form";

function Card({ op, empresaNombre }: { op: Oportunidad; empresaNombre?: string }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: op.id });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`crm-card p-3 cursor-grab active:cursor-grabbing hover:border-crm-accent/50 transition-all ${isDragging ? "opacity-30" : ""}`}
    >
      <div className="font-medium text-sm mb-2">{op.titulo}</div>
      {empresaNombre && <div className="text-xs text-crm-muted mb-2">{empresaNombre}</div>}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-crm-accent">
          {formatCurrency(op.valor ?? 0, op.moneda)}
        </span>
        <span className="text-xs text-crm-muted">{op.probabilidad}%</span>
      </div>
    </div>
  );
}

function Column({ fase, ops, empresas }: {
  fase: (typeof FASES_PIPELINE)[number];
  ops: Oportunidad[];
  empresas: Empresa[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: fase.id });
  const total = ops.reduce((s, o) => s + Number(o.valor ?? 0), 0);

  return (
    <div
      ref={setNodeRef}
      className={`crm-card flex flex-col min-w-[280px] w-[280px] max-h-full transition-colors ${isOver ? "border-crm-accent shadow-glow" : ""}`}
    >
      <div
        className="px-3 py-2 border-b border-crm-border flex items-center justify-between"
        style={{ borderLeftColor: fase.color, borderLeftWidth: 3 }}
      >
        <div>
          <div className="font-semibold text-sm" style={{ color: fase.color }}>{fase.label}</div>
          <div className="text-[10px] text-crm-muted">
            {ops.length} · {formatCurrency(total)}
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {ops.map((op) => (
          <Card key={op.id} op={op} empresaNombre={empresas.find((e) => e.id === op.empresa_id)?.nombre} />
        ))}
        {ops.length === 0 && (
          <div className="text-center text-xs text-crm-muted py-6">Arrastra aquí</div>
        )}
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const { rows, loading, insert, update } = useTable<Oportunidad>("oportunidades");
  const { rows: empresas } = useTable<Empresa>("empresas", "nombre");
  const { rows: servicios } = useTable<Servicio>("servicios", "nombre");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = async (e: DragEndEvent) => {
    setActiveId(null);
    if (!e.over) return;
    const opId = e.active.id as string;
    const newFase = e.over.id as FaseOportunidad;
    const op = rows.find((r) => r.id === opId);
    if (!op || op.fase === newFase) return;
    await update(opId, { fase: newFase } as Partial<Oportunidad>);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    await insert(values as Partial<Oportunidad>);
    setModalOpen(false);
  };

  const totalPipeline = rows
    .filter((r) => r.fase !== "ganada" && r.fase !== "perdida")
    .reduce((s, o) => s + Number(o.valor ?? 0), 0);
  const valorPonderado = rows
    .filter((r) => r.fase !== "ganada" && r.fase !== "perdida")
    .reduce((s, o) => s + Number(o.valor ?? 0) * (o.probabilidad / 100), 0);

  const activeOp = activeId ? rows.find((r) => r.id === activeId) : null;

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Pipeline</h1>
          <p className="text-sm text-crm-muted mt-1">
            Total: <span className="text-crm-accent font-semibold">{formatCurrency(totalPipeline)}</span>
            {" · "}Ponderado: <span className="text-crm-accent2 font-semibold">{formatCurrency(valorPonderado)}</span>
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}><Plus size={16} /> Nueva oportunidad</Button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-crm-muted">Cargando pipeline...</div>
      ) : (
        <DndContext
          sensors={sensors}
          onDragStart={(e) => setActiveId(e.active.id as string)}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          <div className="flex gap-3 overflow-x-auto pb-4 flex-1">
            {FASES_PIPELINE.map((fase) => (
              <Column key={fase.id} fase={fase} ops={rows.filter((r) => r.fase === fase.id)} empresas={empresas} />
            ))}
          </div>
          <DragOverlay>
            {activeOp && <Card op={activeOp} empresaNombre={empresas.find((e) => e.id === activeOp.empresa_id)?.nombre} />}
          </DragOverlay>
        </DndContext>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nueva oportunidad" size="lg">
        <EntityForm
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          fields={[
            { key: "titulo", label: "Título", required: true },
            { key: "empresa_id", label: "Empresa", type: "select", options: empresas.map((e) => ({ value: e.id, label: e.nombre })) },
            { key: "servicio_id", label: "Servicio", type: "select", options: servicios.map((s) => ({ value: s.id, label: s.nombre })) },
            { key: "valor", label: "Valor (€)", type: "number" },
            { key: "probabilidad", label: "Probabilidad (%)", type: "number" },
            { key: "fase", label: "Fase", type: "select", options: FASES_PIPELINE.map((f) => ({ value: f.id, label: f.label })) },
            { key: "fecha_cierre_estimada", label: "Cierre estimado", type: "date" },
            { key: "notas", label: "Notas", type: "textarea" },
          ]}
        />
      </Modal>
    </div>
  );
}
