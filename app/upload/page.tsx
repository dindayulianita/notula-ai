"use client";

import React, { useState, useRef } from "react";
import {
  Upload,
  FileText,
  X,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Download,
  Clock,
  Calendar,
  User as UserIcon,
  Building2,
  Hash,
  Plus,
} from "lucide-react";
import { useToast } from "@/app/components/Toast";
import { EmptyState } from "@/app/components/EmptyState";
import { DuplicateWarningModal } from "@/app/components/DuplicateWarningModal";
import { useAuth } from "@/app/components/AuthProvider";
import { useRouter } from "next/navigation";

/* ========================= TIPE & KONSTANTA ========================= */

type FileStatus = "idle" | "queued" | "uploading" | "success" | "error" | "duplicate";

interface UploadFileItem {
  id: string;
  file: File;
  status: FileStatus;
  progress: number;
  frontmatter: Record<string, string> | null;
  rawContent: string | null;
  errors: string[];
  dateFilled: boolean;
  selectedDate: string;
  sha256?: string;
}

const MAX_FILES = 20;
const MAX_SIZE_MB = 2;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const ALLOWED_EXTENSION = ".md";
const ALLOWED_MIME_TYPES = ["text/markdown", "text/plain"];

/* ========================= FUNGSI PENUNJANG ========================= */

/**
 * Parse blok YAML frontmatter (`--- ... ---`) dari isi file .md.
 * Mengembalikan objek metadata atau null jika tidak ada frontmatter.
 */
function parseFrontmatter(content: string): Record<string, string> | null {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*/);
  if (!match) return null;

  const data: Record<string, string> = {};
  match[1].split("\n").forEach((line) => {
    const idx = line.indexOf(":");
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      let value = line.slice(idx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      data[key] = value;
    }
  });
  return Object.keys(data).length > 0 ? data : null;
}

/**
 * Hitung SHA-256 dari file untuk deteksi duplikat (simulasi FR-1.8).
 */
async function computeSHA256(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Format ukuran file ke string yang mudah dibaca.
 */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Validasi file tunggal: ekstensi dan ukuran.
 * Mengembalikan array pesan error (kosong jika valid).
 */
function validateFile(file: File): string[] {
  const errors: string[] = [];
  const ext = file.name.toLowerCase().endsWith(ALLOWED_EXTENSION);
  const mimeOk = ALLOWED_MIME_TYPES.includes(file.type) || file.type === "";

  if (!ext || !mimeOk) {
    errors.push("Ekstensi file harus .md (Markdown)");
  }
  if (file.size > MAX_SIZE_BYTES) {
    errors.push(`Ukuran file melebihi ${MAX_SIZE_MB} MB`);
  }
  return errors;
}

/* ========================= KOMPONEN UTAMA ========================= */

export default function UploadDokumenPage() {
  // ================= SEMUA HOOK DI AWAL =================
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploadingAll, setUploadingAll] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState<{
    open: boolean;
    fileId: string | null;
    fileName: string | null;
  }>({ open: false, fileId: null, fileName: null });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Jika belum ada user, tampilkan halaman login sederhana
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <UserIcon className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses halaman unggah dokumen.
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
              router.push("/upload");
            }}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium px-5 py-3 rounded-xl hover:bg-primary/90 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
          >
            <UserIcon className="w-4 h-4" />
            <span>Masuk ke Sistem</span>
          </button>
        </div>
      </div>
    );
  }

  /* ========================= HANDLER FILE ========================= */

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    await processFiles(droppedFiles);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    await processFiles(Array.from(e.target.files));
    e.target.value = "";
  };

  const processFiles = async (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);

    // Validasi jumlah total file (maksimal 20)
    if (files.length + fileArray.length > MAX_FILES) {
      showToast({
        type: "error",
        title: "Terlalu Banyak File",
        message: `Maksimal ${MAX_FILES} file per sekali unggah. Saat ini sudah ada ${files.length} file dalam antrean.`,
        duration: 4000,
      });
      return;
    }

    for (const file of fileArray) {
      // Validasi ekstensi & ukuran
      const fileErrors = validateFile(file);

      // Baca konten & parse frontmatter
      let frontmatter: Record<string, string> | null = null;
      let rawContent: string | null = null;
      let dateFilled = false;

      if (fileErrors.length === 0) {
        rawContent = await readFileAsText(file);
        frontmatter = parseFrontmatter(rawContent ?? "");
        // Tanggal wajib diisi jika tidak ada di frontmatter
        dateFilled = !!frontmatter?.tanggal;
      }

      const item: UploadFileItem = {
        id: crypto.randomUUID(),
        file,
        status: fileErrors.length > 0 ? "error" : "idle",
        progress: 0,
        frontmatter,
        rawContent,
        errors: fileErrors,
        dateFilled,
        selectedDate: "",
      };

      setFiles((prev) => [...prev, item]);
    }

    // Validasi apakah semua file memiliki tanggal
    const allDatesFilled = files.every((f) => f.dateFilled);
    if (!allDatesFilled && files.some((f) => f.status !== "error")) {
      showToast({
        type: "warning",
        title: "Tanggal Wajib Diisi",
        message: "Beberapa file belum memiliki tanggal. Silakan isi tanggal sebelum mengunggah.",
        duration: 3500,
      });
    }
  };

  const readFileAsText = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = () => reject(new Error("Gagal membaca file"));
      reader.readAsText(file);
    });

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const clearAllFiles = () => {
    setFiles([]);
  };

  const handleDateChange = (id: string, date: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, selectedDate: date, dateFilled: !!date } : f
      )
    );
  };

  /* ========================= HANDLER UNGGAH ========================= */

  const canUpload = files.some(
    (f) => f.status === "idle" && f.dateFilled
  ) && !uploadingAll;

  const handleUploadAll = async () => {
    if (!canUpload) return;

    const uploadable = files.filter(
      (f) => f.status === "idle" && f.dateFilled
    );
    if (uploadable.length === 0) return;

    setUploadingAll(true);

    for (const fileItem of uploadable) {
      // Simulasi proses unggah per file
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileItem.id ? { ...f, status: "uploading", progress: 0 } : f
        )
      );

      // Simulasi SHA-256 (FR-1.8)
      const sha = await computeSHA256(fileItem.file);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileItem.id ? { ...f, sha256: sha } : f
        )
      );

      // Simulasi deteksi duplikat 409 (10% kemungkinan untuk demonstrasi)
      const isDuplicate = Math.random() < 0.1;

      if (isDuplicate) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileItem.id
              ? { ...f, status: "duplicate", progress: 100 }
              : f
          )
        );
        setDuplicateModal({
          open: true,
          fileId: fileItem.id,
          fileName: fileItem.file.name,
        });
        continue; // Tunggu keputusan user via modal
      }

      // Simulasi progres unggah (FR-1.9)
      for (let p = 5; p <= 100; p += 5) {
        await new Promise((r) => setTimeout(r, 80));
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileItem.id ? { ...f, progress: p } : f
          )
        );
      }

      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileItem.id
            ? { ...f, status: "success", progress: 100 }
            : f
        )
      );

      showToast({
        type: "success",
        title: "Berhasil diantrekan",
        message: `${fileItem.file.name} telah masuk antrean (QUEUED)`,
        duration: 3000,
      });
    }

    setUploadingAll(false);
  };

  /* ========================= HANDLER DUPLIKAT ========================= */

  const handleDuplicateKeep = () => {
    const fileItem = files.find((f) => f.id === duplicateModal.fileId);
    if (!fileItem) return;

    setDuplicateModal({ open: false, fileId: null, fileName: null });

    // Simulasi lanjutan unggah setelah pilihan "Tetap Unggah"
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileItem!.id ? { ...f, status: "uploading", progress: 0 } : f
      )
    );

    setTimeout(async () => {
      for (let p = 5; p <= 100; p += 5) {
        await new Promise((r) => setTimeout(r, 60));
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileItem!.id ? { ...f, progress: p } : f
          )
        );
      }
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileItem!.id ? { ...f, status: "success", progress: 100 } : f
        )
      );
      showToast({
        type: "success",
        title: "Berhasil diunggah",
        message: `${fileItem!.file.name} berhasil diunggah meskipun duplikat`,
        duration: 3000,
      });
    }, 500);
  };

  const handleDuplicateCancel = () => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === duplicateModal.fileId ? { ...f, status: "error" } : f
      )
    );
    setDuplicateModal({ open: false, fileId: null, fileName: null });
    showToast({
      type: "info",
      title: "Dibatalkan",
      message: "File duplikat tidak diunggah",
      duration: 2500,
    });
  };

  /* ========================= DOWNLOAD TEMPLATE ========================= */

  const handleDownloadTemplate = () => {
    const templateContent = `---
judul: "Rapat Koordinasi Teknis Divisi IT"
tanggal: "2026-11-15"
unit: "Divisi IT Biro Perencanaan"
peserta:
  - Bpk. Andi Saputra
  - Ibu. Siti Rahayu
  - Bpk. Rudi Hartono
---

# Rapat Koordinasi Teknis Divisi IT

## Ringkasan Eksekutif
Rapat koordinasi teknis divisi IT untuk membahas integrasi sistem dan evaluasi kinerja periode November 2026.

## Keputusan Penting
- Disetujui integrasi data e-Monev ke sistem pusat.
- Dialokasikan budget tambahan untuk pemeliharaan server.

## Tindak Lanjut
- Sinkronisasi API (PIC: Bpk. Andi, Tenggat: 15-12-2026)
- Keamanan basis data (PIC: Ibu. Siti, Tenggat: 05-01-2027)
`;

    const blob = new Blob([templateContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "template-notulensi-standar.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast({
      type: "success",
      title: "Template Diunduh",
      message: "Template standar (.md) telah diunduh",
      duration: 3000,
    });
  };

  /* ========================= DERIVED STATE ========================= */

  const statusColor: Record<FileStatus, string> = {
    idle: "text-muted-foreground",
    queued: "text-primary",
    uploading: "text-accent",
    success: "text-emerald-600 dark:text-emerald-400",
    error: "text-red-600 dark:text-red-400",
    duplicate: "text-amber-600 dark:text-amber-400",
  };

  const statusLabel: Record<FileStatus, string> = {
    idle: "Siap",
    queued: "Antrean",
    uploading: "Mengunggah",
    success: "Berhasil",
    error: "Gagal",
    duplicate: "Duplikat",
  };

  /* ========================= RENDER ========================= */

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      {/* ================= HEADER HALAMAN ================= */}
      <header className="no-print sticky top-0 z-40 h-[72px] bg-surface border-b border-border px-4 md:px-6 flex items-center justify-between transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            aria-label="Kembali ke Beranda"
            className="p-2 rounded-lg bg-card border border-border text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[19px] font-bold tracking-tight text-foreground">
              Upload Dokumen Notulensi
            </h1>
            <p className="text-[12px] text-muted-foreground">
              Unggah file notulensi berekstensi .md untuk diproses sistem
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Placeholder untuk konsistensi dengan halaman lain */}
          <div className="hidden md:block" />
        </div>
      </header>

      {/* ================= KONTEN UTAMA ================= */}
      <main className="flex-1 px-4 sm:px-6 md:px-8 py-8 max-w-[1200px] mx-auto w-full">
        <div className="space-y-8">

          {/* ================= ZONE DRAG & DROP ================= */}
          <section
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-2xl border-2 border-dashed transition-all duration-200 p-8 sm:p-12 text-center ${
              dragOver
                ? "bg-accent/50 border-primary/50"
                : "bg-card border-border hover:border-primary/30"
            }`}
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  dragOver
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <Upload className="w-8 h-8" />
              </div>

              <div className="flex flex-col items-center gap-2">
                <h2 className="text-lg font-bold text-foreground">
                  Seret & Lepas File .md di Sini
                </h2>
                <p className="text-sm text-muted-foreground">
                  atau klik area ini untuk memilih file secara manual
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".md, text/markdown, text/plain"
                onChange={handleFileSelect}
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Pilih File
              </button>

              <p className="text-xs text-muted-foreground">
                Maksimal {MAX_FILES} file • Maksimal {MAX_SIZE_MB} MB per file • Hanya .md
              </p>
            </div>
          </section>

          {/* ================= TOMBOL UNDUH TEMPLATE ================= */}
          <section className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                Lampiran A PRD — Template Standar
              </span>
            </div>
            <button
              onClick={handleDownloadTemplate}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-sm font-medium text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Template Standar (.md)</span>
            </button>
          </section>

          {/* ================= ANTRIAN FILE ================= */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">
                Antrean Unggah ({files.length}/{MAX_FILES})
              </h3>
              {files.length > 0 && (
                <button
                  onClick={clearAllFiles}
                  className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Kosongkan Semua
                </button>
              )}
            </div>

            {files.length === 0 ? (
              <EmptyState
                title="Belum ada file dalam antrean"
                description="Seret file .md ke area di atas atau pilih file secara manual untuk memulai unggah."
                icon={<FileText className="w-8 h-8 text-muted-foreground" />}
              />
            ) : (
              <div className="space-y-3">
                {files.map((fileItem) => (
                  <div
                    key={fileItem.id}
                    className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-colors duration-200"
                  >
                    {/* Ikon & Status */}
                    <div className="flex-shrink-0 mt-1">
                      {fileItem.status === "uploading" ? (
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                      ) : fileItem.status === "success" ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : fileItem.status === "error" || fileItem.status === "duplicate" ? (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      ) : (
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Nama & Ukuran */}
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground truncate max-w-[200px]">
                          {fileItem.file.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatFileSize(fileItem.file.size)}
                        </span>
                      </div>

                      {/* Frontmatter Metadata */}
                      {fileItem.frontmatter && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          {fileItem.frontmatter.judul && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-medium border border-primary/20">
                              <Hash className="w-3 h-3" />
                              {fileItem.frontmatter.judul}
                            </span>
                          )}
                          {fileItem.frontmatter.tanggal && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent text-accent-foreground text-[10px] font-medium border border-accent/30">
                              <Calendar className="w-3 h-3" />
                              {fileItem.frontmatter.tanggal}
                            </span>
                          )}
                          {fileItem.frontmatter.unit && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-[10px] font-medium border border-secondary/30">
                              <Building2 className="w-3 h-3" />
                              {fileItem.frontmatter.unit}
                            </span>
                          )}
                          {fileItem.frontmatter.peserta && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-medium border border-muted/30">
                              <UserIcon className="w-3 h-3" />
                              {fileItem.frontmatter.peserta.split(",").length} peserta
                            </span>
                          )}
                        </div>
                      )}

                      {/* Input Tanggal jika belum ada */}
                      {!fileItem.frontmatter?.tanggal && fileItem.status !== "success" && fileItem.status !== "error" && (
                        <div className="mb-2">
                          <label className="flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 uppercase tracking-tighter">
                            <Clock className="w-3 h-3" />
                            Tanggal wajib diisi
                          </label>
                          <input
                            type="date"
                            value={fileItem.selectedDate}
                            onChange={(e) => handleDateChange(fileItem.id, e.target.value)}
                            required
                            className="mt-1 w-full px-3 py-2 rounded-lg border border-border text-sm text-foreground bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-accent transition-colors duration-200"
                          />
                        </div>
                      )}

                      {/* Pesan Error */}
                      {fileItem.errors.length > 0 && (
                        <div className="flex gap-1 mb-2">
                          {fileItem.errors.map((err, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[10px] font-medium border border-red-100 dark:border-red-800/30"
                            >
                              <AlertCircle className="w-3 h-3" />
                              {err}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusColor[fileItem.status]}`}
                      >
                        {statusLabel[fileItem.status]}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {(fileItem.status === "uploading" ||
                      fileItem.status === "success") && (
                      <div className="w-48 flex-shrink-0 mt-1">
                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full ${
                              fileItem.status === "success"
                                ? "bg-emerald-500"
                                : "bg-primary"
                            } transition-all duration-300`}
                            style={{ width: `${fileItem.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1 text-right">
                          {fileItem.progress}%
                        </p>
                      </div>
                    )}

                    {/* Aksi */}
                    <div className="flex-shrink-0">
                      {fileItem.status === "idle" && (
                        <button
                          onClick={() => removeFile(fileItem.id)}
                          className="p-2 rounded-lg text-muted-foreground hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                          title="Hapus file"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      {fileItem.status === "error" && (
                        <button
                          onClick={() => removeFile(fileItem.id)}
                          className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                          title="Hapus file gagal"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ================= TOMBOL AKSI UTAMA ================= */}
            {files.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">
                    Siap diunggah:{" "}
                    <span className="font-semibold text-foreground">
                      {files.filter((f) => f.status === "idle" && f.dateFilled).length}
                    </span>
                  </span>
                  <span className="text-muted-foreground">
                    Error:{" "}
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {files.filter((f) => f.status === "error").length}
                    </span>
                  </span>
                </div>

                <button
                  onClick={handleUploadAll}
                  disabled={!canUpload || uploadingAll}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 ${
                    !canUpload || uploadingAll
                      ? "bg-muted text-muted-foreground cursor-not-allowed"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg"
                  }`}
                >
                  {uploadingAll ? (
                    <Loader2 className="w-4 h-4 text-primary-foreground animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  <span>Unggah Semua File</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* ================= MODAL DUPLIKAT ================= */}
      <DuplicateWarningModal
        open={duplicateModal.open}
        fileName={duplicateModal.fileName}
        onKeep={handleDuplicateKeep}
        onCancel={handleDuplicateCancel}
        isLoading={uploadingAll}
      />
    </div>
  );
}
