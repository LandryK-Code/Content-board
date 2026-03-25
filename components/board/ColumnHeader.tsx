"use client";

import { STAGES } from "@/lib/constants";
import type { Stage } from "@/lib/types";

interface ColumnHeaderProps {
  stage: Stage;
  count: number;
  onAdd: () => void;
}

export function ColumnHeader({ stage, count, onAdd }: ColumnHeaderProps) {
  const stageDef = STAGES.find((s) => s.id === stage);

  return (
    <div className="flex items-center justify-between px-3 py-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          {stageDef?.label}
        </span>
        <span
          className="text-xs px-1.5 py-0.5 rounded-full font-medium tabular-nums"
          style={{ background: "var(--border)", color: "var(--text-muted)" }}
        >
          {count}
        </span>
      </div>
      <button
        onClick={onAdd}
        className="w-6 h-6 rounded-md flex items-center justify-center text-lg leading-none transition-colors hover:bg-white/10"
        style={{ color: "var(--text-muted)" }}
        aria-label={`Add card to ${stageDef?.label}`}
      >
        +
      </button>
    </div>
  );
}
