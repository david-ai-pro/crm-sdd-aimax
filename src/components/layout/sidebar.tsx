"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Target, Sparkles, CheckSquare, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Secciones del CRM base. El prompt de arranque SDD añade aquí cada sección
// nueva que pidas (Empresas, Contactos, Interacciones, Propuestas, Ingresos...).
const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pipeline", label: "Pipeline", icon: Target },
  { href: "/leads", label: "Leads", icon: Sparkles },
  { href: "/tareas", label: "Tareas", icon: CheckSquare },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-crm-surface border-r border-crm-border flex flex-col">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-crm-border">
        <div className="w-9 h-9 rounded-lg bg-crm-accent flex items-center justify-center shadow-glow">
          <span className="text-black font-black text-lg">M</span>
        </div>
        <div>
          <div className="font-bold text-sm tracking-wide">Mi CRM</div>
          <div className="text-[10px] text-crm-muted uppercase tracking-wider">
            Vibe Coding Pro
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-crm-accent/10 text-crm-accent border border-crm-accent/20"
                  : "text-crm-muted hover:text-crm-text hover:bg-crm-elevated"
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-crm-border">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-crm-muted hover:text-crm-text hover:bg-crm-elevated transition-colors"
        >
          <Settings size={18} />
          Ajustes
        </Link>
      </div>
    </aside>
  );
}
