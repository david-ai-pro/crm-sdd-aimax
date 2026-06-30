// ============================================================
// Tipos del CRM — reflejan el schema SQL (supabase/schema.sql)
// Las fases del pipeline traen el default de "agencia de servicios".
// El prompt de arranque SDD las re-genera según tu nicho si hace falta.
// ============================================================

export type FaseOportunidad =
  | "lead"
  | "contactado"
  | "reunion_agendada"
  | "reunion_hecha"
  | "propuesta_enviada"
  | "negociacion"
  | "ganada"
  | "perdida";

export const FASES_PIPELINE: { id: FaseOportunidad; label: string; color: string }[] = [
  { id: "lead", label: "Lead", color: "#6b6b75" },
  { id: "contactado", label: "Contactado", color: "#0fb5cc" },
  { id: "reunion_agendada", label: "Reunión agendada", color: "#7c5cfc" },
  { id: "reunion_hecha", label: "Reunión hecha", color: "#8b5cf6" },
  { id: "propuesta_enviada", label: "Propuesta enviada", color: "#f59e0b" },
  { id: "negociacion", label: "Negociación", color: "#eab308" },
  { id: "ganada", label: "Ganada", color: "#10b981" },
  { id: "perdida", label: "Perdida", color: "#ef4444" },
];

export interface Lead {
  id: string;
  nombre: string;
  email?: string;
  telefono?: string;
  empresa?: string;
  mensaje?: string;
  fuente_id?: string;
  estado: "nuevo" | "contactado" | "calificado" | "descartado" | "convertido";
  contacto_id?: string;
  owner: string;
  created_at: string;
  updated_at: string;
}

export interface Empresa {
  id: string;
  nombre: string;
  sector?: string;
  tamano?: string;
  pais?: string;
  web?: string;
  logo_url?: string;
  notas?: string;
  created_at: string;
  updated_at: string;
}

export interface Contacto {
  id: string;
  nombre: string;
  apellidos?: string;
  email?: string;
  telefono?: string;
  cargo?: string;
  instagram?: string;
  linkedin?: string;
  empresa_id?: string;
  empresa_nombre?: string;
  notas?: string;
  created_at: string;
  updated_at: string;
}

export interface Oportunidad {
  id: string;
  titulo: string;
  empresa_id?: string;
  contacto_id?: string;
  servicio_id?: string;
  valor: number;
  moneda: string;
  probabilidad: number;
  fase: FaseOportunidad;
  motivo_perdida?: string;
  fecha_cierre_estimada?: string;
  fecha_cierre_real?: string;
  notas?: string;
  owner: string;
  created_at: string;
  updated_at: string;
}

export interface Tarea {
  id: string;
  titulo: string;
  descripcion?: string;
  fecha_vencimiento?: string;
  prioridad: "baja" | "media" | "alta" | "urgente";
  completada: boolean;
  completada_en?: string;
  oportunidad_id?: string;
  contacto_id?: string;
  lead_id?: string;
  owner: string;
  created_at: string;
}

export interface Interaccion {
  id: string;
  tipo: "llamada" | "email" | "reunion" | "dm" | "whatsapp" | "nota" | "otro";
  titulo: string;
  descripcion?: string;
  fecha: string;
  contacto_id?: string;
  empresa_id?: string;
  oportunidad_id?: string;
  lead_id?: string;
}

export interface Propuesta {
  id: string;
  titulo: string;
  oportunidad_id?: string;
  importe: number;
  moneda: string;
  estado: "borrador" | "enviada" | "aceptada" | "rechazada" | "expirada";
  enviada_en?: string;
  aceptada_en?: string;
  url_documento?: string;
  notas?: string;
  created_at: string;
}

export interface Ingreso {
  id: string;
  concepto: string;
  empresa_id?: string;
  oportunidad_id?: string;
  servicio_id?: string;
  importe: number;
  moneda: string;
  fecha: string;
  estado: "pendiente" | "cobrado" | "cancelado";
  notas?: string;
}

export interface Fuente {
  id: string;
  nombre: string;
  tipo: string;
  color: string;
  activo: boolean;
}

export interface Servicio {
  id: string;
  nombre: string;
  descripcion?: string;
  categoria: string;
  precio_base?: number;
  moneda: string;
  activo: boolean;
}
