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
      className="flex flex-wrap items-center gap-2.5 px-8 py-3"
      style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Search input */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ color: "var(--text-muted)" }}
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="search"
          value={filterState.search}
          onChange={(e) => setFilter({ search: e.target.value })}
          placeholder="Search cards..."
          className="pl-8 pr-3 py-1.5 rounded-full border text-[13px] outline-none transition-all"
          style={{
            background: "var(--bg-base)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
            width: "170px",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-soft)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Divider */}
      <div className="w-px h-5" style={{ background: "var(--border)" }} />

      {/* Platform emoji toggles */}
      <div className="flex gap-1">
        {PLATFORMS.map((p) => {
          const active = filterState.platforms.includes(p.id);
          return (
            <button
              key={p.id}
              onClick={() => togglePlatform(p.id)}
              title={p.label}
              className="text-[15px] w-8 h-8 rounded-xl border transition-all hover:scale-105 active:scale-95"
              style={{
                background: active ? "var(--accent-soft)" : "var(--bg-base)",
                borderColor: active ? "var(--accent)" : "transparent",
                boxShadow: active ? "0 0 0 1px var(--accent)" : "none",
              }}
            >
              {p.emoji}
            </button>
          );
        })}
      </div>

      {/* Tag filters */}
      {state.tags.length > 0 && (
        <>
          <div className="w-px h-5" style={{ background: "var(--border)" }} />
          <div className="flex flex-wrap gap-1.5">
            {state.tags.map((tag) => {
              const active = filterState.tagIds.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  className="transition-all hover:scale-105 active:scale-95"
                  style={{ opacity: active ? 1 : 0.45 }}
                >
                  <TagPill label={tag.label} color={tag.color} small />
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Clear filters */}
      {hasFilters && (
        <button
          onClick={clearFilter}
          className="text-[12px] px-3 py-1 rounded-full border transition-all hover:scale-105"
          style={{
            color: "var(--accent)",
            borderColor: "var(--accent)",
            background: "var(--accent-soft)",
          }}
        >
          Clear ×
        </button>
      )}
    </div>
  );
}
