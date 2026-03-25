"use client";

import { useBoard } from "@/context/BoardContext";
import { PLATFORMS } from "@/lib/constants";
import { TagPill } from "@/components/tags/TagPill";
import type { Platform } from "@/lib/types";

export function FilterBar() {
  const { filterState, state, setFilter, clearFilter } = useBoard();
  const hasFilters =
    filterState.platforms.length > 0 ||
    filterState.tagIds.length > 0 ||
    filterState.search !== "";

  function togglePlatform(id: Platform) {
    const next = filterState.platforms.includes(id)
      ? filterState.platforms.filter((p) => p !== id)
      : [...filterState.platforms, id];
    setFilter({ platforms: next });
  }

  function toggleTag(id: string) {
    const next = filterState.tagIds.includes(id)
      ? filterState.tagIds.filter((t) => t !== id)
      : [...filterState.tagIds, id];
    setFilter({ tagIds: next });
  }

  return (
    <div
      className="flex flex-wrap items-center gap-3 px-6 py-3 border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Search */}
      <input
        type="search"
        value={filterState.search}
        onChange={(e) => setFilter({ search: e.target.value })}
        placeholder="Search cards..."
        className="px-3 py-1.5 rounded-lg border text-sm outline-none transition-colors"
        style={{
          background: "var(--bg-surface)",
          borderColor: "var(--border)",
          color: "var(--text-primary)",
          width: "180px",
        }}
      />

      {/* Platform filters */}
      <div className="flex gap-1.5">
        {PLATFORMS.map((p) => {
          const active = filterState.platforms.includes(p.id);
          return (
            <button
              key={p.id}
              onClick={() => togglePlatform(p.id)}
              title={p.label}
              className={`text-base w-8 h-8 rounded-lg border transition-all ${
                active ? "bg-white/10 border-white/30" : "border-transparent hover:bg-white/5"
              }`}
            >
              {p.emoji}
            </button>
          );
        })}
      </div>

      {/* Tag filters */}
      {state.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {state.tags.map((tag) => {
            const active = filterState.tagIds.includes(tag.id);
            return (
              <button
                key={tag.id}
                onClick={() => toggleTag(tag.id)}
                className={`transition-opacity ${active ? "opacity-100" : "opacity-50 hover:opacity-75"}`}
              >
                <TagPill label={tag.label} color={tag.color} small />
              </button>
            );
          })}
        </div>
      )}

      {/* Clear filters */}
      {hasFilters && (
        <button
          onClick={clearFilter}
          className="text-xs hover:underline"
          style={{ color: "var(--text-muted)" }}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
