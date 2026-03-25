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
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            Content Board
          </h1>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            Idea to publish — all in one place
          </p>
        </div>
      </header>

      {/* Filter bar */}
      <FilterBar />

      {/* Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <div className="flex-1 overflow-x-auto">
          <div className="flex gap-4 p-6 h-full" style={{ minWidth: "max-content" }}>
            {STAGES.map((stage) => (
              <Column key={stage.id} stage={stage.id} />
            ))}
          </div>
        </div>

        {/* Drag overlay */}
        <DragOverlay>
          {activeCard && (
            <div
              className={`rounded-xl border border-l-4 ${activeCard.coverColor} rotate-2 scale-105 shadow-2xl opacity-90`}
              style={{ width: "280px" }}
            >
              <div className="p-3" style={{ background: "var(--bg-surface)" }}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {activeCard.title}
                  </p>
                  <span className="text-base">{platform?.emoji}</span>
                </div>
                <span
                  className="inline-block mt-1.5 text-[10px] px-1.5 py-0.5 rounded border font-medium"
                  style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}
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
