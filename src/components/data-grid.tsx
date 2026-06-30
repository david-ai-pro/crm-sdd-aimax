"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { EntityForm, FieldDef } from "@/components/entity-form";

export interface ColumnDef<T> {
  key: keyof T | string;
  label: string;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

interface Props<T extends { id: string }> {
  title: string;
  subtitle?: string;
  rows: T[];
  loading: boolean;
  columns: ColumnDef<T>[];
  fields: FieldDef[];
  onInsert: (values: Partial<T>) => Promise<any>;
  onUpdate: (id: string, values: Partial<T>) => Promise<any>;
  onRemove: (id: string) => Promise<any>;
  searchKeys?: (keyof T)[];
}

export function DataGrid<T extends { id: string }>({
  title, subtitle, rows, loading, columns, fields,
  onInsert, onUpdate, onRemove, searchKeys = [],
}: Props<T>) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [search, setSearch] = useState("");

  const filtered = search
    ? rows.filter((r) =>
        searchKeys.some((k) =>
          String((r as any)[k] ?? "").toLowerCase().includes(search.toLowerCase())
        )
      )
    : rows;

  const openNew = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (row: T) => { setEditing(row); setModalOpen(true); };

  const handleSubmit = async (values: Record<string, any>) => {
    if (editing) await onUpdate(editing.id, values as Partial<T>);
    else await onInsert(values as Partial<T>);
    setModalOpen(false);
    setEditing(null);
  };

  const handleDelete = async (row: T) => {
    if (confirm("¿Seguro que quieres eliminar este registro?")) {
      await onRemove(row.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-sm text-crm-muted mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {searchKeys.length > 0 && (
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-crm-muted" />
              <input
                className="crm-input pl-9 w-56"
                placeholder="Buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
          <Button onClick={openNew}><Plus size={16} /> Nuevo</Button>
        </div>
      </div>

      <div className="crm-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full w-max text-sm">
            <thead className="bg-crm-elevated border-b border-crm-border">
              <tr>
                {columns.map((c) => (
                  <th
                    key={String(c.key)}
                    className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-crm-muted"
                    style={{ width: c.width }}
                  >
                    {c.label}
                  </th>
                ))}
                <th className="w-24 px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={columns.length + 1} className="text-center py-10 text-crm-muted">Cargando...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={columns.length + 1} className="text-center py-10 text-crm-muted">No hay datos todavía. Crea el primero con "Nuevo".</td></tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="border-b border-crm-border hover:bg-crm-elevated/50 transition-colors group">
                    {columns.map((c) => (
                      <td key={String(c.key)} className="px-4 py-3">
                        {c.render ? c.render(row) : String((row as any)[c.key] ?? "—")}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(row)} className="p-1.5 rounded hover:bg-crm-accent/10 hover:text-crm-accent transition-colors" title="Editar">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(row)} className="p-1.5 rounded hover:bg-crm-danger/10 hover:text-crm-danger transition-colors" title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? `Editar ${title.toLowerCase()}` : `Nuevo registro`}
        size="lg"
      >
        <EntityForm
          fields={fields}
          initial={editing ?? {}}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditing(null); }}
        />
      </Modal>
    </div>
  );
}
