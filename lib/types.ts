export type Platform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "twitter"
  | "pinterest"
  | "threads";

export type Stage = "idea" | "script" | "filming" | "editing" | "published";

export type Format =
  | "short_video"
  | "long_video"
  | "carousel"
  | "static_post"
  | "story"
  | "article";

export type Priority = "low" | "medium" | "high";

export interface Tag {
  id: string;
  label: string;
  color: string;
}

export interface PlatformAnalytics {
  primaryMetricLabel: "Views" | "Reach" | "Impressions";
  primaryMetricValue: number;
  likes: number | null;
  comments: number | null;
  saves: number | null;
  shares: number | null;
  watchTime: number | null;
  ctr: number | null;
  publishUrl: string | null;
  fetchedAt: string | null;
}

export interface ContentCard {
  id: string;
  title: string;
  platform: Platform;
  format: Format;
  stage: Stage;
  script: string;
  notes: string;
  referenceUrls: string[];
  tagIds: string[];
  dueDate: string | null;
  priority: Priority | null;
  coverColor: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  analytics: PlatformAnalytics | null;
}

export interface BoardState {
  cards: ContentCard[];
  tags: Tag[];
  version: number;
}

export interface FilterState {
  platforms: Platform[];
  tagIds: string[];
  search: string;
}
