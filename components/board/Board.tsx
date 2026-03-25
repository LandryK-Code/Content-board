"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Column } from "./Column";
import { FilterBar } from "@/components/filters/FilterBar";
import { CardTags } from "@/components/card/CardTags";
import { useDragHandlers } from "@/hooks/useDragHandlers";
import { STAGES, PLATFORMS, FORMATS } from "@/lib/constants";

export function Board() {
  const { activeCard, onDragStart, onDragEnd } = useDragHandlers();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const platform = activeCard ? PLATFORMS.find((p) => p.id === activeCard.platform) : null;
  const format = activeCard ? FORMATS.find((f) => f.id === activeCard.format) : null;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-base)" }}>
      {/* Top nav */}
      <header
        className="flex items-center justify-between px-8 py-4"
        style={{
          background: "var(--bg-surface)",
          boxShadow: "0 1px 0 var(--border)",
        }}
      >
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "var(--accent)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="10" rx="2.5" fill="white" />
              <rect x="14" y="3" width="7" height="6" rx="2.5" fill="white" opacity="0.85" />
              <rect x="3" y="16" width="7" height="5" rx="2.5" fill="white" opacity="0.7" />
              <rect x="14" y="12" width="7" height="9" rx="2.5" fill="white" opacity="0.85" />
            </svg>
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight leading-tight" style={{ color: "var(--text-primary)" }}>
              Content Board
            </h1>
            <p className="text-[11px] leading-tight" style={{ color: "var(--text-muted)" }}>
              Idea to publish — all in one place
            </p>
          </div>
        </div>
      </header>

      {/* Filter bar */}
      <FilterBar />

      {/* Board columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <div className="flex-1 overflow-x-auto">
          <div className="flex gap-5 p-8 h-full" style={{ minWidth: "max-content" }}>
            {STAGES.map((stage) => (
              <Column key={stage.id} stage={stage.id} />
            ))}
          </div>
        </div>

        {/* Drag overlay */}
        <DragOverlay>
          {activeCard && (
            <div
              className={`rounded-2xl border-l-4 ${activeCard.coverColor} rotate-2 scale-105 opacity-95`}
              style={{
                width: "280px",
                background: "var(--bg-surface)",
                boxShadow: "var(--shadow-hover)",
              }}
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {activeCard.title}
                  </p>
                  <span className="text-base">{platform?.emoji}</span>
                </div>
                <span
                  className="inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ color: "var(--text-muted)", background: "var(--bg-base)" }}
                >
                  {format?.label ?? activeCard.format}
                </span>
                <CardTags tagIds={activeCard.tagIds} />
              </div>
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
