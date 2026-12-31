"use client";

import React from "react";
import { ArrowRight, RefreshCw } from "lucide-react";

export interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * Empty State yang ramah pengguna: ditampilkan saat daftar data, tabel,
 * atau hasil pencarian kosong. Berisi ikon, judul, penjelasan ramah,
 * dan tombol aksi (CTA) opsional. Selaras dengan Light & Dark Mode.
 */
export function EmptyState({
  title = "Tidak ada data",
  description = "Data yang Anda cari belum tersedia. Coba ubah filter atau tambahkan data baru.",
  icon,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-8 md:p-12 gap-4 ${className || ""}`}
    >
      <div
        className="w-24 h-24 rounded-2xl bg-background flex items-center justify-center mb-2 transition-colors duration-200"
      >
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-foreground tracking-tight">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium text-sm px-5 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

      {/* Tombol reset filter sekunder */}
      {actionLabel && !onAction && (
        <button
          className="mt-4 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reset Filter
        </button>
      )}
    </div>
  );
}
