"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Mengelola dual theme (Light/Dark) dengan:
 * 1. localStorage untuk menyimpan pilihan user
 * 2. prefers-color-scheme untuk deteksi sistem pada kunjungan pertama
 * 3. Skrip inisialisasi di layout.tsx berjalan sebelum React hydrasi (no-flicker)
 *
 * Pendekatan yang aman untuk hydration:
 * - `theme` diinisialisasi sebagai "system" pada server DAN client.
 * - `resolvedTheme` diinisialisasi sebagai "light" pada server DAN client.
 * - `useEffect` setelah montasi membaca localStorage dan sinkronisasi
 *   resolvedTheme dengan class .html yang telah ditetapkan skrip inisialisasi.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Nilai awal identik untuk server & client
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  const updateHtmlClass = useCallback((resolved: "light" | "dark") => {
    if (resolved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const syncTheme = useCallback((nextTheme: Theme) => {
    let resolved: "light" | "dark";
    if (nextTheme === "system") {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } else {
      resolved = nextTheme;
    }
    setResolvedTheme(resolved);
    updateHtmlClass(resolved);
    try {
      localStorage.setItem("notula-theme", nextTheme);
    } catch {
      // abaikan
    }
  }, [updateHtmlClass]);

  const toggleTheme = useCallback(() => {
    const next = theme === "light" ? "dark" : "light";
    syncTheme(next);
    setThemeState(next);
  }, [theme, syncTheme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    syncTheme(nextTheme);
    setThemeState(nextTheme);
  }, [syncTheme]);

  // Setelah montasi: baca localStorage & sinkronisasi resolvedTheme
  useEffect(() => {
    try {
      const stored = localStorage.getItem("notula-theme") as Theme | null;
      const initialTheme = stored || "system";
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState(initialTheme);
      syncTheme(initialTheme);
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState("system");
      syncTheme("system");
    }
  }, [syncTheme]);

  // Listener untuk perubahan preferensi sistem saat theme = "system"
  useEffect(() => {
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      syncTheme("system");
    };
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, [theme, syncTheme]);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      toggleTheme,
      setTheme,
      isDark: resolvedTheme === "dark",
    }),
    [theme, resolvedTheme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme harus digunakan di dalam ThemeProvider");
  }
  return ctx;
}
