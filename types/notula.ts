/**
 * Tipe data utama untuk NotulaAI sesuai PRD v1.0 Bagian §10 dan §13.
 * Digunakan di seluruh komponen frontend untuk memastikan konsistensi
 * tipe data antara halaman upload, detail dokumen, dan preview laporan periodik.
 */

/* ========================= UNION TYPES ========================= */

export type Role = "ADMIN" | "NOTULIS" | "PIMPINAN";

export type DocumentStatus = "QUEUED" | "PARSING" | "ANALYZING" | "COMPLETED" | "FAILED";

export type PeriodType = "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";

export type ReportStatus = "DRAFT" | "FINAL";

export type ActionStatus = "OPEN" | "IN_PROGRESS" | "DONE" | "CANCELLED";

export type Severity = "LOW" | "MEDIUM" | "HIGH";

/* ========================= INTERFACES ========================= */

/** Frontmatter YAML yang diekstrak dari file .md */
export interface Frontmatter {
  judul?: string;
  tanggal?: string;
  unit?: string;
  pemimpin_rapat?: string;
  notulis?: string;
  lokasi?: string;
  peserta?: string[];
}

/** Item daftar dokumen (untuk halaman upload/daftar dokumen) */
export interface DocumentItem {
  id: string;
  judul: string;
  tanggal: string;
  unit: string;
  pemimpin_rapat?: string;
  notulis?: string;
  lokasi?: string;
  peserta?: string[];
  content: string;
  frontmatter: Frontmatter;
  file_size?: number;
  uploaded_at: string;
  status: DocumentStatus;
  sha256?: string;
}

/** Hasil analisis ML dari dokumen */
export interface DocumentAnalysis {
  id: string;
  document_id: string;
  status: DocumentStatus;
  error_message?: string;
  ringkasan_singkat?: string;
  topik_utama?: string[];
  keputusan_rapat?: Decision[];
  action_items?: ActionItem[];
  isu_risiko?: Issue[];
  rekomendasi?: Recommendation[];
  processed_at?: string;
  created_at: string;
  updated_at: string;
}

/** Keputusan rapat dengan rujukan baris sumber dan skor kepercayaan */
export interface Decision {
  id: string;
  text: string;
  source_ref?: string;
  confidence?: number; // 0.0 - 1.0
  needs_review?: boolean; // true jika confidence < 0.6
}

/** Action item / tindak lanjut */
export interface ActionItem {
  id: string;
  tugas: string;
  pic: string;
  tenggat: string;
  status: ActionStatus;
}

/** Isu dan risiko */
export interface Issue {
  id: string;
  isu: string;
  severity: Severity;
  kategori?: string;
  berulang?: boolean;
  penjelasan?: string;
}

/** Rekomendasi strategis */
export interface Recommendation {
  id: string;
  judul: string;
  prioritas: Severity;
  rationale: string;
  skor_kepercayaan: string; // persentase, contoh: "92%"
}

/** Laporan periodik lengkap */
export interface PeriodicReport {
  id: string;
  judul: string;
  subjudul: string;
  unit: string;
  tanggal: string;
  period_type: PeriodType;
  status: ReportStatus;
  kpi: {
    total_rapat: number;
    total_keputusan: number;
    selesai_persen: number;
    terlambat: number;
  };
  ringkasan: string;
  extra_text?: string;
  topik: Array<{ topik: string; frekuensi: number; warna: string }>;
  keputusan: Decision[];
  tindak_lanjut: ActionItem[];
  isu: Issue[];
  tren: Array<{
    label: string;
    nilai: string;
    perubahan: string;
    arah: "up" | "down";
    warna: string;
  }>;
  rekomendasi: Recommendation[];
  rencana: Array<{
    tugas: string;
    target: string;
    pic: string;
  }>;
  lampiran: Array<{
    file: string;
    ukuran: string;
    tanggal: string;
  }>;
  created_at: string;
  updated_at: string;
}

/** Template respons API (untuk antarmuka dengan backend) */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** Filter daftar dokumen */
export interface DocumentFilter {
  search?: string;
  status?: DocumentStatus;
  unit?: string;
  period_type?: PeriodType;
  page?: number;
  limit?: number;
}

/** Label bahasa Indonesia untuk status dokumen */
export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  QUEUED: "Antrean",
  PARSING: "Mem-paring",
  ANALYZING: "Menganalisis",
  COMPLETED: "Selesai",
  FAILED: "Gagal",
};
