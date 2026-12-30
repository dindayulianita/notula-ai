"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Trash2,
  ExternalLink,
  FileText,
  ChevronRight,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  DocumentItem,
  DocumentStatus,
  DOCUMENT_STATUS_LABELS,
} from "@/types/notula";
import { useToast } from "@/app/components/Toast";
import { EmptyState } from "@/app/components/EmptyState";
import { useAuth } from "@/app/components/AuthProvider";
import { useRouter } from "next/navigation";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

/* ========================= TIPE & KONSTANTA ========================= */

type StatusColor = Record<DocumentStatus, string>;

const STATUS_COLORS: StatusColor = {
  QUEUED: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  PARSING: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  ANALYZING: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  COMPLETED: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  FAILED: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
};

const STATUS_LABELS: Record<DocumentStatus, string> = {
  QUEUED: "Antrean",
  PARSING: "Mem-paring",
  ANALYZING: "Menganalisis",
  COMPLETED: "Selesai",
  FAILED: "Gagal",
};

/* ========================= KOMPONEN UTAMA ========================= */

export default function DaftarDokumenPage() {
  // ================= SEMUA HOOK DI AWAL =================
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [documents, setDocuments] = useState<DocumentItem[]>(MOCK_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterUnit, setFilterUnit] = useState("");
  const [filterStatus, setFilterStatus] = useState<DocumentStatus | "">("");
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isReprocessing, setIsReprocessing] = useState<string | null>(null);

  // Filtered documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        doc.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.unit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesUnit = filterUnit ? doc.unit === filterUnit : true;
      const matchesStatus = filterStatus ? doc.status === filterStatus : true;
      return matchesSearch && matchesUnit && matchesStatus;
    });
  }, [documents, searchQuery, filterUnit, filterStatus]);

  // Unique units for filter dropdown
  const uniqueUnits = useMemo(
    () => [...new Set(documents.map((d) => d.unit))].sort(),
    [documents]
  );

  /* ========================= HANDLER ========================= */

  const handleDelete = async (id: string) => {
    if (!window.confirm("Yakin ingin menghapus dokumen ini?")) return;
    setIsDeleting(id);
    try {
      // Simulasi API delete
      await new Promise((r) => setTimeout(r, 800));
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      showToast({
        type: "success",
        title: "Dihapus",
        message: "Dokumen berhasil dihapus",
        duration: 3000,
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal Menghapus",
        message: "Terjadi kesalahan saat menghapus dokumen",
        duration: 3500,
      });
    } finally {
      setIsDeleting(null);
    }
  };

  const handleReprocess = (id: string) => {
    setIsReprocessing(id);
    showToast({
      type: "info",
      title: "Memproses Ulang",
      message: "Dokumen sedang diproses ulang oleh sistem",
      duration: 3000,
    });
    setTimeout(() => {
      setDocuments((prev) =>
        prev.map((d) =>
          d.id === id ? { ...d, status: "QUEUED" as DocumentStatus } : d
        )
      );
      setIsReprocessing(null);
      showToast({
        type: "success",
        title: "Diproses Ulang",
        message: "Dokumen telah dimasukkan kembali ke antrean",
        duration: 3000,
      });
    }, 1500);
  };

  const handleViewDetail = (id: string) => {
    router.push(`/documents/${id}`);
  };

  /* ========================= RENDER ========================= */

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses daftar dokumen.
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
            <FileText className="w-4 h-4" />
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
              Daftar Dokumen
            </h1>
            <p className="text-[12px] text-muted-foreground">
              Kelola dan pantai status dokumen notulensi
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Placeholder untuk konsistensi */}
          <div className="hidden md:block" />
        </div>
      </header>

      {/* ================= KONTEN UTAMA ================= */}
      <main className="flex-1 px-4 sm:px-6 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
        <div className="space-y-6">

          {/* ================= FILTER & PENCARIAN ================= */}
          <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari judul, unit, atau ID dokumen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <select
                  value={filterUnit}
                  onChange={(e) => setFilterUnit(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-card text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                >
                  <option value="">Semua Unit</option>
                  {uniqueUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as DocumentStatus | "")}
                  className="w-full pl-4 py-2.5 rounded-lg border border-input bg-card text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                >
                  <option value="">Semua Status</option>
                  {Object.entries(STATUS_LABELS).map(([key, label]) => (
                    <option key={key} value={key as DocumentStatus}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* ================= TABEL DOKUMEN ================= */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">
                Daftar Dokumen ({filteredDocuments.length})
              </h3>
            </div>

            {filteredDocuments.length === 0 ? (
              <EmptyState
                title="Tidak ada dokumen"
                description="Coba ubah kata kunci pencarian atau filter status."
                icon={<FileText className="w-8 h-8 text-muted-foreground" />}
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Dokumen
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Unit
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredDocuments.map((doc) => (
                      <tr
                        key={doc.id}
                        className="hover:bg-accent/50 transition-colors duration-200 group"
                      >
                        <td className="px-4 py-3 text-sm text-foreground">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-foreground block">
                                {doc.judul}
                              </span>
                              <p className="text-xs text-muted-foreground">
                                {doc.tanggal} • {doc.file_size} KB
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">
                          {doc.unit}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${STATUS_COLORS[doc.status]}`}
                          >
                            {DOCUMENT_STATUS_LABELS[doc.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleViewDetail(doc.id)}
                              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                              title="Lihat Detail"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </button>

                            {(doc.status === "FAILED" ||
                              doc.status === "COMPLETED") && (
                              <button
                                onClick={() => handleReprocess(doc.id)}
                                disabled={isReprocessing === doc.id}
                                className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Proses Ulang"
                              >
                                {isReprocessing === doc.id ? (
                                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                                ) : (
                                  <RefreshCw className="w-4 h-4" />
                                )}
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(doc.id)}
                              disabled={isDeleting === doc.id}
                              className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Hapus"
                            >
                              {isDeleting === doc.id ? (
                                <Loader2 className="w-3 h-3 text-red-400 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </button>
                          </div>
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
