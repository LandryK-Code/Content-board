import type { Stage, Platform, Format, BoardState } from "./types";

export const STAGES: { id: Stage; label: string; color: string }[] = [
  { id: "idea", label: "Idea", color: "border-sky-500" },
  { id: "script", label: "Script", color: "border-amber-500" },
  { id: "filming", label: "Filming", color: "border-orange-500" },
  { id: "editing", label: "Editing", color: "border-violet-500" },
  { id: "published", label: "Published", color: "border-emerald-500" },
];

export const STAGE_IDS: Stage[] = STAGES.map((s) => s.id);

export const PLATFORMS: { id: Platform; label: string; color: string; emoji: string }[] = [
  { id: "instagram", label: "Instagram", color: "#E1306C", emoji: "📸" },
  { id: "tiktok", label: "TikTok", color: "#69C9D0", emoji: "🎵" },
  { id: "youtube", label: "YouTube", color: "#FF0000", emoji: "▶️" },
  { id: "linkedin", label: "LinkedIn", color: "#0A66C2", emoji: "💼" },
  { id: "twitter", label: "Twitter/X", color: "#1DA1F2", emoji: "🐦" },
  { id: "pinterest", label: "Pinterest", color: "#E60023", emoji: "📌" },
  { id: "threads", label: "Threads", color: "#000000", emoji: "🧵" },
];

export const FORMATS: { id: Format; label: string }[] = [
  { id: "short_video", label: "Short Video" },
  { id: "long_video", label: "Long Video" },
  { id: "carousel", label: "Carousel" },
  { id: "static_post", label: "Static Post" },
  { id: "story", label: "Story" },
  { id: "article", label: "Article" },
];

export const TAG_COLORS = [
  "violet", "sky", "emerald", "amber", "rose", "pink", "teal", "orange",
];

export const COVER_COLORS = [
  "border-violet-500",
  "border-sky-500",
  "border-emerald-500",
  "border-amber-500",
  "border-rose-500",
  "border-pink-500",
  "border-teal-500",
];

export const PRIMARY_METRIC_BY_PLATFORM: Record<string, "Views" | "Reach" | "Impressions"> = {
  youtube: "Views",
  tiktok: "Views",
  threads: "Views",
  instagram: "Reach",
  linkedin: "Impressions",
  twitter: "Impressions",
  pinterest: "Impressions",
};

export const CURRENT_VERSION = 1;

export const DEFAULT_STATE: BoardState = {
  version: CURRENT_VERSION,
  cards: [],
  tags: [
    { id: "tag-1", label: "tutorial", color: "violet" },
    { id: "tag-2", label: "lifestyle", color: "sky" },
    { id: "tag-3", label: "productivity", color: "emerald" },
  ],
};
