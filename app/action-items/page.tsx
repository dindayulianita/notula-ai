"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Clock,
  ChevronRight,
  ExternalLink,
  Users,
  Mail,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { ActionStatus } from "@/types/notula";
import {
  ALL_ACTION_ITEMS,
  ACTION_STATUS_LABELS,
} from "@/lib/mock-data";
import { useToast } from "@/app/components/Toast";
import { EmptyState } from "@/app/components/EmptyState";
import { useAuth } from "@/app/components/AuthProvider";
import { useRouter } from "next/navigation";

/* ========================= TIPE & KONSTANTA ========================= */

const STATUS_COLORS: Record<ActionStatus, string> = {
  OPEN: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  IN_PROGRESS:
    "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  DONE: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  CANCELLED: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
};
const ACTION_STATUSES: ActionStatus[] = [
  "OPEN",
  "IN_PROGRESS",
  "DONE",
  "CANCELLED",
];

/* ========================= KOMPONEN UTAMA ========================= */

export default function ActionItemsPage() {
  // ================= SEMUA HOOK DI AWAL =================
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  // Filter state
  const [filterStatus, setFilterStatus] = useState<ActionStatus | "">("");
  const [filterPIC, setFilterPIC] = useState("");
  const [onlyOverdue, setOnlyOverdue] = useState(false);

  // --- STATE TINDAK LANJUT: simpan status terbaru per item ---
  const [actionItemStatus, setActionItemStatus] = useState<
    Record<string, ActionStatus>
  >(() =>
    ALL_ACTION_ITEMS.reduce<Record<string, ActionStatus>>((statusById, item) => {
      statusById[item.id] = item.status;
      return statusById;
    }, {})
  );

  // Filtered items
  const filteredItems = useMemo(() => {
    return ALL_ACTION_ITEMS.filter((item) => {
      const matchesStatus =
        filterStatus ? item.status === filterStatus : true;
      const matchesPIC = filterPIC ? item.pic.includes(filterPIC) : true;
      const matchesOverdue = onlyOverdue ? item.isOverdue : true;
      return matchesStatus && matchesPIC && matchesOverdue;
    });
  }, [filterStatus, filterPIC, onlyOverdue]);

  const overdueCount = ALL_ACTION_ITEMS.filter((a) => a.isOverdue).length;
  const inProgressCount = ALL_ACTION_ITEMS.filter(
    (a) => a.status === "IN_PROGRESS"
  ).length;

  /* ========================= HANDLER ========================= */

  const handleStatusChange = (
    id: string,
    newStatus: ActionStatus
  ) => {
    // Update state
    setActionItemStatus((prev) => ({
      ...prev,
      [id]: newStatus,
    }));
    showToast({
      type: "success",
      title: "Status Diperbarui",
      message: `Status tindak lanjut diubah ke ${ACTION_STATUS_LABELS[newStatus]}`,
      duration: 3000,
    });
  };

  const handleViewDetail = (dokumenId: string) => {
    router.push(`/documents/${dokumenId}`);
  };

  /* ========================= RENDER ========================= */

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <Mail className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses halaman tindak lanjut.
          </p>
          <button
            onClick={() => {
              const defaultUser = {
                id: "1",
                name: "Dinda Yulianita",
                email: "dinda.yulianita@kkp.go.id",
                role: "ADMIN",
                unit: "Divisi IT Biro Perencanaan",
              };
              localStorage.setItem(
                "notula_auth_session",
                JSON.stringify(defaultUser)
              );
              window.location.reload();
            }}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium px-5 py-3 rounded-xl hover:bg-primary/90 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Masuk ke Sistem</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      {/* ================= HEADER HALAMAN ================= */}
      <header className="sticky top-0 z-40 h-[72px] bg-surface border-b border-border px-4 md:px-6 flex items-center justify-between transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            aria-label="Kembali ke Beranda"
            className="p-2 rounded-lg bg-card border border-border text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <div>
            <h1 className="text-[19px] font-bold tracking-tight text-foreground">
              Tindak Lanjut
            </h1>
            <p className="text-[12px] text-muted-foreground">
              Kelola dan pantau status action item dari semua dokumen
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:block" />
        </div>
      </header>

      {/* ================= KONTEN UTAMA ================= */}
      <main className="flex-1 px-4 sm:px-6 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
        <div className="space-y-6">

          {/* ================= RINGKASAN STATUS ================= */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">
                  Total Action Item
                </p>
                <h3 className="text-[28px] font-extrabold text-foreground leading-none">
                  {ALL_ACTION_ITEMS.length}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">
                  Terlambat
                </p>
                <h3 className="text-[28px] font-extrabold text-red-600 dark:text-red-400 leading-none">
                  {overdueCount}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">
                  Sedang Diproses
                </p>
                <h3 className="text-[28px] font-extrabold text-blue-600 dark:text-blue-400 leading-none">
                  {inProgressCount}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <RefreshCw className="w-5 h-5" />
              </div>
            </div>
          </section>

          {/* ================= FILTER ================= */}
          <section className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari nama PIC atau tugas..."
                  value={filterPIC}
                  onChange={(e) => setFilterPIC(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                />
              </div>

              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value as ActionStatus | "")
                  }
                  className="w-full pl-4 py-2.5 rounded-lg border border-input bg-card text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                >
                  <option value="">Semua Status</option>
                  {ACTION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {ACTION_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 cursor-pointer select-none group" onClick={() => setOnlyOverdue(!onlyOverdue)}>
                <div className={`w-5 h-5 rounded border border-input transition-colors duration-200 ${
                  onlyOverdue ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border"
                }`}>
                  {onlyOverdue && (
                    <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                  )}
                </div>
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  Hanya yang Terlambat
                </span>
              </div>
            </div>
          </section>

          {/* ================= TABEL TINDAK LANJUT ================= */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">
                Daftar Tindak Lanjut ({filteredItems.length})
              </h3>
            </div>

            {filteredItems.length === 0 ? (
              <EmptyState
                title="Tidak ada tindak lanjut"
                description="Coba ubah filter pencarian atau status."
                icon={<Mail className="w-8 h-8 text-muted-foreground" />}
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Tugas
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        PIC
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Tenggat
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                        Dokumen Sumber
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredItems.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-accent/50 transition-colors duration-200 group"
                      >
                        <td className="px-4 py-3 text-sm text-foreground">
                          <span className="font-medium">{item.tugas}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">
                          {item.pic}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                              item.isOverdue
                                ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                                : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            }`}
                          >
                            {item.isOverdue ? "Terlambat" : "Aman"}
                            <Clock className="w-2.5 h-2.5" />
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <select
                            value={actionItemStatus[item.id]}
                            onChange={(e) => {
                              handleStatusChange(
                                item.id,
                                e.target.value as ActionStatus
                              );
                            }}
                            className={`w-full text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent cursor-pointer transition-colors duration-200 ${
                              STATUS_COLORS[actionItemStatus[item.id]]
                            }`}
                          >
                            {ACTION_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {ACTION_STATUS_LABELS[status]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">
                          <button
                            onClick={() => handleViewDetail(item.dokumenId)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/90 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                          >
                            {item.dokumen}
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
