"use client";

import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ColumnHeader } from "./ColumnHeader";
import { Card } from "@/components/card/Card";
import { CardModal } from "@/components/card/CardModal";
import { useFilteredCards } from "@/hooks/useFilteredCards";
import { STAGES } from "@/lib/constants";
import type { Stage } from "@/lib/types";

interface ColumnProps {
  stage: Stage;
}

export function Column({ stage }: ColumnProps) {
  const cards = useFilteredCards(stage);
  const [addOpen, setAddOpen] = useState(false);
  const stageDef = STAGES.find((s) => s.id === stage);

  const { setNodeRef, isOver } = useDroppable({ id: stage });

  return (
    <>
      <div
        className="kanban-column flex flex-col rounded-2xl min-w-[272px] w-[272px] max-h-[calc(100vh-160px)]"
        style={{
          background: "var(--bg-surface)",
          boxShadow: isOver
            ? `0 0 0 2px var(--accent), var(--shadow-md)`
            : "var(--shadow-sm)",
          border: isOver ? "none" : "1px solid var(--border)",
        }}
      >
        <ColumnHeader
          stage={stage}
          count={cards.length}
          onAdd={() => setAddOpen(true)}
        />

        <div
          ref={setNodeRef}
          className="flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-2"
        >
          <SortableContext
            items={cards.map((c) => c.id)}
            strategy={verticalListSortingStrategy}
          >
            {cards.map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </SortableContext>

          {cards.length === 0 && (
            <div
              className="flex-1 flex flex-col items-center justify-center min-h-[100px] rounded-xl border-2 border-dashed gap-1"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              <span className="text-[22px] opacity-40">+</span>
              <span className="text-[11px]">Drop here or click +</span>
            </div>
          )}
        </div>
      </div>

      <CardModal
        card={null}
        defaultStage={stage}
        open={addOpen}
        onClose={() => setAddOpen(false)}
      />
    </>
  );
}
