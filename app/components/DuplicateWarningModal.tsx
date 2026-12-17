"use client";

import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export interface DuplicateWarningModalProps {
  open: boolean;
  fileName: string | null;
  onKeep: () => void;
  onCancel: () => void;
  isLoading: boolean;
}

/**
 * Modal Peringatan Duplikat (FR-1.8).
 * Ditampilkan saat API mengembalikan HTTP 409 Conflict karena deteksi
 * duplikat SHA-256. Memberikan opsi "Tetap Unggah" atau "Batalkan File Ini".
 * Mendukung Light & Dark Mode melalui CSS variables.
 */
export function DuplicateWarningModal({
  open,
  fileName,
  onKeep,
  onCancel,
  isLoading,
}: DuplicateWarningModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center no-print">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />
      {/* Kotak Modal */}
      <div
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 mx-4 transition-all duration-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full bg-amber-500/10 text-amber-500 dark:bg-amber-900/30 dark:text-amber-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">
            File Duplikat Terdeteksi
          </h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          File <span className="font-semibold truncate block max-w-[280px]">{fileName ?? "-"}</span>
          terindikasi duplikat berdasarkan tanda tangan SHA-256 (HTTP 409 Conflict).
          Pilih tindakan berikut:
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Batalkan File Ini
          </button>
          <button
            onClick={onKeep}
            disabled={isLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              isLoading
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            {isLoading ? (
              <Loader2Inline className="w-4 h-4 text-primary-foreground animate-spin" />
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Tetap Unggah
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* Inline loader for modal (avoid importing Loader2 twice) */
function Loader2Inline({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="2" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
      <line x1="2" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
    </svg>
  );
}
