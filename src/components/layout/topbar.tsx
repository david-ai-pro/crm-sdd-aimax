"use client";

import { Search, Bell } from "lucide-react";

export function Topbar() {
  return (
    <header className="h-16 border-b border-crm-border bg-crm-surface/50 backdrop-blur-sm flex items-center justify-between px-6">
      <div className="relative max-w-md flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-crm-muted"
        />
        <input
          className="crm-input pl-9"
          placeholder="Buscar en todo el CRM..."
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg hover:bg-crm-elevated text-crm-muted hover:text-crm-text transition-colors">
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
