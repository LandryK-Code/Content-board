"use client";

import { Modal } from "./Modal";

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message?: string;
}

export function ConfirmDialog({ open, onClose, onConfirm, message }: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-6 text-center">
        <p className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
          Delete this card?
        </p>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          {message ?? "This action cannot be undone."}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium border transition-all hover:bg-gray-50"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
            style={{ background: "var(--accent)" }}
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
}
