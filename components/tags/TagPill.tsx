"use client";

interface TagPillProps {
  label: string;
  color: string;
  onRemove?: () => void;
  small?: boolean;
}

const colorMap: Record<string, string> = {
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  pink: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  teal: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  orange: "bg-orange-500/15 text-orange-300 border-orange-500/30",
};

export function TagPill({ label, color, onRemove, small }: TagPillProps) {
  const cls = colorMap[color] ?? colorMap.violet;
  return (
    <span
      className={`inline-flex items-center gap-1 border rounded-full font-medium ${cls} ${
        small ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-0.5"
      }`}
    >
      #{label}
      {onRemove && (
        <button
          onClick={onRemove}
          className="opacity-60 hover:opacity-100 leading-none"
          aria-label={`Remove tag ${label}`}
        >
          ×
        </button>
      )}
    </span>
  );
}
