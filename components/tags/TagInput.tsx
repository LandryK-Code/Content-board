"use client";

import { useState, useRef, useEffect } from "react";
import { useBoard } from "@/context/BoardContext";
import { TagPill } from "./TagPill";
import { TAG_COLORS } from "@/lib/constants";
import type { Tag } from "@/lib/types";

interface TagInputProps {
  selectedTagIds: string[];
  onChange: (tagIds: string[]) => void;
}

export function TagInput({ selectedTagIds, onChange }: TagInputProps) {
  const { state, addTag } = useBoard();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedTags = state.tags.filter((t) => selectedTagIds.includes(t.id));

  const filtered = state.tags.filter(
    (t) =>
      !selectedTagIds.includes(t.id) &&
      t.label.includes(query.replace(/^#/, "").toLowerCase())
  );

  const canCreate =
    query.replace(/^#/, "").length > 0 &&
    !state.tags.some((t) => t.label === query.replace(/^#/, "").toLowerCase());

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function selectTag(tag: Tag) {
    onChange([...selectedTagIds, tag.id]);
    setQuery("");
    setOpen(false);
    inputRef.current?.focus();
  }

  function createAndSelect() {
    const label = query.replace(/^#/, "").toLowerCase().trim();
    if (!label) return;
    const color = TAG_COLORS[Math.floor(Math.random() * TAG_COLORS.length)];
    const tag = addTag(label, color);
    onChange([...selectedTagIds, tag.id]);
    setQuery("");
    setOpen(false);
  }

  function removeTag(id: string) {
    onChange(selectedTagIds.filter((tid) => tid !== id));
  }

  return (
    <div className="relative">
      <div
        className="flex flex-wrap gap-1.5 p-2 rounded-lg border min-h-[40px] cursor-text"
        style={{ borderColor: "var(--border)", background: "var(--bg-base)" }}
        onClick={() => inputRef.current?.focus()}
      >
        {selectedTags.map((tag) => (
          <TagPill
            key={tag.id}
            label={tag.label}
            color={tag.color}
            onRemove={() => removeTag(tag.id)}
          />
        ))}
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (filtered.length > 0) selectTag(filtered[0]);
              else if (canCreate) createAndSelect();
            }
            if (e.key === "Backspace" && query === "" && selectedTagIds.length > 0) {
              removeTag(selectedTagIds[selectedTagIds.length - 1]);
            }
          }}
          placeholder={selectedTagIds.length === 0 ? "Type # to add tags..." : ""}
          className="bg-transparent outline-none text-sm flex-1 min-w-[120px]"
          style={{ color: "var(--text-primary)" }}
        />
      </div>

      {open && (filtered.length > 0 || canCreate) && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-1 rounded-lg border z-50 overflow-hidden shadow-xl"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "var(--border)",
          }}
        >
          {filtered.slice(0, 6).map((tag) => (
            <button
              key={tag.id}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 text-left transition-colors"
              style={{ color: "var(--text-primary)" }}
              onMouseDown={(e) => {
                e.preventDefault();
                selectTag(tag);
              }}
            >
              <span
                className={`w-2 h-2 rounded-full bg-${tag.color}-400`}
              />
              #{tag.label}
            </button>
          ))}
          {canCreate && (
            <button
              className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 text-left border-t transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--accent)" }}
              onMouseDown={(e) => {
                e.preventDefault();
                createAndSelect();
              }}
            >
              + Create &quot;#{query.replace(/^#/, "")}&quot;
            </button>
          )}
        </div>
      )}
    </div>
  );
}
