"use client";

import type { PlatformAnalytics, Platform } from "@/lib/types";
import { PRIMARY_METRIC_BY_PLATFORM } from "@/lib/constants";

interface CardModalAnalyticsProps {
  analytics: PlatformAnalytics;
  platform: Platform;
  onChange: (analytics: PlatformAnalytics) => void;
}

function NumInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
        {label}
      </label>
      <input
        type="number"
        min={0}
        value={value ?? ""}
        onChange={(e) =>
          onChange(e.target.value === "" ? null : Number(e.target.value))
        }
        className="px-3 py-2 rounded-lg border text-sm outline-none focus:border-[var(--accent)] transition-colors"
        style={{
          background: "var(--bg-base)",
          borderColor: "var(--border)",
          color: "var(--text-primary)",
        }}
        placeholder="—"
      />
    </div>
  );
}

export function CardModalAnalytics({
  analytics,
  platform,
  onChange,
}: CardModalAnalyticsProps) {
  const label = PRIMARY_METRIC_BY_PLATFORM[platform] ?? "Views";
  const showWatchTime = platform === "youtube" || platform === "tiktok";
  const showCtr = platform === "youtube";

  function update(patch: Partial<PlatformAnalytics>) {
    onChange({ ...analytics, ...patch, primaryMetricLabel: label });
  }

  return (
    <div className="mt-4 p-4 rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--bg-base)" }}>
      <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
        Analytics
      </h3>

      {/* Primary metric */}
      <div className="mb-4">
        <label className="text-xs font-medium block mb-1" style={{ color: "var(--text-muted)" }}>
          {label} (primary)
        </label>
        <input
          type="number"
          min={0}
          value={analytics.primaryMetricValue || ""}
          onChange={(e) =>
            update({ primaryMetricValue: Number(e.target.value) || 0 })
          }
          className="w-full px-3 py-2 rounded-lg border text-lg font-bold outline-none focus:border-[var(--accent)] transition-colors"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
          }}
          placeholder="0"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <NumInput
          label="Likes"
          value={analytics.likes}
          onChange={(v) => update({ likes: v })}
        />
        <NumInput
          label="Comments"
          value={analytics.comments}
          onChange={(v) => update({ comments: v })}
        />
        <NumInput
          label="Saves / Bookmarks"
          value={analytics.saves}
          onChange={(v) => update({ saves: v })}
        />
        <NumInput
          label="Shares / Reposts"
          value={analytics.shares}
          onChange={(v) => update({ shares: v })}
        />
        {showWatchTime && (
          <NumInput
            label="Avg Watch Time (s)"
            value={analytics.watchTime}
            onChange={(v) => update({ watchTime: v })}
          />
        )}
        {showCtr && (
          <NumInput
            label="CTR %"
            value={analytics.ctr}
            onChange={(v) => update({ ctr: v })}
          />
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            Published URL
          </label>
          <input
            type="url"
            value={analytics.publishUrl ?? ""}
            onChange={(e) => update({ publishUrl: e.target.value || null })}
            className="px-3 py-2 rounded-lg border text-sm outline-none focus:border-[var(--accent)] transition-colors"
            style={{
              background: "var(--bg-base)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
}
