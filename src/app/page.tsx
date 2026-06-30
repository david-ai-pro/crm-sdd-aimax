"use client";

import { TrendingUp, Users, Target, Wallet, Sparkles } from "lucide-react";
import { useTable } from "@/lib/hooks/use-table";
import { Lead, Oportunidad, Tarea, Ingreso, FASES_PIPELINE } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  const { rows: leads } = useTable<Lead>("leads");
  const { rows: oportunidades } = useTable<Oportunidad>("oportunidades");
  const { rows: tareas } = useTable<Tarea>("tareas");
  const { rows: ingresos } = useTable<Ingreso>("ingresos");

  const now = new Date();
  const inicioMes = new Date(now.getFullYear(), now.getMonth(), 1);

  const leadsDelMes = leads.filter((l) => new Date(l.created_at) >= inicioMes).length;
  const dealsGanados = oportunidades.filter((o) => o.fase === "ganada").length;
  const oportunidadesActivas = oportunidades.filter(
    (o) => !["lead", "contactado", "perdida"].includes(o.fase as string)
  ).length;
  const facturadoMes = ingresos
    .filter((i) => i.estado === "cobrado" && new Date(i.fecha) >= inicioMes)
    .reduce((s, i) => s + Number(i.importe), 0);

  const proximasTareas = tareas
    .filter((t) => !t.completada)
    .sort((a, b) => {
      if (!a.fecha_vencimiento) return 1;
      if (!b.fecha_vencimiento) return -1;
      return new Date(a.fecha_vencimiento).getTime() - new Date(b.fecha_vencimiento).getTime();
    })
    .slice(0, 5);

  const pipelineStats = FASES_PIPELINE.filter((f) => f.id !== "perdida").map((f) => {
    const ops = oportunidades.filter((o) => o.fase === f.id);
    return { ...f, count: ops.length, valor: ops.reduce((s, o) => s + Number(o.valor ?? 0), 0) };
  });

  const kpis = [
    { label: "Leads nuevos (mes)", value: leadsDelMes, icon: Users, color: "text-crm-accent2" },
    { label: "Oportunidades activas", value: oportunidadesActivas, icon: Target, color: "text-crm-accent" },
    { label: "Deals ganados", value: dealsGanados, icon: TrendingUp, color: "text-crm-success" },
    { label: "Facturado (mes)", value: formatCurrency(facturadoMes), icon: Wallet, color: "text-crm-warning" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-crm-muted mt-1">
          Visión general de Mi CRM · {formatDate(now)}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="crm-card p-5">
              <div className="flex items-center justify-between mb-3"><Icon size={20} className={k.color} /></div>
              <div className="text-2xl font-bold">{k.value}</div>
              <div className="text-xs text-crm-muted mt-1">{k.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="crm-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Pipeline por fase</h2>
            <Link href="/pipeline" className="text-xs text-crm-accent hover:underline">Ver kanban →</Link>
          </div>
          <div className="space-y-2">
            {pipelineStats.map((p) => {
              const max = Math.max(...pipelineStats.map((s) => s.count), 1);
              const width = (p.count / max) * 100;
              return (
                <div key={p.id} className="flex items-center gap-3">
                  <div className="w-32 text-xs text-crm-muted truncate">{p.label}</div>
                  <div className="flex-1 h-5 bg-crm-elevated rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${width}%`, backgroundColor: p.color }} />
                  </div>
                  <div className="w-20 text-right text-xs">
                    <span className="font-bold">{p.count}</span>
                    <span className="text-crm-muted ml-1">{formatCurrency(p.valor)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="crm-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Próximas tareas</h2>
            <Link href="/tareas" className="text-xs text-crm-accent hover:underline">Ver todas →</Link>
          </div>
          {proximasTareas.length === 0 ? (
            <p className="text-sm text-crm-muted text-center py-6">Sin tareas pendientes</p>
          ) : (
            <div className="space-y-2">
              {proximasTareas.map((t) => (
                <div key={t.id} className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-crm-elevated transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{t.titulo}</div>
                    {t.fecha_vencimiento && <div className="text-[10px] text-crm-muted">{formatDate(t.fecha_vencimiento)}</div>}
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    t.prioridad === "urgente" ? "border-crm-danger/30 text-crm-danger bg-crm-danger/10"
                    : t.prioridad === "alta" ? "border-crm-warning/30 text-crm-warning bg-crm-warning/10"
                    : "border-crm-muted/30 text-crm-muted"
                  }`}>{t.prioridad}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="crm-card p-5 border-crm-accent/20 bg-crm-accent/5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-crm-accent flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-black" />
          </div>
          <div>
            <h3 className="font-semibold text-crm-accent">Mi CRM</h3>
            <p className="text-sm text-crm-muted mt-1">
              Tu CRM base está funcionando. Añade tu primer lead, crea una oportunidad en el
              pipeline y, cuando quieras más secciones, pídeselas a Claude con el flujo SDD.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
