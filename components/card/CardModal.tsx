"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { TagInput } from "@/components/tags/TagInput";
import { CardModalAnalytics } from "./CardModalAnalytics";
import { useBoard } from "@/context/BoardContext";
import { STAGES, PLATFORMS, FORMATS, COVER_COLORS, PRIMARY_METRIC_BY_PLATFORM } from "@/lib/constants";
import type { ContentCard, Stage, PlatformAnalytics } from "@/lib/types";
import { now } from "@/lib/utils";

interface CardModalProps {
  card: ContentCard | null;
  defaultStage?: Stage;
  open: boolean;
  onClose: () => void;
}

export function CardModal({ card, defaultStage, open, onClose }: CardModalProps) {
  const { addCard, updateCard, deleteCard } = useBoard();
  const [form, setForm] = useState<Partial<ContentCard>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (open) {
      if (card) {
        setForm({ ...card });
      } else {
        setForm({
          title: "",
          platform: "instagram",
          format: "short_video",
          stage: defaultStage ?? "idea",
          script: "",
          notes: "",
          referenceUrls: [],
          tagIds: [],
          dueDate: null,
          priority: null,
          coverColor: COVER_COLORS[0],
          analytics: null,
        });
      }
    }
  }, [open, card, defaultStage]);

  function set<K extends keyof ContentCard>(key: K, value: ContentCard[K]) {
    // Auto-init analytics when stage is set to published
    if (key === "stage" && value === "published") {
      setForm((prev) => {
        if (!prev.analytics) {
          const platform = prev.platform ?? "instagram";
          const label = PRIMARY_METRIC_BY_PLATFORM[platform] ?? "Views";
          const analytics: PlatformAnalytics = {
            primaryMetricLabel: label,
            primaryMetricValue: 0,
            likes: null,
            comments: null,
            saves: null,
            shares: null,
            watchTime: null,
            ctr: null,
            publishUrl: null,
            fetchedAt: null,
          };
          return { ...prev, [key]: value, analytics, publishedAt: now() };
        }
        return { ...prev, [key]: value };
      });
      return;
    }

    // Update analytics label when platform changes
    if (key === "platform" && form.analytics) {
      const label = PRIMARY_METRIC_BY_PLATFORM[value as string] ?? "Views";
      setForm((prev) => ({
        ...prev,
        [key]: value,
        analytics: prev.analytics ? { ...prev.analytics, primaryMetricLabel: label } : null,
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function save() {
    if (!form.title?.trim()) return;
    if (card) {
      updateCard(card.id, form);
    } else {
      addCard(form);
    }
    onClose();
  }

  const isPublished = form.stage === "published";
  const currentStageIdx = STAGES.findIndex((s) => s.id === form.stage);
  const prevStage = currentStageIdx > 0 ? STAGES[currentStageIdx - 1] : null;
  const nextStage = currentStageIdx < STAGES.length - 1 ? STAGES[currentStageIdx + 1] : null;

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <div className="max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div
            className="px-6 pt-6 pb-4 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <input
                className="flex-1 text-xl font-bold bg-transparent outline-none"
                style={{ color: "var(--text-primary)" }}
                placeholder="Card title..."
                value={form.title ?? ""}
                onChange={(e) => set("title", e.target.value)}
                autoFocus
              />
              <button
                onClick={onClose}
                className="text-xl leading-none opacity-40 hover:opacity-80 transition-opacity mt-1"
                style={{ color: "var(--text-primary)" }}
              >
                ×
              </button>
            </div>

            {/* Platform + Format + Stage row */}
            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs" style={{ color: "var(--text-muted)" }}>Platform</label>
                <select
                  value={form.platform}
                  onChange={(e) => set("platform", e.target.value as ContentCard["platform"])}
                  className="px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{
                    background: "var(--bg-base)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  {PLATFORMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.emoji} {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs" style={{ color: "var(--text-muted)" }}>Format</label>
                <select
                  value={form.format}
                  onChange={(e) => set("format", e.target.value as ContentCard["format"])}
                  className="px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{
                    background: "var(--bg-base)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  {FORMATS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs" style={{ color: "var(--text-muted)" }}>Stage</label>
                <select
                  value={form.stage}
                  onChange={(e) => set("stage", e.target.value as Stage)}
                  className="px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{
                    background: "var(--bg-base)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  {STAGES.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs" style={{ color: "var(--text-muted)" }}>Priority</label>
                <select
                  value={form.priority ?? ""}
                  onChange={(e) => set("priority", (e.target.value || null) as ContentCard["priority"])}
                  className="px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{
                    background: "var(--bg-base)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="">No priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-4 flex flex-col gap-4">
            {/* Tags */}
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>
                Tags
              </label>
              <TagInput
                selectedTagIds={form.tagIds ?? []}
                onChange={(ids) => set("tagIds", ids)}
              />
            </div>

            {/* Script */}
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>
                Script / Caption
              </label>
              <textarea
                rows={4}
                value={form.script ?? ""}
                onChange={(e) => set("script", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-sm outline-none resize-none focus:border-[var(--accent)] transition-colors"
                style={{
                  background: "var(--bg-base)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
                placeholder="Write your script, caption, or talking points..."
              />
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>
                Notes
              </label>
              <textarea
                rows={2}
                value={form.notes ?? ""}
                onChange={(e) => set("notes", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border text-sm outline-none resize-none focus:border-[var(--accent)] transition-colors"
                style={{
                  background: "var(--bg-base)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
                placeholder="Shot list, director notes, reminders..."
              />
            </div>

            {/* Due date + cover color */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  Due date
                </label>
                <input
                  type="date"
                  value={form.dueDate ?? ""}
                  onChange={(e) => set("dueDate", e.target.value || null)}
                  className="px-3 py-2 rounded-lg border text-sm outline-none"
                  style={{
                    background: "var(--bg-base)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                    colorScheme: "dark",
                  }}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  Card color
                </label>
                <div className="flex gap-1.5 flex-wrap pt-1">
                  {COVER_COLORS.map((color) => {
                    const colorClass = color.replace("border-", "bg-").replace("-500", "-400");
                    return (
                      <button
                        key={color}
                        onClick={() => set("coverColor", color)}
                        className={`w-5 h-5 rounded-full ${colorClass} transition-transform ${
                          form.coverColor === color ? "scale-125 ring-2 ring-white/40" : "hover:scale-110"
                        }`}
                        aria-label={`Set cover color ${color}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Analytics section (Published only) */}
            {isPublished && form.analytics && (
              <CardModalAnalytics
                analytics={form.analytics}
                platform={form.platform ?? "instagram"}
                onChange={(analytics) => set("analytics", analytics)}
              />
            )}
          </div>

          {/* Footer */}
          <div
            className="px-6 py-4 border-t flex items-center justify-between gap-3"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex gap-2">
              {prevStage && (
                <button
                  onClick={() => set("stage", prevStage.id)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium hover:bg-white/5 transition-colors"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  ← {prevStage.label}
                </button>
              )}
              {nextStage && (
                <button
                  onClick={() => set("stage", nextStage.id)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium hover:bg-white/5 transition-colors"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                >
                  {nextStage.label} →
                </button>
              )}
            </div>

            <div className="flex gap-2 ml-auto">
              {card && (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  Delete
                </button>
              )}
              <button
                onClick={save}
                disabled={!form.title?.trim()}
                className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: "var(--accent)", color: "white" }}
              >
                {card ? "Save" : "Create"}
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          if (card) deleteCard(card.id);
          onClose();
        }}
      />
    </>
  );
}
