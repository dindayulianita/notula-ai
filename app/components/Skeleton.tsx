"use client";

import React from "react";

/**
 * Loading Skeleton dengan animasi shimmer/pulse yang selaras dengan
 * Light Mode & Dark Mode melalui CSS variables (--muted / --accent).
 *
 * Variasi:
 * - "text"   : baris teks (default)
 * - "title"  : baris teks lebih lebar/panjang (judul)
 * - "circle" : lingkaran (avatar / ikon)
 * - "rect"   : persegi panjang (card / gambar)
 */
export interface SkeletonProps {
  variant?: "text" | "title" | "circle" | "rect";
  className?: string;
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  variant = "text",
  className,
  width,
  height,
}: SkeletonProps) {
  const base =
    "bg-muted rounded-lg overflow-hidden relative animate-pulse";
  const styles: Record<string, string> = {
    text: `h-4 ${width ? `w-[${typeof width === "number" ? width + "px" : width}]` : "w-3/4"}`,
    title: `h-5 ${width ? `w-[${typeof width === "number" ? width + "px" : width}]` : "w-2/3"}`,
    circle: `h-10 w-10 rounded-full ${width ? `w-[${typeof width === "number" ? width + "px" : width}] h-[${typeof height === "number" ? height + "px" : height}]` : ""}`,
    rect: `h-40 w-full rounded-xl ${height ? `h-[${typeof height === "number" ? height + "px" : height}]` : ""}`,
  };

  return (
    <div className={`${base} ${styles[variant]} ${className || ""}`} />
  );
}

/**
 * Skeleton Card — mensimulasikan layout card saat data sedang memuat.
 * Cocok untuk daftar KPI atau card statistik.
 */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={`bg-card border border-border rounded-xl p-4 flex flex-col justify-between min-h-[126px] group transition-all duration-200 ${className || ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton variant="circle" className="w-7 h-7" />
          <Skeleton variant="text" className="w-24 mt-0.5" />
        </div>
        <Skeleton variant="circle" className="w-6 h-6" />
      </div>
      <div className="flex items-end justify-between mt-3">
        <Skeleton variant="title" className="w-1/3 mt-1" />
        <Skeleton variant="rect" className="w-[88px] h-[32px]" />
      </div>
    </div>
  );
}

/**
 * Skeleton List — daftar baris skeleton untuk tabel atau daftar item.
 */
export function SkeletonList({
  count = 4,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className || ""}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-4 p-3 rounded-lg bg-surface border border-border"
        >
          <div className="flex items-center gap-3">
            <Skeleton variant="circle" className="w-8 h-8" />
            <div className="flex flex-col">
              <Skeleton variant="title" className="w-1/2" />
              <Skeleton variant="text" className="w-2/3 mt-1" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton variant="text" className="w-16" />
            <Skeleton variant="circle" className="w-5 h-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
