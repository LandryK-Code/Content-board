"use client";

import { useMemo } from "react";
import { useBoard } from "@/context/BoardContext";
import type { Stage, ContentCard } from "@/lib/types";

export function useFilteredCards(stage: Stage): ContentCard[] {
  const { state, filterState } = useBoard();
  return useMemo(() => {
    return state.cards
      .filter((c) => c.stage === stage)
      .filter((c) =>
        filterState.platforms.length === 0 ||
        filterState.platforms.includes(c.platform)
      )
      .filter((c) =>
        filterState.tagIds.length === 0 ||
        filterState.tagIds.some((t) => c.tagIds.includes(t))
      )
      .filter(
        (c) =>
          filterState.search === "" ||
          c.title.toLowerCase().includes(filterState.search.toLowerCase())
      );
  }, [state.cards, stage, filterState]);
}
