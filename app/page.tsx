"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Award,
  Upload,
  List,
  Users,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Mail,
  ShieldAlert,
} from "lucide-react";
import { EmptyState } from "@/app/components/EmptyState";
import { useAuth } from "@/app/components/AuthProvider";
import { useToast } from "@/app/components/Toast";
import { ALL_ACTION_ITEMS, MOCK_DOCUMENTS } from "@/lib/mock-data";
import type { Severity } from "@/types/notula";

/* ========================= TIPE ========================= */

interface IssueView {
  id: string;
  isu: string;
  severity: Severity;
  kategori: string;
  dokumen: string;
}

const ALL_ISSUES: IssueView[] = [
  {
    id: "i-001",
    isu: "Keterlambatan Sinkronisasi API Berulang",
    severity: "HIGH",
    kategori: "Teknis",
    dokumen: "Rapat Koordinasi Teknis Divisi IT",
  },
  {
    id: "i-002",
    isu: "Ketersedian Staf Pemeliharaan Akhir Tahun",
    severity: "MEDIUM",
    kategori: "Sumber Daya Manusia",
    dokumen: "Rapat Koordinasi Triwulan Q4 2026",
  },
  {
    id: "i-003",
    isu: "Koneksi Jaringan Cabang",
    severity: "LOW",
    kategori: "Infrastruktur",
    dokumen: "Rapat Koordinasi Triwulan Q4 2026",
  },
];

const SEVERITY_COLORS: Record<Severity, string> = {
  HIGH: "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20",
  MEDIUM: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
  LOW: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
};

/* ========================= KOMPONEN UTAMA ========================= */

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  const totalDokumen = MOCK_DOCUMENTS.length;
  const totalActionItems = ALL_ACTION_ITEMS.length;
  const openActionItems = ALL_ACTION_ITEMS.filter((a) => a.status === "OPEN")
    .length;
  const overdueActionItems = ALL_ACTION_ITEMS.filter((a) => a.isOverdue)
    .length;
  const completedActionItems = ALL_ACTION_ITEMS.filter(
    (a) => a.status === "DONE"
  ).length;
  const completionRate =
    totalActionItems > 0
      ? Math.round((completedActionItems / totalActionItems) * 100)
      : 0;

  const highIssues = ALL_ISSUES.filter((i) => i.severity === "HIGH").length;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses dashboard.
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
            <BarChart3 className="w-4 h-4" />
            <span>Masuk ke Sistem</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      {/* ================= KONTEN UTAMA ================= */}
      <main className="flex-1 px-4 sm:px-6 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
        <div className="space-y-8">

          {/* ================= 4 KARTU KPI ================= */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* KPI 1: Total Dokumen */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
              </div>
              <h3 className="text-[30px] font-extrabold text-foreground mt-4 leading-none">
                {totalDokumen}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Dokumen .md terunggah
              </p>
            </div>

            {/* KPI 2: Action Item Terbuka */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </div>
              <h3 className="text-[30px] font-extrabold text-foreground mt-4 leading-none">
                {openActionItems}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Action Item terbuka
              </p>
            </div>

            {/* KPI 3: Action Item Terlambat */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <TrendingDown className="w-4 h-4 text-muted-foreground" />
              </div>
              <h3 className="text-[30px] font-extrabold text-foreground mt-4 leading-none">
                {overdueActionItems}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Action Item terlambat
              </p>
            </div>

            {/* KPI 4: Tingkat Penyelesaian */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
              </div>
              <h3 className="text-[30px] font-extrabold text-foreground mt-4 leading-none">
                {completionRate}%
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Tingkat penyelesaian
              </p>
            </div>
          </section>

          {/* ================= ACTION ITEM TERLAMBAT & ISU TERATAS ================= */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Action Item Terlambat */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                  <h3 className="text-base font-bold text-foreground">
                    Action Item Terlambat
                  </h3>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${overdueActionItems > 0 ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"}`}>
                  {overdueActionItems} item
                </span>
              </div>

              {overdueActionItems > 0 ? (
                <div className="space-y-3">
                  {ALL_ACTION_ITEMS.filter((a) => a.isOverdue).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3 rounded-lg border border-accent/50 bg-accent/5"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <Clock className="w-4 h-4 text-red-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-foreground">
                          {item.tugas}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span>
                            <Users className="w-3 h-3 mr-1" />
                            {item.pic}
                          </span>
                          <span>
                            <Clock className="w-3 h-3 mr-1" />
                            {item.tenggat}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Tidak ada action item terlambat"
                  description="Semua action item telah diselesaikan atau masih dalam tenggat waktu."
                  icon={<CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />}
                  className="pt-4"
                />
              )}
            </div>

            {/* Isu Teratas */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400" />
                  <h3 className="text-base font-bold text-foreground">
                    Isu Teratas
                  </h3>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${highIssues > 0 ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"}`}>
                  {highIssues} HIGH
                </span>
              </div>

              {ALL_ISSUES.length > 0 ? (
                <div className="space-y-3">
                  {ALL_ISSUES.map((item) => {
                    const severityColor = SEVERITY_COLORS[item.severity];
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 p-3 rounded-lg border border-border bg-card"
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          <span
                            className={`w-2 h-2 rounded-full ${item.severity === "HIGH" ? "bg-red-500" : item.severity === "MEDIUM" ? "bg-amber-500" : "bg-emerald-500"}`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-foreground">
                            {item.isu}
                          </span>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <span>
                              <Users className="w-3 h-3 mr-1" />
                              {item.kategori}
                            </span>
                            <span className={`inline-flex items-center gap-1 px-1.5 py-0 rounded text-[10px] font-bold border ${severityColor}`}>
                              {item.severity}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  title="Tidak ada isu tercatat"
                  description="Semua isu dan risiko telah teratasi."
                  icon={<ShieldAlert className="w-8 h-8 text-muted-foreground" />}
                  className="pt-4"
                />
              )}
            </div>
          </section>

          {/* ================= SHORTCUT TOMBOL CEPAT ================= */}
          <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xs font-bold uppercase text-muted-foreground mb-6">
              Akses Cepat
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => router.push("/upload")}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
              >
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-medium text-foreground block">
                    Upload Notulensi
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Unggah file notulensi .md
                  </p>
                </div>
              </button>

              <button
                onClick={() => router.push("/reports")}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
              >
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-accent-foreground">
                  <List className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-medium text-foreground block">
                    Buat / Lihat Laporan
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Laporan periodik dan analisis ML
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
