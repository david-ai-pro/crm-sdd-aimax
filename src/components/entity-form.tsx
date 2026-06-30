"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export interface FieldDef {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "email" | "url" | "date" | "select";
  options?: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
}

interface Props {
  fields: FieldDef[];
  initial?: Record<string, any>;
  onSubmit: (values: Record<string, any>) => Promise<void> | void;
  onCancel: () => void;
  submitLabel?: string;
}

export function EntityForm({ fields, initial = {}, onSubmit, onCancel, submitLabel = "Guardar" }: Props) {
  const [values, setValues] = useState<Record<string, any>>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const cleaned = Object.fromEntries(
        Object.entries(values).map(([k, v]) => [k, v === "" ? null : v])
      );
      await onSubmit(cleaned);
    } catch (err: any) {
      setError(err.message ?? "Error al guardar");
    } finally {
      setSubmitting(false);
    }
  };

  const update = (key: string, value: any) => setValues((v) => ({ ...v, [key]: value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-xs text-crm-muted mb-1 uppercase tracking-wider">
            {f.label}
            {f.required && <span className="text-crm-accent"> *</span>}
          </label>
          {f.type === "textarea" ? (
            <textarea
              className="crm-input min-h-[80px]"
              value={values[f.key] ?? ""}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              required={f.required}
            />
          ) : f.type === "select" ? (
            <select
              className="crm-input"
              value={values[f.key] ?? ""}
              onChange={(e) => update(f.key, e.target.value)}
              required={f.required}
            >
              <option value="">—</option>
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          ) : (
            <input
              type={f.type ?? "text"}
              className="crm-input"
              value={values[f.key] ?? ""}
              onChange={(e) => update(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)}
              placeholder={f.placeholder}
              required={f.required}
            />
          )}
        </div>
      ))}

      {error && (
        <div className="text-sm text-crm-danger bg-crm-danger/10 border border-crm-danger/30 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="flex gap-2 justify-end pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Guardando…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
