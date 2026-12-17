"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number; // milliseconds, default 4000
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toasts: Toast[];
  showToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const TOAST_ICONS: Record<ToastType, ReactNode> = {
  success: <CheckCircle2 className="w-5 h-5" />,
  error: <XCircle className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
};

const TOAST_COLORS: Record<ToastType, { bg: string; border: string; icon: string; text: string }> = {
  success: { bg: "bg-[#10B981]/10", border: "border-[#10B981]/30", icon: "text-[#10B981]", text: "text-[#10B981]" },
  error:   { bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/30", icon: "text-[#EF4444]", text: "text-[#EF4444]" },
  warning: { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/30", icon: "text-[#F59E0B]", text: "text-[#F59E0B]" },
  info:    { bg: "bg-[#38BDF8]/10", border: "border-[#38BDF8]/30", icon: "text-[#38BDF8]", text: "text-[#38BDF8]" },
};

/**
 * Sistem Toast Notification yang ramah pengguna.
 * - Muncul di pojok kanan bawah (atau dapat diposisikan)
 * - Setiap toast memiliki ikon sesuai tipe (sukses/error/peringatan/info)
 * - Tombol tutup manual (X)
 * - Auto-dismiss setelah durasi (default 4000 ms)
 * - Tema-aware (Light & Dark Mode via CSS variables)
 * - Animasi masuk/keluar halus
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newToast: Toast = { ...toast, id, duration: toast.duration ?? 4000 };
    setToasts((prev) => [...prev, newToast]);
    return id;
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast harus digunakan di dalam ToastProvider");
  }
  return ctx;
}

/**
 * Komponen toast individu.
 */
function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const colors = TOAST_COLORS[toast.type];
  const Icon = TOAST_ICONS[toast.type];

  // Auto-dismiss setelah durasi
  useEffect(() => {
    timerRef.current = setTimeout(() => onDismiss(toast.id), toast.duration);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast.id, toast.duration, onDismiss]);

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg border animate-fade-in transition-all duration-200 min-w-[320px] max-w-[420px] ${
        colors.bg} ${colors.border}`}
      role="alert"
      aria-live="polite"
    >
      <div className={`flex-shrink-0 mt-0.5 ${colors.icon}`}>{Icon}</div>

      <div className="flex-1">
        {toast.title && (
          <h4 className="text-sm font-semibold text-foreground">{toast.title}</h4>
        )}
        <p className={`text-sm ${toast.title ? "text-muted-foreground mt-0.5" : "text-foreground mt-0.5"}`}>
          {toast.message}
        </p>
      </div>

      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Tutup notifikasi"
        className="flex-shrink-0 p-1 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onDismiss={dismissToast} />
        </div>
      ))}
    </div>
  );
}
