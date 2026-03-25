import type { BoardState } from "./types";
import { DEFAULT_STATE, CURRENT_VERSION } from "./constants";

const KEY = "content-kanban-v1";

export function loadState(): BoardState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as BoardState;
    if (parsed.version !== CURRENT_VERSION) return DEFAULT_STATE;
    return parsed;
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: BoardState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // quota exceeded — silently fail
  }
}
