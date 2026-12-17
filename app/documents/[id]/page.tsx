"use client";

import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FileText,
  Clock,
  Users,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Save,
  RefreshCw,
  Tag,
  Target,
  ShieldAlert,
  X,
  Plus,
  Building2 as Building2Icon,
} from "lucide-react";
import { useToast } from "@/app/components/Toast";
import { useAuth } from "@/app/components/AuthProvider";
import { useRouter } from "next/navigation";

/* ========================= TIPE ========================= */

type ProcessStatus = "QUEUED" | "PARSING" | "ANALYZING" | "COMPLETED" | "FAILED";

type ActionItemStatus = "OPEN" | "IN_PROGRESS" | "DONE" | "CANCELLED";

type SeverityLevel = "LOW" | "MEDIUM" | "HIGH";

interface Frontmatter {
  judul?: string;
  tanggal?: string;
  unit?: string;
  pemimpin_rapat?: string;
  notulis?: string;
  lokasi?: string;
  peserta?: string[];
}

interface DocumentSource {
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
}

interface AnalysisItem {
  id: string;
  text: string;
  source_ref?: string;
  confidence?: number;
  needs_review?: boolean;
}

interface ActionItem {
  id: string;
  tugas: string;
  pic: string;
  tenggat: string;
  status: ActionItemStatus;
}

interface IssueRisk {
  id: string;
  isu: string;
  severity: SeverityLevel;
}

interface DocumentAnalysis {
  id: string;
  document_id: string;
  status: ProcessStatus;
  error_message?: string;
  ringkasan_singkat?: string;
  topik_utama?: string[];
  keputusan_rapat?: AnalysisItem[];
  action_items?: ActionItem[];
  isu_risiko?: IssueRisk[];
  processed_at?: string;
  created_at: string;
  updated_at: string;
}

/* ========================= STEPPER STATUS ========================= */

const PROCESS_STEPS: ProcessStatus[] = [
  "QUEUED",
  "PARSING",
  "ANALYZING",
  "COMPLETED",
];

const STEP_LABELS: Record<ProcessStatus, string> = {
  QUEUED: "Antrean",
  PARSING: "Mem-paring",
  ANALYZING: "Menganalisis",
  COMPLETED: "Selesai",
  FAILED: "Gagal",
};

/* ========================= DATA MOCK ========================= */

const MOCK_DOCUMENT: DocumentSource = {
  id: "doc-001",
  judul: "Rapat Koordinasi Teknis Divisi IT",
  tanggal: "2026-11-15",
  unit: "Divisi IT Biro Perencanaan",
  pemimpin_rapat: "Bpk. Andi Saputra",
  notulis: "Ibu. Siti Rahayu",
  lokasi: "Ruang Rapat Gedung Utama Lantai 3",
  peserta: ["Bpk. Andi Saputra", "Ibu. Siti Rahayu", "Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
  content: `# Rapat Koordinasi Teknis Divisi IT

## Ringkasan Eksekutif
Rapat koordinasi teknis divisi IT untuk membahas integrasi sistem dan evaluasi kinerja periode November 2026.

## Keputusan Penting
- Disetujui integrasi data e-Monev ke sistem pusat.
- Dialokasikan budget tambahan untuk pemeliharaan server.

## Tindak Lanjut
- [ ] Sinkronisasi API e-Monev (PIC: Bpk. Andi, Tenggat: 15-12-2026)
- [x] Keamanan basis data (PIC: Ibu. Siti, Tenggat: 05-01-2027)
- [ ] Upgrade jaringan cabang (PIC: Divisi Infrastruktur, Tenggat: 20-01-2027)

## Isu dan Risiko
- Keterlambatan sinkronisasi API terjadi 3 kali dalam sebulan terakhir.
- Ketersediaan staf pemeliharaan terbatas pada akhir pekan.

## Rekomendasi
Tingkatkan keamanan sinkronisasi API dan rekrut staf teknis tambahan.
`,
  frontmatter: {
    judul: "Rapat Koordinasi Teknis Divisi IT",
    tanggal: "2026-11-15",
    unit: "Divisi IT Biro Perencanaan",
    pemimpin_rapat: "Bpk. Andi Saputra",
    notulis: "Ibu. Siti Rahayu",
    lokasi: "Ruang Rapat Gedung Utama Lantai 3",
    peserta: ["Bpk. Andi Saputra", "Ibu. Siti Rahayu", "Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
  },
  file_size: 12400,
  uploaded_at: "2026-11-15T09:00:00Z",
};

const MOCK_ANALYSIS: DocumentAnalysis = {
  id: "analysis-001",
  document_id: "doc-001",
  status: "COMPLETED",
  ringkasan_singkat:
    "Rapat koordinasi teknis Divisi IT November 2026 telah menyetujui integrasi data e-Monev dan alokasi budget pemeliharaan server.",
  topik_utama: ["Integrasi Data e-Monev", "Pemeliharaan Server", "Keamanan Basis Data"],
  keputusan_rapat: [
    {
      id: "k1",
      text: "Disetujui integrasi data e-Monev ke sistem pusat.",
      source_ref: "Baris 12-15",
      confidence: 0.95,
    },
    {
      id: "k2",
      text: "Dialokasikan budget tambahan untuk pemeliharaan server.",
      source_ref: "Baris 16-18",
      confidence: 0.88,
    },
  ],
  action_items: [
    {
      id: "a1",
      tugas: "Sinkronisasi API e-Monev",
      pic: "Bpk. Andi Saputra",
      tenggat: "15-12-2026",
      status: "OPEN",
    },
    {
      id: "a2",
      tugas: "Keamanan basis data",
      pic: "Ibu. Siti Rahayu",
      tenggat: "05-01-2027",
      status: "IN_PROGRESS",
    },
    {
      id: "a3",
      tugas: "Upgrade jaringan cabang",
      pic: "Divisi Infrastruktur",
      tenggat: "20-01-2027",
      status: "OPEN",
    },
  ],
  isu_risiko: [
    { id: "i1", isu: "Keterlambatan sinkronisasi API berulang", severity: "HIGH" },
    { id: "i2", isu: "Ketersediaan staf pemeliharaan terbatas akhir pekan", severity: "MEDIUM" },
  ],
  processed_at: "2026-11-15T09:30:00Z",
  created_at: "2026-11-15T09:00:00Z",
  updated_at: "2026-11-15T09:30:00Z",
};

/* ========================= KOMPONEN PENUNJANG ========================= */

function StepIndicator({
  step,
  isActive,
  isCompleted,
}: {
  step: ProcessStatus;
  isActive: boolean;
  isCompleted: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2 relative z-10">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
          isCompleted
            ? "bg-emerald-500 text-emerald-foreground shadow-sm"
            : isActive
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-surface text-muted-foreground border border-border"
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 className="w-5 h-5" />
        ) : isActive ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            {step === "QUEUED" && <Clock className="w-4 h-4" />}
            {step === "PARSING" && <FileText className="w-4 h-4" />}
            {step === "ANALYZING" && <Target className="w-4 h-4" />}
            {step === "FAILED" && <AlertCircle className="w-4 h-4" />}
          </>
        )}
      </div>
      <span className={`text-[11px] font-medium uppercase tracking-tighter ${
        isCompleted
          ? "text-emerald-600 dark:text-emerald-400"
          : isActive
            ? "text-primary"
            : "text-muted-foreground"
      }`}>
        {STEP_LABELS[step]}
      </span>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: ProcessStatus;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-bold text-xs uppercase shadow-sm ${
        status === "COMPLETED"
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
          : status === "FAILED"
            ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
            : "bg-primary/10 text-primary border border-primary/20"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          status === "COMPLETED"
            ? "bg-emerald-500"
            : status === "FAILED"
              ? "bg-red-500"
              : "bg-primary"
        }`}
      />
      {STEP_LABELS[status]}
    </span>
  );
}

/* ========================= HALAMAN UTAMA ========================= */

export default function DocumentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  // ================= SEMUA HOOK DI AWAL =================
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [documentData, setDocumentData] = useState<DocumentSource | null>(null);
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isReprocessing, setIsReprocessing] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState<"like" | "dislike" | null>(null);
  const [feedbackComment, setFeedbackComment] = useState("");

  // Form state (editable)
  const [formRingkasan, setFormRingkasan] = useState("");
  const [formTopik, setFormTopik] = useState<string[]>([]);
  const [formKeputusan, setFormKeputusan] = useState<AnalysisItem[]>([]);
  const [formActionItems, setFormActionItems] = useState<ActionItem[]>([]);
  const [formIsuRisiko, setFormIsuRisiko] = useState<IssueRisk[]>([]);

  // Ambil parameter ID dari URL (next.js static param)
  const documentId = params.id;

  // Inisialisasi data (simulasi fetch API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(true);
      setDocumentData(MOCK_DOCUMENT);
      setAnalysis(MOCK_ANALYSIS);
      setFormRingkasan(MOCK_ANALYSIS.ringkasan_singkat ?? "");
      setFormTopik(MOCK_ANALYSIS.topik_utama ?? []);
      setFormKeputusan(MOCK_ANALYSIS.keputusan_rapat ?? []);
      setFormActionItems(MOCK_ANALYSIS.action_items ?? []);
      setFormIsuRisiko(MOCK_ANALYSIS.isu_risiko ?? []);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [documentId]);

  /* ========================= HANDLER FORM ========================= */

  const addTopik = () => {
    const baru = `Topik Baru ${formTopik.length + 1}`;
    setFormTopik([...formTopik, baru]);
  };

  const removeTopik = (index: number) => {
    setFormTopik(formTopik.filter((_, i) => i !== index));
  };

  const addKeputusan = () => {
    setFormKeputusan([
      ...formKeputusan,
      { id: `k-${Date.now()}`, text: "", source_ref: "", confidence: undefined },
    ]);
  };

  const removeKeputusan = (index: number) => {
    setFormKeputusan(formKeputusan.filter((_, i) => i !== index));
  };

  const addActionItem = () => {
    setFormActionItems([
      ...formActionItems,
      {
        id: `a-${Date.now()}`,
        tugas: "",
        pic: "",
        tenggat: "",
        status: "OPEN",
      },
    ]);
  };

  const removeActionItem = (index: number) => {
    setFormActionItems(formActionItems.filter((_, i) => i !== index));
  };

  const addIsuRisiko = () => {
    setFormIsuRisiko([
      ...formIsuRisiko,
      { id: `i-${Date.now()}`, isu: "", severity: "LOW" },
    ]);
  };

  const removeIsuRisiko = (index: number) => {
    setFormIsuRisiko(formIsuRisiko.filter((_, i) => i !== index));
  };

  /* ========================= HANDLER SIMPAN ========================= */

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Simulasi PATCH /api/v1/documents/:id/analysis
      await new Promise((r) => setTimeout(r, 1000));
      setAnalysis((prev) =>
        prev ? { ...prev, updated_at: new Date().toISOString() } : prev
      );
      showToast({
        type: "success",
        title: "Perubahan Disimpan",
        message: "Analisis dokumen telah diperbarui",
        duration: 3000,
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal Menyimpan",
        message: "Terjadi kesalahan saat menyimpan perubahan",
        duration: 3500,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReprocess = () => {
    setIsReprocessing(true);
    showToast({
      type: "info",
      title: "Memproses Ulang",
      message: "Dokumen sedang diproses ulang oleh sistem",
      duration: 3000,
    });
    setTimeout(() => {
      setIsReprocessing(false);
      setAnalysis((prev) =>
        prev ? { ...prev, status: "QUEUED" as ProcessStatus } : prev
      );
    }, 2000);
  };

  /* ========================= HANDLER FEEDBACK ========================= */

  const handleSubmitFeedback = async () => {
    setIsSaving(true);
    try {
      // Simulasi POST /api/v1/feedbacks
      await new Promise((r) => setTimeout(r, 800));
      setFeedbackRating(null);
      setFeedbackComment("");
      showToast({
        type: "success",
        title: "Feedback Terkirim",
        message: "Terima kasih atas masukan Anda",
        duration: 3000,
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal Mengirim Feedback",
        message: "Terjadi kesalahan saat mengirim feedback",
        duration: 3500,
      });
    } finally {
      setIsSaving(false);
    }
  };

  /* ========================= DERIVED STATE ========================= */

  const currentStepIndex = analysis
    ? PROCESS_STEPS.indexOf(analysis.status)
    : 0;
  const hasLowConfidence = analysis?.keputusan_rapat?.some(
    (item) => item.confidence !== undefined && item.confidence < 0.6
  );
  const lowConfidenceItems = analysis?.keputusan_rapat?.filter(
    (item) => item.confidence !== undefined && item.confidence < 0.6
  ) ?? [];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <Users className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses detail dokumen.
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
            <Users className="w-4 h-4" />
            <span>Masuk ke Sistem</span>
          </button>
        </div>
      </div>
    );
  }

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
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <div>
            <h1 className="text-[19px] font-bold tracking-tight text-foreground">
              Detail Dokumen
            </h1>
            <p className="text-[12px] text-muted-foreground">
              Dokument # {documentId} • {documentData?.judul ?? "-"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:block" />
        </div>
      </header>

      {isLoading ? (
        <main className="flex-1 flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">Memuat dokumen...</p>
          </div>
        </main>
      ) : (
        <main className="flex-1 px-4 sm:px-6 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
          <div className="space-y-6">

            {/* ================= HEADER DOKUMEN & STATUS PIPELINE ================= */}
            <section className="print-page-break">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-xs uppercase ${
                        documentData?.frontmatter?.tanggal
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "bg-muted/50 text-muted-foreground border border-muted/30"
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {documentData?.frontmatter?.tanggal ?? "Tanggal Belum Diisi"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-xs uppercase ${
                        documentData?.unit
                          ? "bg-accent/10 text-accent-foreground border border-accent/30"
                          : "bg-muted/50 text-muted-foreground border border-muted/30"
                      }`}
                    >
                      <Building2Icon />
                      {documentData?.unit ?? "-"}
                    </span>
                  </div>
                  <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-tight text-foreground mb-2">
                    {documentData?.judul ?? "Judul Dokumen"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    File: {documentData?.id}.md • Diunggah:
                    {new Date(documentData?.uploaded_at ?? "").toLocaleDateString(
                      "id-ID"
                    )}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 w-full sm:w-auto">
                  <StatusBadge status={analysis?.status ?? "QUEUED"} />

                  {analysis?.status === "FAILED" && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                        {analysis.error_message ?? "Terjadi kesalahan pemrosesan"}
                      </span>
                      <button
                        onClick={handleReprocess}
                        disabled={isReprocessing}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-500/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isReprocessing ? (
                          <Loader2 className="w-3 h-3 text-red-400 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3 h-3" />
                        )}
                        <span>Proses Ulang</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Stepper Pipeline Pemrosesan (FR-2.2) */}
              <div className="relative flex items-center justify-between py-4">
                <div className="absolute inset-0 flex h-[2px]">
                  {PROCESS_STEPS.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-[2px] flex-1 ${
                        idx < currentStepIndex
                          ? "bg-emerald-500"
                          : idx === currentStepIndex
                            ? "bg-primary"
                            : "bg-border"
                      }`}
                    />
                  ))}
                </div>
                <div className="relative z-10 flex flex-1 justify-between gap-2">
                  {PROCESS_STEPS.map((step, idx) => {
                    const isCompleted = idx < currentStepIndex;
                    const isActive = idx === currentStepIndex;
                    return (
                      <StepIndicator
                        key={step}
                        step={step}
                        isActive={isActive}
                        isCompleted={isCompleted}
                      />
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ================= SPLIT-SCREEN LAYOUT ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* ================= PANEL KIRI: DOKUMEN SUMBER ================= */}
              <div className="lg:col-span-7 space-y-6 print-page-break">
                {/* Metadata Frontmatter */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <h3 className="text-xs font-bold uppercase text-muted-foreground mb-4 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    Metadata Dokumen Sumber
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-muted/50 border border-border">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                        Pemimpin Rapat
                      </span>
                      <p className="text-sm text-foreground">
                        {documentData?.pemimpin_rapat ?? "-"}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50 border border-border">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                        Notulis
                      </span>
                      <p className="text-sm text-foreground">
                        {documentData?.notulis ?? "-"}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50 border border-border">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                        Lokasi
                      </span>
                      <p className="text-sm text-foreground">
                        {documentData?.lokasi ?? "-"}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50 border border-border">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                        Peserta
                      </span>
                      <p className="text-sm text-foreground">
                        {(documentData?.peserta?.length ?? 0)} orang
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-2">
                      Daftar Peserta
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(documentData?.peserta ?? []).map((p, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded text-[11px] font-medium text-primary bg-primary/10 border border-primary/20"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Render Markdown Asli */}
                <div className="bg-card border border-border rounded-xl p-0 shadow-sm">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/50">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5" />
                      Isi Dokumen Sumber (.md)
                    </h3>
                    <button
                      className="p-1.5 rounded text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      title="Salin isi dokumen"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-5 md:p-7 lg:p-8">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: (props) => (
                          <h2 {...props} className="text-xl font-bold text-foreground mb-4 mt-6 first:mt-0" />
                        ),
                        h2: (props) => (
                          <h3 {...props} className="text-lg font-bold text-foreground mb-3 mt-5" />
                        ),
                        h3: (props) => (
                          <h4 {...props} className="text-base font-semibold text-foreground mb-2 mt-4" />
                        ),
                        p: (props) => (
                          <p {...props} className="text-sm leading-relaxed text-foreground mb-3" />
                        ),
                        ul: (props) => (
                          <ul {...props} className="list-disc list-inside text-sm text-foreground mb-3" />
                        ),
                        ol: (props) => (
                          <ol {...props} className="list-decimal list-inside text-sm text-foreground mb-3" />
                        ),
                        li: (props) => (
                          <li {...props} className="text-sm leading-relaxed text-foreground mb-1" />
                        ),
                        blockquote: (props) => (
                          <blockquote
                            {...props}
                            className="border-l-4 border-primary pl-4 italic text-sm text-muted-foreground my-3"
                          />
                        ),
                        table: (props) => (
                          <div className="overflow-x-auto my-3">
                            <table {...props} className="w-full text-sm text-left border-collapse">
                              <caption className="sr-only" />
                            </table>
                          </div>
                        ),
                        thead: (props) => (
                          <thead {...props} className="border-b border-border" />
                        ),
                        tr: (props) => (
                          <tr {...props} className="border-b border-border hover:bg-accent/50 transition-colors" />
                        ),
                        th: (props) => (
                          <th
                            {...props}
                            className="text-xs font-bold text-muted-foreground p-3 align-top"
                          />
                        ),
                        td: (props) => (
                          <td {...props} className="text-sm p-3 align-top" />
                        ),
                      }}
                    >
                      {documentData?.content ?? ""}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>

              {/* ================= PANEL KANAN: HASIL ANALISIS ML ================= */}
              <div className="lg:col-span-5 space-y-6">
                {/* Ringkasan Singkat (Editable) */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5" />
                      Ringkasan Singkat
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Dapat Diedit
                    </span>
                  </div>
                  <textarea
                    value={formRingkasan}
                    onChange={(e) => setFormRingkasan(e.target.value)}
                    rows={4}
                    className="w-full rounded-lg border border-input p-3 text-sm leading-relaxed text-foreground bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200 resize-none"
                    placeholder="Masukkan ringkasan singkat..."
                  />
                </div>

                {/* Topik Utama (Tag Input) */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5" />
                      Topik Utama
                    </h3>
                    <button
                      onClick={addTopik}
                      className="flex items-center gap-1 px-2 py-1.5 rounded text-[10px] font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Tambah
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formTopik.map((topik, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-accent text-accent-foreground border border-accent/30"
                      >
                        <span className="text-xs font-medium">{topik}</span>
                        <button
                          onClick={() => removeTopik(idx)}
                          className="p-1 rounded text-accent-foreground/70 hover:text-accent-foreground transition-colors cursor-pointer"
                          aria-label="Hapus topik"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {formTopik.length === 0 && (
                      <span className="text-xs text-muted-foreground italic">
                        Belum ada topik
                      </span>
                    )}
                  </div>
                </div>

                {/* Keputusan Rapat */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Keputusan Rapat
                    </h3>
                    <button
                      onClick={addKeputusan}
                      className="flex items-center gap-1 px-2 py-1.5 rounded text-[10px] font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Tambah
                    </button>
                  </div>
                  <div className="space-y-3">
                    {formKeputusan.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border ${
                          (item.confidence !== undefined && item.confidence < 0.6)
                            ? "border-amber-200 bg-amber-50 dark:bg-amber-900/20"
                            : "border-border bg-card"
                        }`}
                      >
                        <div className="flex-1">
                          <textarea
                            value={item.text}
                            onChange={(e) => {
                              const next = [...formKeputusan];
                              next[idx].text = e.target.value;
                              setFormKeputusan(next);
                            }}
                            rows={1}
                            className="w-full text-sm text-foreground bg-transparent border-none focus:ring-0 resize-none"
                            placeholder="Masukkan keputusan..."
                          />
                          <div className="flex items-center gap-3 mt-2">
                            <input
                              value={item.source_ref ?? ""}
                              onChange={(e) => {
                                const next = [...formKeputusan];
                                next[idx].source_ref = e.target.value;
                                setFormKeputusan(next);
                              }}
                              className="w-1/3 text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                              placeholder="Rujukan baris (contoh: Baris 12)"
                            />
                            <span className="w-1/3 text-xs text-muted-foreground">
                              {item.confidence !== undefined
                                ? `Kepercayaan: ${(item.confidence * 100).toFixed(0)}%`
                                : "Kepercayaan: -"}
                            </span>
                            {(item.confidence !== undefined &&
                              item.confidence < 0.6) && (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-[10px] font-bold border border-amber-200">
                                Perlu ditinjau
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => removeKeputusan(idx)}
                          className="p-1.5 rounded text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  {formKeputusan.length === 0 && (
                    <p className="text-xs text-muted-foreground italic text-center py-4">
                      Belum ada keputusan
                    </p>
                  )}
                </div>

                {/* Action Items / Tindak Lanjut */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <Target className="w-3.5 h-3.5" />
                      Action Items / Tindak Lanjut
                    </h3>
                    <button
                      onClick={addActionItem}
                      className="flex items-center gap-1 px-2 py-1.5 rounded text-[10px] font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Tambah
                    </button>
                  </div>
                  <div className="space-y-3">
                    {formActionItems.map((item, idx) => (
                      <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border border-border bg-card">
                        <div className="flex-1 min-w-0">
                          <input
                            value={item.tugas}
                            onChange={(e) => {
                              const next = [...formActionItems];
                              next[idx].tugas = e.target.value;
                              setFormActionItems(next);
                            }}
                            className="w-full text-sm text-foreground border-b border-input focus:outline-none focus-visible:border-accent bg-transparent"
                            placeholder="Tugas..."
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mt-2">
                            <input
                              value={item.pic}
                              onChange={(e) => {
                                const next = [...formActionItems];
                                next[idx].pic = e.target.value;
                                setFormActionItems(next);
                              }}
                              className="text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                              placeholder="PIC"
                            />
                            <input
                              type="date"
                              value={item.tenggat}
                              onChange={(e) => {
                                const next = [...formActionItems];
                                next[idx].tenggat = e.target.value;
                                setFormActionItems(next);
                              }}
                              className="text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                            />
                            <select
                              value={item.status}
                              onChange={(e) => {
                                const next = [...formActionItems];
                                next[idx].status = e.target.value as ActionItemStatus;
                                setFormActionItems(next);
                              }}
                              className="text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                            >
                              {["OPEN", "IN_PROGRESS", "DONE", "CANCELLED"].map(
                                (s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                )
                              )}
                            </select>
                            <button
                              onClick={() => removeActionItem(idx)}
                              className="p-1.5 rounded text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {formActionItems.length === 0 && (
                    <p className="text-xs text-muted-foreground italic text-center py-4">
                      Belum ada action item
                    </p>
                  )}
                </div>

                {/* Isu & Risiko */}
                <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Isu & Risiko
                    </h3>
                    <button
                      onClick={addIsuRisiko}
                      className="flex items-center gap-1 px-2 py-1.5 rounded text-[10px] font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Tambah
                    </button>
                  </div>
                  <div className="space-y-3">
                    {formIsuRisiko.map((item, idx) => (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border border-border bg-card"
                      >
                        <div className="flex-1 min-w-0">
                          <input
                            value={item.isu}
                            onChange={(e) => {
                              const next = [...formIsuRisiko];
                              next[idx].isu = e.target.value;
                              setFormIsuRisiko(next);
                            }}
                            className="w-full text-sm text-foreground border-b border-input focus:outline-none focus-visible:border-accent bg-transparent"
                            placeholder="Isu atau risiko..."
                          />
                          <div className="mt-2 flex items-center gap-2">
                            <select
                              value={item.severity}
                              onChange={(e) => {
                                const next = [...formIsuRisiko];
                                next[idx].severity = e.target.value as SeverityLevel;
                                setFormIsuRisiko(next);
                              }}
                              className={`text-xs border border-input rounded px-2 py-1 bg-input focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                                item.severity === "HIGH"
                                  ? "text-red-600 dark:text-red-400 border-red-500/30"
                                  : item.severity === "MEDIUM"
                                    ? "text-amber-600 dark:text-amber-400 border-amber-500/30"
                                    : "text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                              }`}
                            >
                              {["LOW", "MEDIUM", "HIGH"].map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                            <button
                              onClick={() => removeIsuRisiko(idx)}
                              className="p-1.5 rounded text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {formIsuRisiko.length === 0 && (
                    <p className="text-xs text-muted-foreground italic text-center py-4">
                      Belum ada isu atau risiko
                    </p>
                  )}
                </div>

                {/* Indikator Confidence Score (FR-2.6 & FR-2.7) */}
                {hasLowConfidence && (
                  <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                          Perlu Ditinjau
                        </p>
                        <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
                          Beberapa item ekstraksi memiliki confidence score di
                          bawah 0,6. Harap verifikasi kembali sebelum disimpan.
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {lowConfidenceItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-2 p-2 rounded bg-white/50 dark:bg-white/10 text-xs"
                        >
                          <span className="w-1 h-1 rounded-full bg-amber-500" />
                          <span className="text-amber-700 dark:text-amber-300">
                            {item.text}
                          </span>
                          <span className="ml-auto text-[10px] font-bold text-amber-600 dark:text-amber-400">
                            {(item.confidence ?? 0) * 100}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tombol Simpan Perubahan */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 text-primary-foreground animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Simpan Perubahan</span>
                  </button>
                  <button
                    onClick={() => {}}
                    className="flex items-center gap-1 px-3 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="hidden sm:inline">Berikan Feedback</span>
                  </button>
                </div>

                {/* Widget Evaluasi Kualitas ML (US-12) */}
                <div className="bg-muted/50 border border-border rounded-xl p-4">
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-3">
                    Evaluasi Kualitas Ringkasan ML
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Apakah ringkasan yang dihasilkan ML akurat dan membantu?
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setFeedbackRating("like")}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                        feedbackRating === "like"
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-card text-muted-foreground hover:bg-accent border border-border"
                      }`}
                    >
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setFeedbackRating("dislike")}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                        feedbackRating === "dislike"
                          ? "bg-red-500 text-red-foreground shadow-md"
                          : "bg-card text-muted-foreground hover:bg-accent border border-border"
                      }`}
                    >
                      <ThumbsDown className="w-5 h-5" />
                    </button>
                  </div>
                  {feedbackRating && (
                    <div className="mt-3">
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Komentar singkat (opsional)
                      </label>
                      <textarea
                        value={feedbackComment}
                        onChange={(e) => setFeedbackComment(e.target.value)}
                        rows={2}
                        className="w-full rounded-lg border border-input p-2 text-sm text-foreground bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                        placeholder="Tulis komentar Anda..."
                      />
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-end">
                    <button
                      onClick={handleSubmitFeedback}
                      disabled={!feedbackRating || isSaving}
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {isSaving ? (
                        <Loader2 className="w-3 h-3 text-primary-foreground animate-spin" />
                      ) : (
                        "Kirim Feedback"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
