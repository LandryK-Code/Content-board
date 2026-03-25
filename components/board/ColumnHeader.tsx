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
  const dotColor = stageDef?.color.replace("border-", "bg-") ?? "";

  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
        <span className="text-[13px] font-semibold tracking-tight" style={{ color: "var(--text-primary)" }}>
          {stageDef?.label}
        </span>
        <span
          className="text-[11px] px-2 py-0.5 rounded-full font-medium tabular-nums"
          style={{ background: "var(--bg-base)", color: "var(--text-muted)" }}
        >
          {count}
        </span>
      </div>
      <button
        onClick={onAdd}
        className="w-7 h-7 rounded-xl flex items-center justify-center text-xl leading-none font-light hover:scale-110 active:scale-95"
        style={{
          color: "var(--text-muted)",
          background: "var(--bg-base)",
          transition: "transform 0.12s ease, background 0.12s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "var(--accent-soft)";
          (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-base)";
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
        }}
        aria-label={`Add card to ${stageDef?.label}`}
      >
        +
      </button>
    </div>
  );
}
