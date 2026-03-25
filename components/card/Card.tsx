"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CardTags } from "./CardTags";
import { CardAnalytics } from "./CardAnalytics";
import { CardModal } from "./CardModal";
import { PLATFORMS, FORMATS } from "@/lib/constants";
import type { ContentCard } from "@/lib/types";

interface CardProps {
  card: ContentCard;
}

export function Card({ card }: CardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const platform = PLATFORMS.find((p) => p.id === card.platform);
  const format = FORMATS.find((f) => f.id === card.format);

  const priorityDot =
    card.priority === "high"
      ? "bg-rose-400"
      : card.priority === "medium"
      ? "bg-amber-400"
      : card.priority === "low"
      ? "bg-emerald-400"
      : null;

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`relative rounded-xl border border-l-4 ${card.coverColor} cursor-pointer hover:translate-y-[-1px] transition-all group select-none`}
        onClick={() => setModalOpen(true)}
        {...attributes}
        {...listeners}
      >
        <div
          className="p-3"
          style={{ background: "var(--bg-surface)" }}
        >
          {/* Top row */}
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--text-primary)" }}>
              {card.title}
            </p>
            <div className="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
              {priorityDot && (
                <span className={`w-2 h-2 rounded-full ${priorityDot}`} />
              )}
              <span className="text-base leading-none" title={platform?.label}>
                {platform?.emoji}
              </span>
            </div>
          </div>

          {/* Format badge */}
          <span
            className="inline-block mt-1.5 text-[10px] px-1.5 py-0.5 rounded border font-medium"
            style={{
              color: "var(--text-muted)",
              borderColor: "var(--border)",
            }}
          >
            {format?.label ?? card.format}
          </span>

          {/* Tags */}
          <CardTags tagIds={card.tagIds} />

          {/* Due date */}
          {card.dueDate && (
            <p className="mt-1.5 text-[11px]" style={{ color: "var(--text-muted)" }}>
              📅 {new Date(card.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
          )}

          {/* Analytics (Published only) */}
          {card.stage === "published" && (
            <CardAnalytics
              analytics={card.analytics}
              onAddAnalytics={() => setModalOpen(true)}
            />
          )}
        </div>
      </div>

      <CardModal
        card={card}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
