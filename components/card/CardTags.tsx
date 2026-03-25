"use client";

import { useBoard } from "@/context/BoardContext";
import { TagPill } from "@/components/tags/TagPill";

interface CardTagsProps {
  tagIds: string[];
}

export function CardTags({ tagIds }: CardTagsProps) {
  const { state } = useBoard();
  const tags = tagIds
    .map((id) => state.tags.find((t) => t.id === id))
    .filter(Boolean) as typeof state.tags;

  if (tags.length === 0) return null;

  const visible = tags.slice(0, 3);
  const overflow = tags.length - 3;

  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {visible.map((tag) => (
        <TagPill key={tag.id} label={tag.label} color={tag.color} small />
      ))}
      {overflow > 0 && (
        <span className="text-[10px] px-1.5 py-0.5 rounded-full border font-medium"
          style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}>
          +{overflow}
        </span>
      )}
    </div>
  );
}
