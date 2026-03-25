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

const PRIORITY_CONFIG = {
  high: { bg: "#FFF0F0", color: "#D92B2B", label: "High" },
  medium: { bg: "#FFF8EC", color: "#C27B00", label: "Med" },
  low: { bg: "#EDFAF4", color: "#1A8C56", label: "Low" },
};

export function Card({ card }: CardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.25 : 1,
  };

  const platform = PLATFORMS.find((p) => p.id === card.platform);
  const format = FORMATS.find((f) => f.id === card.format);
  const priority = card.priority ? PRIORITY_CONFIG[card.priority] : null;

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`kanban-card relative rounded-2xl border-l-4 ${card.coverColor} cursor-pointer select-none`}
        onClick={() => setModalOpen(true)}
        {...attributes}
        {...listeners}
      >
        <div
          className="p-3.5 rounded-r-2xl"
          style={{ background: "var(--bg-surface)" }}
        >
          {/* Top row: title + platform emoji */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-[13px] font-semibold leading-snug" style={{ color: "var(--text-primary)" }}>
              {card.title}
            </p>
            <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
              {priority && (
                <span
                  className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{ background: priority.bg, color: priority.color }}
                >
                  {priority.label}
                </span>
              )}
              <span className="text-[15px] leading-none" title={platform?.label}>
                {platform?.emoji}
              </span>
            </div>
          </div>

          {/* Format pill */}
          <span
            className="inline-block text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: "var(--bg-base)", color: "var(--text-muted)" }}
          >
            {format?.label ?? card.format}
          </span>

          {/* Tags */}
          <CardTags tagIds={card.tagIds} />

          {/* Due date */}
          {card.dueDate && (
            <p className="mt-2 text-[11px] flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
              <span>📅</span>
              {new Date(card.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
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
