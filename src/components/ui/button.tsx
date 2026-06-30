"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
}

export function Button({ variant = "primary", className, ...props }: Props) {
  const base = "inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-crm-accent text-black hover:shadow-glow",
    ghost: "text-crm-text hover:bg-crm-elevated border border-crm-border",
    danger: "bg-crm-danger/10 text-crm-danger border border-crm-danger/30 hover:bg-crm-danger/20",
  };
  return <button className={cn(base, variants[variant], className)} {...props} />;
}
