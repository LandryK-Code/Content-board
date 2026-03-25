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

const inputStyle = {
  background: "var(--bg-base)",
  borderColor: "var(--border)",
  color: "var(--text-primary)",
};

const selectClass =
  "px-2.5 py-1.5 rounded-xl border text-[13px] outline-none transition-all";

const textareaClass =
  "w-full px-3 py-2.5 rounded-xl border text-[13px] outline-none resize-none transition-all";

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
            className="px-6 pt-6 pb-4"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <input
                className="flex-1 text-[20px] font-bold bg-transparent outline-none placeholder:font-normal"
                style={{ color: "var(--text-primary)" }}
                placeholder="Card title..."
                value={form.title ?? ""}
                onChange={(e) => set("title", e.target.value)}
                autoFocus
              />
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xl leading-none flex-shrink-0 transition-all hover:scale-110 active:scale-95"
                style={{ color: "var(--text-muted)", background: "var(--bg-base)" }}
              >
                ×
              </button>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Platform</label>
                <select
                  value={form.platform}
                  onChange={(e) => set("platform", e.target.value as ContentCard["platform"])}
                  className={selectClass}
                  style={inputStyle}
                >
                  {PLATFORMS.map((p) => (
                    <option key={p.id} value={p.id}>{p.emoji} {p.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Format</label>
                <select
                  value={form.format}
                  onChange={(e) => set("format", e.target.value as ContentCard["format"])}
                  className={selectClass}
                  style={inputStyle}
                >
                  {FORMATS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Stage</label>
                <select
                  value={form.stage}
                  onChange={(e) => set("stage", e.target.value as Stage)}
                  className={selectClass}
                  style={inputStyle}
                >
                  {STAGES.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Priority</label>
                <select
                  value={form.priority ?? ""}
                  onChange={(e) => set("priority", (e.target.value || null) as ContentCard["priority"])}
                  className={selectClass}
                  style={inputStyle}
                >
                  <option value="">None</option>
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
              <label className="text-[11px] font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>Tags</label>
              <TagInput
                selectedTagIds={form.tagIds ?? []}
                onChange={(ids) => set("tagIds", ids)}
              />
            </div>

            {/* Script */}
            <div>
              <label className="text-[11px] font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>Script / Caption</label>
              <textarea
                rows={4}
                value={form.script ?? ""}
                onChange={(e) => set("script", e.target.value)}
                className={textareaClass}
                style={inputStyle}
                placeholder="Write your script, caption, or talking points..."
                onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-soft)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Notes */}
            <div>
              <label className="text-[11px] font-medium block mb-1.5" style={{ color: "var(--text-muted)" }}>Notes</label>
              <textarea
                rows={2}
                value={form.notes ?? ""}
                onChange={(e) => set("notes", e.target.value)}
                className={textareaClass}
                style={inputStyle}
                placeholder="Shot list, director notes, reminders..."
                onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-soft)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Due date + cover color */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Due date</label>
                <input
                  type="date"
                  value={form.dueDate ?? ""}
                  onChange={(e) => set("dueDate", e.target.value || null)}
                  className="px-3 py-2 rounded-xl border text-[13px] outline-none transition-all"
                  style={{ ...inputStyle, colorScheme: "light" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Card color</label>
                <div className="flex gap-1.5 flex-wrap pt-1">
                  {COVER_COLORS.map((color) => {
                    const colorClass = color.replace("border-", "bg-").replace("-500", "-400");
                    return (
                      <button
                        key={color}
                        onClick={() => set("coverColor", color)}
                        className={`w-5 h-5 rounded-full ${colorClass} transition-all ${
                          form.coverColor === color
                            ? "scale-125 ring-2 ring-offset-1 ring-gray-400"
                            : "hover:scale-110"
                        }`}
                        aria-label={`Set cover color ${color}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Analytics (Published only) */}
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
            className="px-6 py-4 flex items-center justify-between gap-3"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="flex gap-2">
              {prevStage && (
                <button
                  onClick={() => set("stage", prevStage.id)}
                  className="px-3 py-1.5 rounded-xl border text-[12px] font-medium transition-all hover:bg-gray-50"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  ← {prevStage.label}
                </button>
              )}
              {nextStage && (
                <button
                  onClick={() => set("stage", nextStage.id)}
                  className="px-3 py-1.5 rounded-xl border text-[12px] font-medium transition-all hover:bg-gray-50"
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
                  className="px-3 py-1.5 rounded-xl text-[12px] font-medium transition-all hover:scale-105"
                  style={{ color: "#D92B2B", background: "#FFF0F0" }}
                >
                  Delete
                </button>
              )}
              <button
                onClick={save}
                disabled={!form.title?.trim()}
                className="px-5 py-1.5 rounded-xl text-[13px] font-semibold transition-all hover:scale-105 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100"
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
