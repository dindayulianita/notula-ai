"use client";

import React, { useState, useMemo } from "react";
import {
  Folder,
  Layout,
  BarChart3,
  Shield,
  Flag,
  FileText,
  TrendingUp,
  Menu,
  Settings,
  Clipboard,
  Folder as FolderIcon,
} from "lucide-react";
import { useAuth } from "@/app/components/AuthProvider";

/* ========================= TIPE DATA ========================= */

type ReportSection = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  condition?: string; // kondisional: hanya tampil jika toggle aktif
};

/* ========================= DAFTAR SECTION ========================= */

const SECTIONS: ReportSection[] = [
  { id: "sampul", label: "Sampul Laporan", icon: Folder },
  { id: "eksekutif", label: "Ringkasan Eksekutif", icon: Layout },
  { id: "statistik", label: "Statistik Periode", icon: BarChart3 },
  { id: "topik", label: "Topik & Kegiatan Utama", icon: FileText },
  { id: "keputusan", label: "Keputusan Penting", icon: Shield },
  { id: "tindak-lanjut", label: "Status Tindak Lanjut", icon: Flag },
  { id: "isu", label: "Isu, Risiko & Kendala", icon: Menu },
  { id: "tren", label: "Analisis Tren", icon: TrendingUp },
  { id: "rekomendasi", label: "Rekomendasi Strategis", icon: Settings },
  { id: "rencana", label: "Rencana Tindak Lanjut", icon: Clipboard },
  {
    id: "lampiran",
    label: "Lampiran",
    icon: FolderIcon,
    condition: "attachments", // hanya tampil jika toggle "Sertikan Lampiran" aktif
  },
];

/* ========================= KOMPONEN SIDEBAR LINK ========================= */

function SidebarLink({
  id,
  label,
  icon,
  activeSection,
  setActiveSection,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  activeSection: string;
  setActiveSection: React.Dispatch<React.SetStateAction<string>>;
}) {
  const isActive = activeSection === id;
  const Icon = icon;

  // Combined class untuk ikon: base + active state
  const iconClasses = isActive ? "text-white" : "text-slate-400";

  // Background inline berdasarkan state aktif
  const bgStyle = isActive ? { backgroundColor: "#0284C7", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.1)" } : {};

  // Teks: conditionally add shadow-sm when active
  const textClass = isActive
    ? "text-white font-semibold rounded-md"
    : "text-slate-300 hover:text-white hover:bg-slate-800/80";

  return (
    <button
      key={id}
      onClick={() => setActiveSection(id)}
      className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] transition-colors duration-200 rounded-md cursor-pointer select-none"
      style={bgStyle}
    >
      <span className={`w-4 h-4 ${iconClasses}`}>
        <Icon className="w-4 h-4" />
      </span>

      <span className={textClass}>
        {label}
      </span>

      {/* Ikon arrow/chevron kanan untuk item aktif */}
      {isActive && (
        <span className="w-4 h-4 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              d="M9.06 5.3a1 1 0 011.42 0l3.99 3.99a1 1 0 01-1.42 1.41L10.49 10l3.71 2.72a1 1 0 01-1.42 1.41L9 11.81l-2.29 1.5a1 1 0 01-1.41-1.41L7.46 10l-1.73-3.51z"
          /></svg>
        </span>
      )}
    </button>
  );
}

/* ========================= KOMPONEN UTAMA LAPORAN ========================= */

export default function ReportsPage() {
  const { user } = useAuth();

  // State: section aktif dan toggle lampiran
  const [activeSection, setActiveSection] = useState<string>("sampul");
  const [includeAttachments, setIncludeAttachments] = useState<boolean>(false);

  // Filter section berdasarkan kondisi lampiran
  const visibleSections = useMemo(() => {
    const result: ReportSection[] = [];
    SECTIONS.forEach((section) => {
      if (!section.condition) {
        result.push(section);
      } else if (section.condition === "attachments" && includeAttachments) {
        result.push(section);
      }
    });
    return result;
  }, [includeAttachments]);

  const totalSections = visibleSections.length;

  // Jika user belum login, tampilkan halaman login
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses halaman laporan.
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

  // Hitung jumlah section yang aktif (termasuk kondisional jika lampiran terbuka)
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ================= LAYOUT UTAMA ================= */}
      <div className="flex overflow-hidden">

        {/* ================= SIDEBAR KIRI ================= */}
        <aside
          className="w-64 flex flex-col h-screen bg-[#0B192C] border-r border-slate-700/50 flex-shrink-0"
        >
          {/* Header Sidebar: DAFTAR ISI + Jumlah Bagian */}
          <div className="flex items-baseline gap-2 px-4 py-3 border-b border-slate-700/30">
            <span
              className="text-[11px] font-semibold tracking-wider text-slate-400"
            >
              DAFTAR ISI
            </span>
            <span
              className={`text-[11px] text-slate-400 font-medium ${activeSection === "sampul" ? "text-white" : ""}`}>
              {totalSections} Bagian
            </span>
          </div>

          {/* Daftar Menu Section - tanpa nomor urut, ikon kanan */}
          {visibleSections.map((section) => (
            <SidebarLink
              key={section.id}
              id={section.id}
              label={section.label}
              icon={section.icon}
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />
          ))}

          {/* Toggle Lampiran (hanya tampilkan section lampiran jika aktif) */}
          {SECTIONS.some((s) => s.id === "lampiran" && s.condition) && (
            <div className="px-4 py-2 border-t border-slate-700/30">
              <label
                className="cursor-pointer select-none text-xs text-slate-400"
              >
                <input
                  type="checkbox"
                  checked={includeAttachments}
                  onChange={(e) => setIncludeAttachments(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-700 border border-slate-500 cursor-pointer"
                />
                Sertakan Lampiran Dokumen Sumber
              </label>
            </div>
          )}
        </aside>

        {/* ================= AREA KANAN ISI ================= */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-white">
          {/* Menampilkan section berdasarkan activeSection */}
          {visibleSections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <section
                key={section.id}
                className={`
                  transition-opacity duration-300
                  ${isActive ? "opacity-100 block" : "opacity-0 hidden"}
                `}
              >
                <div className="p-6 sm:p-8 max-w-2xl mx-auto">
                  <h2 className="text-xl font-bold text-foreground mb-6">
                    {section.label}
                  </h2>

                  {/* Konten per-section */}
                  {renderSectionContent(section.id)}
                </div>
              </section>
            );
          })}

          {/* ================= FLOATING ACTION BAR ================= */}
          <div className="print:hidden sticky bottom-0 left-0 right-0 bg-[#0B192C] border-t border-slate-700/30 p-4">
            <div className="flex justify-between items-center gap-3">
              <button
                className="flex-1 bg-accent text-accent-foreground py-2 rounded-md font-medium hover:bg-accent/90 transition-colors duration-200"
              >
                Edit Konten
              </button>
              <button
                className="bg-emerald-600 text-white px-4 py-2 rounded-md font-medium hover:bg-emerald-600/90 transition-colors duration-200"
              >
                Finalkan Laporan
              </button>
              <button
                className="bg-primary text-primary-foreground py-2 rounded-md font-medium hover:bg-primary/90 transition-colors duration-200"
              >
                Export PDF
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ========================= FUNGSI KONTEN SECTION ========================= */

function renderSectionContent(sectionId: string) {
  const baseClass = `p-4 rounded-md text-sm`;

  const contents: Record<string, React.ReactNode> = {
    sampul: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Area pengunggah sampul laporan periodik. Pilih file .md atau gambar sebagai sampul.
        </p>
      </div>
    ),
    eksekutif: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Ringkasan eksekutif dari laporan periode ini. Isi hasil analisis ML dari notulensi rapat.
        </p>
      </div>
    ),
    statistik: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Statistik jumlah rapat, keputusan, dan tingkat penyelesaian tindak lanjut periode ini.
        </p>
      </div>
    ),
    topik: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Topik utama yang sering muncul dalam rapat serta frekuensi kegiatan terkait.
        </p>
      </div>
    ),
    keputusan: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Detail keputusan penting yang diambil selama periode laporan.
        </p>
      </div>
    ),
    "tindak-lanjut": (
      <div className={baseClass}>
        <p className="text-slate-300">
          Status dan progres dari setiap action item tindak lanjut bulan ini.
        </p>
      </div>
    ),
    isu: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Isu, risiko, dan kendala yang tercatat dalam laporan periode ini.
        </p>
      </div>
    ),
    tren: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Tren perubahan performa atau isu selama beberapa periode terakhir.
        </p>
      </div>
    ),
    rekomendasi: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Rekomendasi strategis berdasarkan hasil analisis data laporan.
        </p>
      </div>
    ),
    rencana: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Rencana tindak lanjut yang direncanakan untuk periode mendatang.
        </p>
      </div>
    ),
    lampiran: (
      <div className={baseClass}>
        <p className="text-slate-300">
          Lampiran dokumen sumber yang terkait dengan laporan periode ini.
        </p>
      </div>
    ),
  };

  return (
    <div>{contents[sectionId]}</div>
  );
}