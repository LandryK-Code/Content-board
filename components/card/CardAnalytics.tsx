"use client";

import { formatNumber } from "@/lib/utils";
import type { PlatformAnalytics } from "@/lib/types";

interface CardAnalyticsProps {
  analytics: PlatformAnalytics | null;
  onAddAnalytics?: () => void;
}

export function CardAnalytics({ analytics, onAddAnalytics }: CardAnalyticsProps) {
  if (!analytics || analytics.primaryMetricValue === 0) {
    return (
      <button
        onClick={onAddAnalytics}
        className="mt-2 text-xs transition-colors hover:underline"
        style={{ color: "var(--accent)" }}
      >
        + Add analytics
      </button>
    );
  }

  return (
    <div className="mt-2 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            {analytics.primaryMetricLabel}
          </span>
          <span className="text-sm font-bold tabular-nums" style={{ color: "var(--text-primary)" }}>
            {formatNumber(analytics.primaryMetricValue)}
          </span>
        </div>
        {analytics.likes != null && analytics.likes > 0 && (
          <div className="flex items-center gap-1">
            <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>♥</span>
            <span className="text-xs tabular-nums" style={{ color: "var(--text-muted)" }}>
              {formatNumber(analytics.likes)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
