"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type {
  BoardState,
  ContentCard,
  Tag,
  Stage,
  FilterState,
  Platform,
  PlatformAnalytics,
} from "@/lib/types";
import { DEFAULT_STATE, PRIMARY_METRIC_BY_PLATFORM } from "@/lib/constants";
import { loadState, saveState } from "@/lib/storage";
import { generateId, now } from "@/lib/utils";

// ── Actions ─────────────────────────────────────────────────────────────────

type Action =
  | { type: "LOAD"; payload: BoardState }
  | { type: "ADD_CARD"; payload: Partial<ContentCard> }
  | { type: "UPDATE_CARD"; payload: { id: string; patch: Partial<ContentCard> } }
  | { type: "DELETE_CARD"; payload: string }
  | { type: "MOVE_CARD"; payload: { id: string; stage: Stage } }
  | { type: "REORDER_CARD"; payload: { activeId: string; overId: string; stage: Stage } }
  | { type: "ADD_TAG"; payload: { label: string; color: string } }
  | { type: "DELETE_TAG"; payload: string };

function reducer(state: BoardState, action: Action): BoardState {
  switch (action.type) {
    case "LOAD":
      return action.payload;

    case "ADD_CARD": {
      const card: ContentCard = {
        id: generateId(),
        title: "Untitled",
        platform: "instagram",
        format: "short_video",
        stage: "idea",
        script: "",
        notes: "",
        referenceUrls: [],
        tagIds: [],
        dueDate: null,
        priority: null,
        coverColor: "border-violet-500",
        createdAt: now(),
        updatedAt: now(),
        publishedAt: null,
        analytics: null,
        ...action.payload,
      };
      return { ...state, cards: [...state.cards, card] };
    }

    case "UPDATE_CARD": {
      const { id, patch } = action.payload;

      // If moving to published, auto-initialize analytics
      let extraPatch: Partial<ContentCard> = {};
      if (patch.stage === "published") {
        const card = state.cards.find((c) => c.id === id);
        if (card && !card.analytics) {
          const label = PRIMARY_METRIC_BY_PLATFORM[patch.platform ?? card.platform] ?? "Views";
          const analytics: PlatformAnalytics = {
            primaryMetricLabel: label,
            primaryMetricValue: 0,
            likes: null,
            comments: null,
            saves: null,
            shares: null,
            watchTime: null,
            ctr: null,
            publishUrl: null,
            fetchedAt: null,
          };
          extraPatch = { analytics, publishedAt: now() };
        }
      }

      return {
        ...state,
        cards: state.cards.map((c) =>
          c.id === id ? { ...c, ...patch, ...extraPatch, updatedAt: now() } : c
        ),
      };
    }

    case "DELETE_CARD":
      return { ...state, cards: state.cards.filter((c) => c.id !== action.payload) };

    case "MOVE_CARD": {
      const { id, stage } = action.payload;
      const card = state.cards.find((c) => c.id === id);
      if (!card) return state;

      let extraPatch: Partial<ContentCard> = {};
      if (stage === "published" && !card.analytics) {
        const label = PRIMARY_METRIC_BY_PLATFORM[card.platform] ?? "Views";
        extraPatch = {
          analytics: {
            primaryMetricLabel: label,
            primaryMetricValue: 0,
            likes: null,
            comments: null,
            saves: null,
            shares: null,
            watchTime: null,
            ctr: null,
            publishUrl: null,
            fetchedAt: null,
          },
          publishedAt: now(),
        };
      }

      return {
        ...state,
        cards: state.cards.map((c) =>
          c.id === id ? { ...c, stage, ...extraPatch, updatedAt: now() } : c
        ),
      };
    }

    case "REORDER_CARD": {
      const { activeId, overId, stage } = action.payload;
      const stageCards = state.cards.filter((c) => c.stage === stage);
      const otherCards = state.cards.filter((c) => c.stage !== stage);
      const activeIdx = stageCards.findIndex((c) => c.id === activeId);
      const overIdx = stageCards.findIndex((c) => c.id === overId);
      if (activeIdx === -1 || overIdx === -1) return state;
      const reordered = [...stageCards];
      const [moved] = reordered.splice(activeIdx, 1);
      reordered.splice(overIdx, 0, moved);
      return { ...state, cards: [...otherCards, ...reordered] };
    }

    case "ADD_TAG": {
      const tag: Tag = {
        id: generateId(),
        label: action.payload.label.toLowerCase().replace(/\s+/g, "-"),
        color: action.payload.color,
      };
      return { ...state, tags: [...state.tags, tag] };
    }

    case "DELETE_TAG": {
      const id = action.payload;
      return {
        ...state,
        tags: state.tags.filter((t) => t.id !== id),
        cards: state.cards.map((c) => ({
          ...c,
          tagIds: c.tagIds.filter((tid) => tid !== id),
        })),
      };
    }

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────────────────────

interface BoardContextValue {
  state: BoardState;
  filterState: FilterState;
  addCard: (partial: Partial<ContentCard>) => void;
  updateCard: (id: string, patch: Partial<ContentCard>) => void;
  deleteCard: (id: string) => void;
  moveCard: (id: string, stage: Stage) => void;
  reorderCard: (activeId: string, overId: string, stage: Stage) => void;
  addTag: (label: string, color: string) => Tag;
  setFilter: (patch: Partial<FilterState>) => void;
  clearFilter: () => void;
}

const BoardContext = createContext<BoardContextValue | null>(null);

const DEFAULT_FILTER: FilterState = { platforms: [], tagIds: [], search: "" };

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    dispatch({ type: "LOAD", payload: loadState() });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const addCard = useCallback((partial: Partial<ContentCard>) => {
    dispatch({ type: "ADD_CARD", payload: partial });
  }, []);

  const updateCard = useCallback((id: string, patch: Partial<ContentCard>) => {
    dispatch({ type: "UPDATE_CARD", payload: { id, patch } });
  }, []);

  const deleteCard = useCallback((id: string) => {
    dispatch({ type: "DELETE_CARD", payload: id });
  }, []);

  const moveCard = useCallback((id: string, stage: Stage) => {
    dispatch({ type: "MOVE_CARD", payload: { id, stage } });
  }, []);

  const reorderCard = useCallback((activeId: string, overId: string, stage: Stage) => {
    dispatch({ type: "REORDER_CARD", payload: { activeId, overId, stage } });
  }, []);

  const addTag = useCallback((label: string, color: string): Tag => {
    const tag: Tag = {
      id: generateId(),
      label: label.toLowerCase().replace(/\s+/g, "-"),
      color,
    };
    dispatch({ type: "ADD_TAG", payload: { label, color } });
    return tag;
  }, []);

  const setFilter = useCallback((patch: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearFilter = useCallback(() => {
    setFilterState(DEFAULT_FILTER);
  }, []);

  return (
    <BoardContext.Provider
      value={{
        state,
        filterState,
        addCard,
        updateCard,
        deleteCard,
        moveCard,
        reorderCard,
        addTag,
        setFilter,
        clearFilter,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard(): BoardContextValue {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used within BoardProvider");
  return ctx;
}
