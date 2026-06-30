"use client";

import { DataGrid } from "@/components/data-grid";
import { useTable } from "@/lib/hooks/use-table";
import { Lead, Oportunidad } from "@/lib/types";

const ESTADO_COLORS: Record<string, string> = {
  nuevo: "border-crm-accent2/30 text-crm-accent2 bg-crm-accent2/10",
  contactado: "border-crm-accent/30 text-crm-accent bg-crm-accent/10",
  calificado: "border-crm-warning/30 text-crm-warning bg-crm-warning/10",
  descartado: "border-crm-muted/30 text-crm-muted bg-crm-muted/10",
  convertido: "border-crm-success/30 text-crm-success bg-crm-success/10",
};

export default function LeadsPage() {
  const { rows, loading, insert, update, remove } = useTable<Lead>("leads");
  const { insert: insertOportunidad } = useTable<Oportunidad>("oportunidades");

  // Patrón clave: al crear un lead, se crea también su oportunidad en la
  // primera fase del pipeline, para que aparezca en el kanban al momento.
  const handleInsert = async (values: Partial<Lead>) => {
    const lead = await insert(values);
    try {
      await insertOportunidad({
        titulo: lead.nombre + (lead.empresa ? ` · ${lead.empresa}` : ""),
        fase: "lead",
        valor: 0,
        probabilidad: 10,
        notas: lead.mensaje ?? undefined,
      } as Partial<Oportunidad>);
    } catch (e) {
      console.error("No se pudo crear la oportunidad automática:", e);
    }
    return lead;
  };

  return (
    <DataGrid<Lead>
      title="Leads"
      subtitle="Captación y pre-calificación. Al crear un lead se genera su oportunidad en el pipeline."
      rows={rows}
      loading={loading}
      onInsert={handleInsert}
      onUpdate={update}
      onRemove={remove}
      searchKeys={["nombre", "email", "empresa"]}
      columns={[
        { key: "nombre", label: "Nombre", width: "180px" },
        { key: "email", label: "Email", width: "220px" },
        { key: "telefono", label: "Teléfono", width: "140px" },
        { key: "empresa", label: "Empresa", width: "180px" },
        {
          key: "estado",
          label: "Estado",
          width: "130px",
          render: (r) => (
            <span className={`px-2 py-0.5 rounded-full text-[10px] border ${ESTADO_COLORS[r.estado] ?? ""}`}>
              {r.estado}
            </span>
          ),
        },
      ]}
      fields={[
        { key: "nombre", label: "Nombre", required: true },
        { key: "email", label: "Email", type: "email" },
        { key: "telefono", label: "Teléfono" },
        { key: "empresa", label: "Empresa" },
        { key: "mensaje", label: "Mensaje / Notas", type: "textarea" },
        {
          key: "estado", label: "Estado", type: "select", options: [
            { value: "nuevo", label: "Nuevo" },
            { value: "contactado", label: "Contactado" },
            { value: "calificado", label: "Calificado" },
            { value: "descartado", label: "Descartado" },
            { value: "convertido", label: "Convertido" },
          ],
        },
      ]}
    />
  );
}
