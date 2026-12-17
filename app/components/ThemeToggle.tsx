"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/app/components/ThemeProvider";

/**
 * Tombol toggle tema (Matahari <-> Bulan) yang ditempatkan di Navbar/Header.
 * Memiliki feedback visual: hover, focus-visible (aksesibilitas keyboard),
 * serta micro-interaction saat ditekan (active:scale-95).
 *
 * resolvedTheme diinisialisasi via lazy initializer yang memeriksa
 * document.documentElement.classList (yang telah di-set oleh skrip inisialisasi
 * di layout.tsx sebelum hydrasi), sehingga tidak ada hydration mismatch
 * dan tidak ada flashing ikon.
 */
export function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Berpindah ke mode terang" : "Berpindah ke mode gelap"}
      title={isDark ? "Mode Gelap (aktif)" : "Mode Terang"}
      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 border border-border/60 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-95 cursor-pointer"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
      )}
    </button>
  );
}
