"use client";

import { useCallback, useState } from "react";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { useBoard } from "@/context/BoardContext";
import { STAGE_IDS } from "@/lib/constants";
import type { Stage, ContentCard } from "@/lib/types";

export function useDragHandlers() {
  const { state, moveCard, reorderCard } = useBoard();
  const [activeCard, setActiveCard] = useState<ContentCard | null>(null);

  const onDragStart = useCallback(
    ({ active }: DragStartEvent) => {
      const card = state.cards.find((c) => c.id === active.id);
      setActiveCard(card ?? null);
    },
    [state.cards]
  );

  const onDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      setActiveCard(null);
      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      if (activeId === overId) return;

      const overIsColumn = STAGE_IDS.includes(overId as Stage);

      if (overIsColumn) {
        moveCard(activeId, overId as Stage);
      } else {
        const overCard = state.cards.find((c) => c.id === overId);
        if (!overCard) return;
        const activeCardData = state.cards.find((c) => c.id === activeId);
        if (!activeCardData) return;

        if (activeCardData.stage !== overCard.stage) {
          moveCard(activeId, overCard.stage);
        } else {
          reorderCard(activeId, overId, overCard.stage);
        }
      }
    },
    [state.cards, moveCard, reorderCard]
  );

  return { activeCard, onDragStart, onDragEnd };
}
