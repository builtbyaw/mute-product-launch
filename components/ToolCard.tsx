"use client";

import type { LucideIcon } from "lucide-react";

type ToolCardProps = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  onClick?: () => void;
};

export function ToolCard({ label, icon: Icon, active, onClick }: ToolCardProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group flex min-h-14 items-center gap-3 rounded-lg border px-4 text-left text-sm font-medium tracking-[-0.01em] transition-all duration-300 ease-premium ${
        active
          ? "border-ink bg-ink text-bone"
          : "border-line bg-bone/40 text-ink hover:border-ink hover:bg-bone"
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{label}</span>
    </button>
  );
}
