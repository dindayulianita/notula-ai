"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  FileText,
  Settings,
  BarChart2,
  Lightbulb,
  Calendar,
  Clock,
  Sparkles,
  Users,
  User,
  CalendarCheck,
  CheckSquare,
  Gavel,
  CheckCircle2,
  Pencil,
  FileDown,
  Menu,
  X,
  Loader2,
  ShieldAlert,
  TrendingUp as TrendingUpIcon,
  TrendingDown,
  Award,
  FolderKanban,
  LayoutList,
  MapPin,
  FileText as FileTextIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import { ToastContainer, useToast } from "@/app/components/Toast";
import { Skeleton } from "@/app/components/Skeleton";
import { UserProfileDropdown } from "@/app/components/UserProfileDropdown";
import { useAuth } from "@/app/components/AuthProvider";

/* ========================= TIPE ========================= */

type PeriodKey = "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";

type SectionKey =
  | "sampul"
  | "ringkasan"
  | "statistik"
  | "topik"
  | "keputusan"
  | "tindak-lanjut"
  | "isu"
  | "tren"
  | "rekomendasi"
  | "rencana"
  | "lampiran";

interface PeriodData {
  key: PeriodKey;
  label: string;
  judul: string;
  subjudul: string;
  unit: string;
  tanggal: string;
  kpi: {
    totalRapat: number;
    totalKeputusan: number;
    selesaiPersen: number;
    terlambat: number;
  };
  ringkasan: string;
  extraText: string;
  topik: Array<{ topik: string; frekuensi: number; warna: string }>;
  keputusan: Array<{
    judul: string;
    referensi: string;
    tanggal: string;
    pic: string;
  }>;
  tindakLanjut: Array<{
    item: string;
    status: "DONE" | "IN_PROGRESS" | "OPEN" | "CANCELLED";
    pic: string;
    tenggat: string;
  }>;
  isu: Array<{
    judul: string;
    severity: "HIGH" | "MEDIUM" | "LOW";
    kategori: string;
    berulang: boolean;
    penjelasan: string;
  }>;
  tren: Array<{
    label: string;
    nilai: string;
    perubahan: string;
    arah: "up" | "down";
    warna: string;
  }>;
  rekomendasi: Array<{
    judul: string;
    prioritas: "HIGH" | "MEDIUM" | "LOW";
    rationale: string;
    skorKepercayaan: string;
  }>;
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
}

/* ========================= DATA MOCK PER PERIODE ========================= */

const PERIOD_DATA: Record<PeriodKey, PeriodData> = {
  DAILY: {
    key: "DAILY",
    label: "Harian",
    judul: "RINGKASAN HARIAN — 07 DESEMBER 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode harian yang berlaku.",
    unit: "Divisi Bahan Biro Perencanaan",
    tanggal: "07-12-2026",
    kpi: { totalRapat: 5, totalKeputusan: 8, selesaiPersen: 92, terlambat: 1 },
    ringkasan:
      "Hari ini Divisi Bahan Biro Perencanaan telah melaksanakan 5 rapat koordinasi teknis dan menyetujui 8 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 92% dengan hanya 1 action item yang mengalami keterlambatan.",
    extraText:
      "Fokus utama hari ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja.",
    topik: [
      { topik: "Integrasi Data e-Monev", frekuensi: 4, warna: "bg-primary/10 text-primary" },
      { topik: "Pemeliharaan Server", frekuensi: 2, warna: "bg-accent/10 text-accent" },
      { topik: "Keamanan Basis Data", frekuensi: 1, warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    ],
    keputusan: [
      {
        judul: "Persetujuan Integrasi e-Monev",
        referensi: "Notula Rapat No. IT/112/2026",
        tanggal: "07-12-2026",
        pic: "Bpk. Andi Saputra",
      },
    ],
    tindakLanjut: [
      {
        item: "Sinkronisasi API e-Monev",
        status: "IN_PROGRESS",
        pic: "Bpk. Andi",
        tenggat: "07-12-2026",
      },
      {
        item: "Pemeliharaan Server Utama",
        status: "DONE",
        pic: "Ibu. Siti",
        tenggat: "07-12-2026",
      },
    ],
    isu: [
      {
        judul: "Keterlambatan Sinkronisasi API",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: false,
        penjelasan: "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan pada pagi hari.",
      },
    ],
    tren: [
      { label: "Total Rapat", nilai: "5", perubahan: "+2", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Keputusan Selesai", nilai: "92%", perubahan: "+8%", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Action Item Terlambat", nilai: "1", perubahan: "-1", arah: "down", warna: "text-emerald-600 dark:text-emerald-400" },
    ],
    rekomendasi: [
      {
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale: "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja harian.",
        skorKepercayaan: "95%",
      },
    ],
    rencana: [
      { tugas: "Evaluasi keamanan sinkronisasi API", target: "07-12-2026", pic: "Tim Keamanan Siber" },
      { tugas: "Monitoring server harian", target: "08-12-2026", pic: "Divisi Infrastruktur" },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "07-12-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "07-12-2026" },
    ],
  },
  WEEKLY: {
    key: "WEEKLY",
    label: "Mingguan",
    judul: "RINGKASAN MINGGUAN — MINGGU KE-49 (2026)",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode mingguan yang berlaku.",
    unit: "Divisi Bahan Biro Perencanaan",
    tanggal: "07-12-2026",
    kpi: { totalRapat: 14, totalKeputusan: 23, selesaiPersen: 85, terlambat: 3 },
    ringkasan:
      "Minggu ini Divisi Bahan Biro Perencanaan telah melaksanakan 14 rapat koordinasi teknis dan menyetujui 23 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 85% dengan 3 action item yang mengalami keterlambatan.",
    extraText:
      "Fokus utama minggu ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja.",
    topik: [
      { topik: "Integrasi Data e-Monev", frekuensi: 12, warna: "bg-primary/10 text-primary" },
      { topik: "Pemeliharaan Server", frekuensi: 8, warna: "bg-accent/10 text-accent" },
      { topik: "Digitalisasi Arsip", frekuensi: 5, warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
      { topik: "Keamanan Basis Data", frekuensi: 4, warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    ],
    keputusan: [
      {
        judul: "Persetujuan Integrasi e-Monev",
        referensi: "Notula Rapat No. IT/112/2026",
        tanggal: "02-12-2026",
        pic: "Bpk. Andi Saputra",
      },
      {
        judul: "Pengalihan Budget Pemeliharaan Server",
        referensi: "Notula Rapat No. IT/115/2026",
        tanggal: "04-12-2026",
        pic: "Ibu. Siti Rahayu",
      },
    ],
    tindakLanjut: [
      {
        item: "Sinkronisasi API e-Monev",
        status: "IN_PROGRESS",
        pic: "Bpk. Andi",
        tenggat: "10-12-2026",
      },
      {
        item: "Pemeliharaan Server Utama",
        status: "DONE",
        pic: "Ibu. Siti",
        tenggat: "05-12-2026",
      },
      {
        item: "Keamanan Basis Data",
        status: "OPEN",
        pic: "Bpk. Rudi",
        tenggat: "09-12-2026",
      },
    ],
    isu: [
      {
        judul: "Keterlambatan Sinkronisasi API",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan: "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan 2 kali dalam seminggu terakhir.",
      },
      {
        judul: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: false,
        penjelasan: "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends.",
      },
    ],
    tren: [
      { label: "Total Rapat", nilai: "14", perubahan: "+3", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Keputusan Selesai", nilai: "85%", perubahan: "+5%", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Action Item Terlambat", nilai: "3", perubahan: "-2", arah: "down", warna: "text-emerald-600 dark:text-emerald-400" },
    ],
    rekomendasi: [
      {
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale: "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja mingguan.",
        skorKepercayaan: "92%",
      },
      {
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale: "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skorKepercayaan: "85%",
      },
    ],
    rencana: [
      { tugas: "Evaluasi keamanan sinkronisasi API", target: "10-12-2026", pic: "Tim Keamanan Siber" },
      { tugas: "Rekrutasi staf teknis pemeliharaan", target: "12-12-2026", pic: "HRD Divisi IT" },
      { tugas: "Upgrade infrastruktur jaringan cabang", target: "15-12-2026", pic: "Divisi Infrastruktur" },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "02-12-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "04-12-2026" },
      { file: "notula-rapat-03.md", ukuran: "15.2 KB", tanggal: "06-12-2026" },
    ],
  },
  MONTHLY: {
    key: "MONTHLY",
    label: "Bulanan",
    judul: "RINGKASAN BULANAN — NOVEMBER 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode bulanan yang berlaku.",
    unit: "Divisi Bahan Biro Perencanaan",
    tanggal: "01-12-2026",
    kpi: { totalRapat: 42, totalKeputusan: 67, selesaiPersen: 78, terlambat: 9 },
    ringkasan:
      "Sepanjang bulan November 2026, Divisi Bahan Biro Perencanaan telah melaksanakan 42 rapat koordinasi teknis dan evaluasi sistem internal. Sebanyak 67 keputusan strategis telah disepakati dengan tingkat penyelesaian tindak lanjut mencapai 78%.",
    extraText:
      "Fokus utama bulan ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja. Terdapat 9 item tindak lanjut yang mengalami keterlambatan dan memerlukan eskalasi pada minggu pertama Desember 2026.",
    topik: [
      { topik: "Integrasi Data e-Monev", frekuensi: 12, warna: "bg-primary/10 text-primary" },
      { topik: "Pemeliharaan Server", frekuensi: 8, warna: "bg-accent/10 text-accent" },
      { topik: "Digitalisasi Arsip", frekuensi: 6, warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
      { topik: "Keamanan Basis Data", frekuensi: 5, warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
      { topik: "Sinkronisasi API", frekuensi: 4, warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
      { topik: "Evaluasi Sistem", frekuensi: 3, warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
    ],
    keputusan: [
      {
        judul: "Persetujuan Integrasi e-Monev",
        referensi: "Notula Rapat No. IT/112/2026",
        tanggal: "15-11-2026",
        pic: "Bpk. Andi Saputra",
      },
      {
        judul: "Pengalihan Budget Pemeliharaan Server",
        referensi: "Notula Rapat No. IT/115/2026",
        tanggal: "22-11-2026",
        pic: "Ibu. Siti Rahayu",
      },
      {
        judul: "Standarisasi Digitalisasi Arsip",
        referensi: "Notula Rapat No. IT/118/2026",
        tanggal: "29-11-2026",
        pic: "Bpk. Rudi Hartono",
      },
    ],
    tindakLanjut: [
      {
        item: "Sinkronisasi API e-Monev",
        status: "IN_PROGRESS",
        pic: "Bpk. Andi",
        tenggat: "15-12-2026",
      },
      {
        item: "Pemeliharaan Server Utama",
        status: "DONE",
        pic: "Ibu. Siti",
        tenggat: "20-11-2026",
      },
      {
        item: "Keamanan Basis Data",
        status: "OPEN",
        pic: "Bpk. Rudi",
        tenggat: "05-12-2026",
      },
      {
        item: "Digitalisasi Arsip",
        status: "CANCELLED",
        pic: "Ibu. Maya",
        tenggat: "10-12-2026",
      },
    ],
    isu: [
      {
        judul: "Keterlambatan Sinkronisasi API",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan: "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang.",
      },
      {
        judul: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: false,
        penjelasan: "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends.",
      },
      {
        judul: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan: "Fluktuasi koneksi jaringan di beberapa lokasi cabang.",
      },
    ],
    tren: [
      { label: "Total Rapat", nilai: "42", perubahan: "+12", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Keputusan Selesai", nilai: "78%", perubahan: "+5%", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Action Item Terlambat", nilai: "9", perubahan: "-3", arah: "down", warna: "text-emerald-600 dark:text-emerald-400" },
    ],
    rekomendasi: [
      {
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale: "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja.",
        skorKepercayaan: "92%",
      },
      {
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale: "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skorKepercayaan: "85%",
      },
      {
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale: "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skorKepercayaan: "70%",
      },
    ],
    rencana: [
      { tugas: "Evaluasi keamanan sinkronisasi API", target: "15-12-2026", pic: "Tim Keamanan Siber" },
      { tugas: "Rekrutasi staf teknis pemeliharaan", target: "05-01-2027", pic: "HRD Divisi IT" },
      { tugas: "Upgrade infrastruktur jaringan cabang", target: "20-01-2027", pic: "Divisi Infrastruktur" },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "01-11-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "08-11-2026" },
      { file: "notula-rapat-03.md", ukuran: "15.2 KB", tanggal: "15-11-2026" },
      { file: "notula-rapat-04.md", ukuran: "11.1 KB", tanggal: "22-11-2026" },
      { file: "notula-rapat-05.md", ukuran: "9.8 KB", tanggal: "29-11-2026" },
    ],
  },
  QUARTERLY: {
    key: "QUARTERLY",
    label: "Triwulan",
    judul: "RINGKASAN TRIWULAN — Q4 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode triwulanan yang berlaku.",
    unit: "Divisi Bahan Biro Perencanaan",
    tanggal: "31-12-2026",
    kpi: { totalRapat: 126, totalKeputusan: 201, selesaiPersen: 82, terlambat: 27 },
    ringkasan:
      "Triwulan IV 2026, Divisi Bahan Biro Perencanaan telah melaksanakan 126 rapat koordinasi teknis dan menyetujui 201 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 82% dengan 27 action item yang mengalami keterlambatan.",
    extraText:
      "Fokus utama triwulan ini meliputi integrasi data e-Monev ke semua unit kerja, pemeliharaan infrastruktur server besar-besaran, digitalisasi arsip laporan kinerja seluruh divisi, serta evaluasi keamanan sistem menyeluruh.",
    topik: [
      { topik: "Integrasi Data e-Monev", frekuensi: 45, warna: "bg-primary/10 text-primary" },
      { topik: "Pemeliharaan Server", frekuensi: 32, warna: "bg-accent/10 text-accent" },
      { topik: "Digitalisasi Arsip", frekuensi: 28, warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
      { topik: "Keamanan Basis Data", frekuensi: 24, warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
      { topik: "Sinkronisasi API", frekuensi: 18, warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
      { topik: "Evaluasi Sistem", frekuensi: 15, warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
    ],
    keputusan: [
      {
        judul: "Persetujuan Integrasi e-Monev ke Seluruh Unit",
        referensi: "Notula Rapat No. IT/201/2026",
        tanggal: "15-10-2026",
        pic: "Bpk. Andi Saputra",
      },
      {
        judul: "Pengalihan Budget Pemeliharaan Server Triwulan",
        referensi: "Notula Rapat No. IT/205/2026",
        tanggal: "22-10-2026",
        pic: "Ibu. Siti Rahayu",
      },
      {
        judul: "Standarisasi Digitalisasi Arsip Divisi",
        referensi: "Notula Rapat No. IT/210/2026",
        tanggal: "05-11-2026",
        pic: "Bpk. Rudi Hartono",
      },
      {
        judul: "Evaluasi Keamanan Sistem Menyeluruh",
        referensi: "Notula Rapat No. IT/215/2026",
        tanggal: "18-11-2026",
        pic: "Tim Keamanan Siber",
      },
    ],
    tindakLanjut: [
      {
        item: "Sinkronisasi API e-Monev Seluruh Divisi",
        status: "IN_PROGRESS",
        pic: "Bpk. Andi",
        tenggat: "15-01-2027",
      },
      {
        item: "Pemeliharaan Server Pusat Triwulan",
        status: "DONE",
        pic: "Ibu. Siti",
        tenggat: "30-11-2026",
      },
      {
        item: "Keamanan Basis Data Pusat",
        status: "OPEN",
        pic: "Bpk. Rudi",
        tenggat: "10-01-2027",
      },
      {
        item: "Digitalisasi Arsip Tahun 2026",
        status: "CANCELLED",
        pic: "Ibu. Maya",
        tenggat: "31-12-2026",
      },
    ],
    isu: [
      {
        judul: "Keterlambatan Sinkronisasi API Berulang",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan: "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang selama 3 bulan terakhir.",
      },
      {
        judul: "Ketersedian Staf Pemeliharaan Akhir Tahun",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: true,
        penjelasan: "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends dan cutian collectif.",
      },
      {
        judul: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan: "Fluktuasi koneksi jaringan di beberapa lokasi cabang di luar Jakarta.",
      },
    ],
    tren: [
      { label: "Total Rapat", nilai: "126", perubahan: "+18", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Keputusan Selesai", nilai: "82%", perubahan: "+12%", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Action Item Terlambat", nilai: "27", perubahan: "-8", arah: "down", warna: "text-emerald-600 dark:text-emerald-400" },
    ],
    rekomendasi: [
      {
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale: "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja triwulanan.",
        skorKepercayaan: "94%",
      },
      {
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale: "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skorKepercayaan: "88%",
      },
      {
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale: "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skorKepercayaan: "75%",
      },
    ],
    rencana: [
      { tugas: "Evaluasi keamanan sinkronisasi API", target: "15-01-2027", pic: "Tim Keamanan Siber" },
      { tugas: "Rekrutasi staf teknis pemeliharaan", target: "05-02-2027", pic: "HRD Divisi IT" },
      { tugas: "Upgrade infrastruktur jaringan cabang", target: "20-02-2027", pic: "Divisi Infrastruktur" },
    ],
    lampiran: [
      { file: "notula-rapat-q4-01.md", ukuran: "25.4 KB", tanggal: "01-10-2026" },
      { file: "notula-rapat-q4-02.md", ukuran: "18.7 KB", tanggal: "08-10-2026" },
      { file: "notula-rapat-q4-03.md", ukuran: "32.2 KB", tanggal: "15-10-2026" },
      { file: "notula-rapat-q4-04.md", ukuran: "22.1 KB", tanggal: "22-10-2026" },
    ],
  },
  YEARLY: {
    key: "YEARLY",
    label: "Tahunan",
    judul: "RINGKASAN TAHUNAN — TAHUN 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode tahunan yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "31-12-2026",
    kpi: { totalRapat: 485, totalKeputusan: 784, selesaiPersen: 85, terlambat: 98 },
    ringkasan:
      "Tahun 2026, Divisi IT Biro Perencanaan telah melaksanakan 485 rapat koordinasi teknis dan menyetujui 784 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 85% dengan 98 action item yang mengalami keterlambatan.",
    extraText:
      "Fokus utama tahun ini meliputi integrasi data e-Monev ke seluruh divisi, pemeliharaan infrastruktur server skala nasional, digitalisasi arsip laporan kinerja seluruh unit kerja, evaluasi keamanan sistem menyeluruh, serta transformasi digital pembiayaan dan kekelautan.",
    topik: [
      { topik: "Integrasi Data e-Monev", frekuensi: 180, warna: "bg-primary/10 text-primary" },
      { topik: "Pemeliharaan Server", frekuensi: 145, warna: "bg-accent/10 text-accent" },
      { topik: "Digitalisasi Arsip", frekuensi: 128, warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
      { topik: "Keamanan Basis Data", frekuensi: 112, warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
      { topik: "Sinkronisasi API", frekuensi: 98, warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
      { topik: "Evaluasi Sistem", frekuensi: 85, warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
    ],
    keputusan: [
      {
        judul: "Persetujuan Integrasi e-Monev Nasional",
        referensi: "Notula Rapat No. IT/401/2026",
        tanggal: "15-03-2026",
        pic: "Bpk. Andi Saputra",
      },
      {
        judul: "Pengalihan Budget Pemeliharaan Server Tahunan",
        referensi: "Notula Rapat No. IT/405/2026",
        tanggal: "22-06-2026",
        pic: "Ibu. Siti Rahayu",
      },
      {
        judul: "Standarisasi Digitalisasi Arsip Divisi",
        referensi: "Notula Rapat No. IT/410/2026",
        tanggal: "05-09-2026",
        pic: "Bpk. Rudi Hartono",
      },
      {
        judul: "Evaluasi Keamanan Sistem Menyeluruh",
        referensi: "Notula Rapat No. IT/415/2026",
        tanggal: "18-11-2026",
        pic: "Tim Keamanan Siber",
      },
    ],
    tindakLanjut: [
      {
        item: "Sinkronisasi API e-Monev Nasional",
        status: "IN_PROGRESS",
        pic: "Bpk. Andi",
        tenggat: "31-01-2027",
      },
      {
        item: "Pemeliharaan Server Pusat Tahunan",
        status: "DONE",
        pic: "Ibu. Siti",
        tenggat: "30-12-2026",
      },
      {
        item: "Keamanan Basis Data Pusat",
        status: "OPEN",
        pic: "Bpk. Rudi",
        tenggat: "15-02-2027",
      },
      {
        item: "Digitalisasi Arsip Tahun 2026",
        status: "CANCELLED",
        pic: "Ibu. Maya",
        tenggat: "31-12-2026",
      },
    ],
    isu: [
      {
        judul: "Keterlambatan Sinkronisasi API Berulang",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan: "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang sepanjang tahun 2026.",
      },
      {
        judul: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: true,
        penjelasan: "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends dan cutian collectif sepanjang tahun.",
      },
      {
        judul: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan: "Fluktuasi koneksi jaringan di beberapa lokasi cabang di luar Jakarta.",
      },
    ],
    tren: [
      { label: "Total Rapat", nilai: "485", perubahan: "+65", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Keputusan Selesai", nilai: "85%", perubahan: "+15%", arah: "up", warna: "text-emerald-600 dark:text-emerald-400" },
      { label: "Action Item Terlambat", nilai: "98", perubahan: "-22", arah: "down", warna: "text-emerald-600 dark:text-emerald-400" },
    ],
    rekomendasi: [
      {
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale: "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja tahunan.",
        skorKepercayaan: "96%",
      },
      {
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale: "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skorKepercayaan: "90%",
      },
      {
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale: "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skorKepercayaan: "80%",
      },
    ],
    rencana: [
      { tugas: "Evaluasi keamanan sinkronisasi API", target: "31-01-2027", pic: "Tim Keamanan Siber" },
      { tugas: "Rekrutasi staf teknis pemeliharaan", target: "15-02-2027", pic: "HRD Divisi IT" },
      { tugas: "Upgrade infrastruktur jaringan cabang", target: "28-02-2027", pic: "Divisi Infrastruktur" },
    ],
    lampiran: [
      { file: "notula-rapat-2026-01.md", ukuran: "45.2 KB", tanggal: "01-01-2026" },
      { file: "notula-rapat-2026-02.md", ukuran: "38.7 KB", tanggal: "01-04-2026" },
      { file: "notula-rapat-2026-03.md", ukuran: "52.1 KB", tanggal: "01-07-2026" },
      { file: "notula-rapat-2026-04.md", ukuran: "41.8 KB", tanggal: "01-10-2026" },
    ],
  },
};

/* ========================= KOMPONEN IKON CUSTOM ========================= */

function TagIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 16l1.6-1.6a2 2 0 0 1 0-2.83l7.17-7.17a2 2 0 0 1 2.83 0l11.39 11.39a2 2 0 0 1 0 2.82z" />
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 16l1.6-1.6a2 2 0 0 1 0-2.83l7.17-7.17a2 2 0 0 1 2.83 0l11.39 11.39a2 2 0 0 1 0 2.82z" />
    </svg>
  );
}

/* ========================= DAFTAR ISI (TANPA NOMOR, SECARA TAB) ========================= */

interface SidebarItem {
  id: SectionKey;
  targetId: string;
  label: string;
  icon: React.ElementType;
}

const DAFTAR_ISI: SidebarItem[] = [
  { id: "sampul", targetId: "sec-sampul", label: "Sampul Laporan", icon: FileText },
  { id: "ringkasan", targetId: "sec-ringkasan", label: "Ringkasan Eksekutif", icon: LayoutList },
  { id: "statistik", targetId: "sec-statistik", label: "Statistik Periode", icon: BarChart2 },
  { id: "topik", targetId: "sec-topik", label: "Topik & Kegiatan Utama", icon: TagIcon },
  { id: "keputusan", targetId: "sec-keputusan", label: "Keputusan Penting", icon: Gavel },
  { id: "tindak-lanjut", targetId: "sec-tindak-lanjut", label: "Status Tindak Lanjut", icon: CheckSquare },
  { id: "isu", targetId: "sec-isu", label: "Isu, Risiko & Kendala", icon: ShieldAlert },
  { id: "tren", targetId: "sec-tren", label: "Analisis Tren", icon: TrendingUpIcon },
  { id: "rekomendasi", targetId: "sec-rekomendasi", label: "Rekomendasi Strategis", icon: Lightbulb },
  { id: "rencana", targetId: "sec-rencana", label: "Rencana Tindak Lanjut", icon: MapPin },
  { id: "lampiran", targetId: "sec-lampiran", label: "Lampiran", icon: FolderKanban },
];

const SECTION_LABELS: Record<SectionKey, string> = {
  sampul: "Sampul Laporan",
  ringkasan: "Ringkasan Eksekutif",
  statistik: "Statistik Periode",
  topik: "Topik & Kegiatan Utama",
  keputusan: "Keputusan Penting",
  "tindak-lanjut": "Status Tindak Lanjut",
  isu: "Isu, Risiko & Kendala",
  tren: "Analisis Tren",
  rekomendasi: "Rekomendasi Strategis",
  rencana: "Rencana Tindak Lanjut",
  lampiran: "Lampiran",
};

const SECTION_ORDER: SectionKey[] = [
  "sampul",
  "ringkasan",
  "statistik",
  "topik",
  "keputusan",
  "tindak-lanjut",
  "isu",
  "tren",
  "rekomendasi",
  "rencana",
  "lampiran",
];

/* ========================= KOMPONEN UTAMA ========================= */

export default function LaporanPeriodikPage() {
  // ================= SEMUA HOOK DI AWAL =================
  const { user } = useAuth();
  const { showToast } = useToast();

  // State Navigasi
  const [activeNav, setActiveNav] = useState<string>("Laporan");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // State Kontrol Laporan
  const [activePeriod, setActivePeriod] = useState<PeriodKey>("MONTHLY");
  const [status, setStatus] = useState<"DRAFT" | "FINAL">("DRAFT");
  const [includeLampiran, setIncludeLampiran] = useState<boolean>(true);

  // State Section Tab Switching
  const [activeSection, setActiveSection] = useState<SectionKey>("sampul");
  const [isPrintPreview, setIsPrintPreview] = useState<boolean>(false);

  // State Konten & Edit
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isFinalizing, setIsFinalizing] = useState<boolean>(false);
  const [finalizeConfirmOpen, setFinalizeConfirmOpen] = useState<boolean>(false);

  // Konten Ringkasan (dinamis dari activePeriod)
  const periodData = PERIOD_DATA[activePeriod];
  const [summaryText, setSummaryText] = useState<string>(periodData.ringkasan);
  const [extraText] = useState<string>(periodData.extraText);
  const [draftText, setDraftText] = useState<string>(periodData.ringkasan);

  // Reset scroll ke atas saat periode atau section berubah
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePeriod, activeSection]);

  // Deteksi print mode dari browser (native print dialog)
  useEffect(() => {
    const handleBeforePrint = () => setIsPrintPreview(true);
    const handleAfterPrint = () => setIsPrintPreview(false);

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, []);

  // Generate AI
  const handleGenerateAI = useCallback(() => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      const aiResult =
        "Berdasarkan analisis " +
        periodData.kpi.totalRapat +
        " notula rapat Divisi IT selama " +
        periodData.subjudul +
        ", kinerja penyelesaian keputusan meningkat. Prioritas utama periode depan adalah menyelesaikan tindak lanjut tertunda.";
      setSummaryText(aiResult);
      setDraftText(aiResult);
      setIsGeneratingAI(false);
      showToast({
        type: "success",
        title: "Berhasil",
        message: "Ringkasan eksekutif berhasil diperbarui oleh AI",
        duration: 3500,
      });
    }, 900);
  }, [periodData, showToast]);

  // Simpan Edit
  const handleSaveEdit = useCallback(() => {
    setSummaryText(draftText);
    setIsEditing(false);
    showToast({
      type: "success",
      title: "Disimpan",
      message: "Perubahan ringkasan berhasil disimpan",
      duration: 3000,
    });
  }, [draftText, showToast]);

  // Finalkan Laporan (dengan konfirmasi)
  const handleFinalizeClick = useCallback(() => {
    setFinalizeConfirmOpen(true);
  }, []);

  const handleConfirmFinalize = useCallback(() => {
    setFinalizeConfirmOpen(false);
    setIsFinalizing(true);
    setTimeout(() => {
      setStatus("FINAL");
      setIsFinalizing(false);
      setIsEditing(false);
      showToast({
        type: "success",
        title: "Difinalkan",
        message: "Laporan " + periodData.judul + " telah difinalkan",
        duration: 3500,
      });
    }, 800);
  }, [periodData, showToast]);

  // Export PDF
  const handleExportPDF = useCallback(() => {
    setIsPrintPreview(true);
    setIsExporting(true);
    showToast({
      type: "info",
      title: "Export PDF",
      message: "Menyiapkan dokumen untuk Export PDF...",
      duration: 2500,
    });
    setTimeout(() => {
      window.print();
      setIsExporting(false);
      setIsPrintPreview(false);
      showToast({
        type: "success",
        title: "Berhasil",
        message: "Dokumen telah diekspor ke PDF",
        duration: 3000,
      });
    }, 1200);
  }, [showToast]);

  // Warna status
  const statusBadge =
    status === "DRAFT"
      ? "bg-amber-500 text-amber-foreground"
      : "bg-emerald-500 text-emerald-foreground";

  // Navigasi section: prev / next
  const currentSectionIndex = SECTION_ORDER.indexOf(activeSection);
  const prevSection = SECTION_ORDER[currentSectionIndex - 1];
  const nextSection = SECTION_ORDER[currentSectionIndex + 1];

  const handleNextSection = () => {
    if (nextSection) {
      setActiveSection(nextSection);
    }
  };

  const handlePrevSection = () => {
    if (prevSection) {
      setActiveSection(prevSection);
    }
  };

  // Jika belum ada user, tampilkan halaman login
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 sm:p-12 w-full max-w-md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <User className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NotulaAI</h1>
          </div>
          <p className="text-muted-foreground mb-8 text-center">
            Silakan login untuk mengakses sistem manajemen notula rapat.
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
            <User className="w-4 h-4" />
            <span>Masuk ke Sistem</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* ================= TOAST CONTAINER ================= */}
      <ToastContainer />

      {/* ================= STICKY NAVBAR ================= */}
      <header className="sticky-navbar no-print sticky top-0 z-40 h-[72px] bg-surface border-b border-border px-4 md:px-6 flex items-center justify-between transition-colors duration-200">
        {/* Kiri: Menu Mobile + Logo KKP */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            aria-label="Buka Daftar Isi"
            className="lg:hidden p-2 rounded-lg bg-card border border-border text-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
          >
            {mobileSidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-card flex items-center justify-center shadow-md border-2 border-amber-400/70 overflow-hidden shrink-0 transition-colors duration-200">
            <svg viewBox="0 0 64 64" className="w-7 h-7 md:w-8 md:h-8" fill="none">
              <circle cx="32" cy="32" r="28" fill="#FFFDF5" />
              <path
                d="M32 10C26 10 21 15 21 21C21 25 23 28 26 30L16 38L22 41L28 36V48L32 52L36 48V36L42 41L48 38L38 30C41 28 43 25 43 21C43 15 38 10 32 10Z"
                fill="#D49B27"
              />
              <path
                d="M27 24H37V34C37 37 32 40 32 40C32 40 27 37 27 34V24Z"
                fill="#C8102E"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <circle cx="32" cy="31" r="2.5" fill="#FACC15" />
            </svg>
          </div>

          <div className="leading-tight">
            <h1 className="text-[19px] md:text-[21px] font-bold tracking-tight text-foreground">
              NotulaAI
            </h1>
            <p className="text-[11px] md:text-[12px] text-muted-foreground hidden sm:block">
              Kementerian Kelautan dan Perikanan
            </p>
          </div>
        </div>

        {/* Tengah: Menu Navigasi Utama */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-[14px] font-medium">
          {["Dashboard", "Dokumen", "Laporan", "Tindak Lanjut"].map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                onClick={() => {
                  setActiveNav(item);
                  showToast({
                    type: "info",
                    title: "Navigasi",
                    message: `Membuka halaman ${item}`,
                    duration: 2500,
                  });
                }}
                aria-current={isActive ? "page" : undefined}
                className={`px-4 py-1.5 rounded-lg font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-95 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Kanan: Tema & Profil */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <UserProfileDropdown />
        </div>
      </header>

      {/* ================= BARIS KONTROL LAPORAN ================= */}
      <div className="no-print px-4 sm:px-6 md:px-8 py-4 bg-surface border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Tab Periode (Dinamis) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-muted-foreground tracking-wider mr-2">
            Periode Laporan:
          </span>
          <div className="flex bg-card border border-border rounded-lg p-1 shadow-sm">
            {[
              { key: "DAILY" as PeriodKey, label: "Harian" },
              { key: "WEEKLY" as PeriodKey, label: "Mingguan" },
              { key: "MONTHLY" as PeriodKey, label: "Bulanan" },
              { key: "QUARTERLY" as PeriodKey, label: "Triwulan" },
              { key: "YEARLY" as PeriodKey, label: "Tahunan" },
            ].map((o) => {
              const isActive = activePeriod === o.key;
              return (
                <button
                  key={o.key}
                  onClick={() => {
                    setActivePeriod(o.key);
                    setActiveSection("sampul");
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "bg-[#0F294A] text-white shadow-sm"
                      : "text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Badge Status */}
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-bold text-xs uppercase shadow-sm ${statusBadge}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            <span>{status}</span>
          </div>

          {/* Toggle Lampiran (FR-3.3) */}
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeLampiran}
                onChange={(e) => setIncludeLampiran(e.target.checked)}
                className="rounded border-border text-accent focus:ring-accent bg-card border-[1.5px]"
              />
              Sertakan Lampiran Dokumen Sumber
            </label>
          </div>
        </div>
      </div>

      {/* ================= BODY LAYOUT ================= */}
      <div className="flex flex-1 relative min-h-[calc(100vh-72px)]">
        {/* Backdrop Mobile Sidebar */}
        {mobileSidebarOpen && (
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 z-20 lg:hidden backdrop-blur-sm no-print"
          />
        )}

        {/* ================= SIDEBAR KIRI (DAFTAR ISI - TAB SWITCHING) ================= */}
        <aside
          className={`fixed lg:static top-[72px] left-0 bottom-0 z-20 w-[260px] shrink-0 bg-white dark:bg-[#0B192C] border-r border-slate-200 dark:border-slate-700/80 flex flex-col pt-6 pb-8 px-4 transition-transform duration-200 no-print transition-colors duration-200 ${
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="flex items-center justify-between px-2 mb-6">
            <span className="text-[12px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              DAFTAR ISI
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              {DAFTAR_ISI.length} Bagian
            </span>
          </div>

          <div className="relative flex flex-col gap-0.5">
            {/* Garis Konektor Cyan (disamarkan di tab mode) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[3px] top-[24px] w-[16px] h-[calc(100%-48px)] border-l-[2.5px] border-t-[2.5px] border-b-[2.5px] border-accent rounded-l-xl z-0 opacity-30"
            />

            {DAFTAR_ISI.map((item) => {
              const IconComponent = item.icon;
              const isSelected = activeSection === item.id;
              const isLampiranHidden = item.id === "lampiran" && !includeLampiran;

              // Sembunyikan lampiran jika toggle mati
              if (isLampiranHidden) return null;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  aria-current={isSelected ? "page" : undefined}
                  className={`relative flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-lg text-[13px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] z-10 ${
                    isSelected
                      ? "bg-[#0F294A] dark:bg-[#0284C7] text-white dark:text-white font-semibold shadow-sm"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white pl-4 border-r-2 border-transparent"
                  }`}
                >
                  <span className="leading-none">{item.label}</span>
                  {IconComponent && (
                    <IconComponent
                      className={`w-4 h-4 shrink-0 ${
                        isSelected
                          ? "text-white"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* ================= MAIN CANVAS (DOKUMEN - SINGLE SECTION VIEW) ================= */}
        <main
          className={`flex-1 bg-background p-4 sm:p-6 md:p-8 flex flex-col items-center overflow-y-auto transition-colors duration-200`}
        >
          {/* Breadcrumb / Konteks Header Konten */}
          <div className="w-full max-w-[1040px] mb-6 flex items-center justify-between">
            <div className="flex flex-col sm:flex-row sm:items-start gap-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary dark:text-primary-foreground text-[10px] font-bold uppercase border border-primary/20 dark:border-primary/30">
                {periodData.label} · {periodData.tanggal}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent-foreground dark:text-primary text-[10px] font-bold border border-accent/30 dark:border-primary/30">
                {periodData.unit}
              </span>
            </div>
            <span className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300 tracking-wider">
              Bagian: {SECTION_LABELS[activeSection]}
            </span>
          </div>

          {/* KARTU KONTEN UTAMA */}
          <div className="w-full max-w-[1040px] bg-card text-card-foreground rounded-2xl shadow-2xl p-6 sm:p-7 md:p-9 border border-border transition-colors duration-200 relative z-10 min-h-[600px]">
            {/* Render semua section saat print preview, atau hanya section aktif di layar */}
            {isPrintPreview ? (
              <>
                {/* Sampul */}
                <section id="sec-sampul" className="print-page-break mb-12">
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase mb-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      LAPORAN PERIODIK
                    </div>
                    <h2 className="text-[26px] sm:text-[32px] md:text-[36px] font-extrabold tracking-tight text-foreground mb-3 uppercase">
                      {periodData.judul}
                    </h2>
                    <p className="text-[15px] text-muted-foreground max-w-[600px] mx-auto leading-relaxed">
                      {periodData.subjudul}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-secondary p-5 rounded-xl border border-border">
                      <h3 className="text-xs font-bold uppercase text-muted-foreground mb-3">
                        Unit / Divisi
                      </h3>
                      <p className="text-lg font-semibold text-foreground">
                        {periodData.unit}
                      </p>
                    </div>
                    <div className="bg-secondary p-5 rounded-xl border border-border">
                      <h3 className="text-xs font-bold uppercase text-muted-foreground mb-3">
                        Periode
                      </h3>
                      <p className="text-lg font-semibold text-foreground">
                        {periodData.tanggal}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      Tanggal Dibuat: {periodData.tanggal}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      Status: {status}
                    </span>
                  </div>
                </section>

                {/* Ringkasan */}
                <section id="sec-ringkasan" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Ringkasan Eksekutif
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-foreground mb-4">
                    {summaryText}
                  </p>
                  {extraText && (
                    <p className="text-[14.5px] leading-[1.7] text-foreground">
                      {extraText}
                    </p>
                  )}
                </section>

                {/* Statistik */}
                <section id="sec-statistik" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Statistik Periode
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="border-[1.5px] border-border rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-accent text-accent-foreground flex items-center justify-center">
                            <Users className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            Total Rapat
                          </span>
                        </div>
                        <CalendarCheck className="w-5 h-5 text-primary" />
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-[32px] font-extrabold text-foreground leading-none">
                          {periodData.kpi.totalRapat}
                        </span>
                      </div>
                    </div>
                    <div className="border-[1.5px] border-border rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-accent text-accent-foreground flex items-center justify-center">
                            <CheckSquare className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            Total Keputusan
                          </span>
                        </div>
                        <Gavel className="w-5 h-5 text-primary" />
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-[32px] font-extrabold text-foreground leading-none">
                          {periodData.kpi.totalKeputusan}
                        </span>
                        <div className="text-right text-[11px] leading-tight text-muted-foreground">
                          <div className="font-semibold text-foreground">
                            +{periodData.kpi.totalKeputusan - 42} dari
                          </div>
                          <div>periode lalu</div>
                        </div>
                      </div>
                    </div>
                    <div className="border-[1.5px] border-[#10b981] rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-[#10b981] text-white flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            Tingkat Penyelesaian
                          </span>
                        </div>
                        <Award className="w-5 h-5 text-[#10b981]" />
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-[32px] font-extrabold text-[#10b981] leading-none">
                          {periodData.kpi.selesaiPersen}%
                        </span>
                      </div>
                    </div>
                    <div className="border-[1.5px] border-[#ef4444] rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-[#ef4444] text-white flex items-center justify-center">
                            <Clock className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            Action Item Terlambat
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="text-[32px] font-extrabold text-[#ef4444] leading-none">
                          {periodData.kpi.terlambat}
                        </span>
                        <span className="bg-[#ef4444] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Butuh perhatian
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Topik */}
                <section id="sec-topik" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Topik & Kegiatan Utama
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {periodData.topik.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-xl border border-border flex items-center justify-between ${item.warna}`}
                      >
                        <div>
                          <span className="text-sm font-medium text-foreground">
                            {item.topik}
                          </span>
                          <p className="text-[11px] text-muted-foreground mt-0.5">
                            {item.frekuensi} kali disebutkan
                          </p>
                        </div>
                        <div className="w-2 h-full rounded-l-full bg-current opacity-60" />
                      </div>
                    ))}
                  </div>
                </section>

                {/* Keputusan */}
                <section id="sec-keputusan" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Keputusan Penting
                  </h3>
                  <div className="space-y-3">
                    {periodData.keputusan.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-4 p-4 rounded-xl border border-border bg-card"
                      >
                        <div className="flex-1">
                          <span className="text-sm font-semibold text-foreground">
                            {item.judul}
                          </span>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span>
                              <Calendar className="w-3 h-3 mr-1" />
                              {item.tanggal}
                            </span>
                            <span className="hidden md:inline">
                              <FileText className="w-3 h-3 mr-1" />
                              {item.referensi}
                            </span>
                            <span className="hidden md:inline">
                              <User className="w-3 h-3 mr-1" />
                              {item.pic}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Tindak Lanjut */}
                <section id="sec-tindak-lanjut" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Status Tindak Lanjut
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                            Item Tindak Lanjut
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                            Status
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                            PIC
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                            Tenggat Waktu
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {periodData.tindakLanjut.map((row, idx) => {
                          const statusColor =
                            row.status === "DONE"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                              : row.status === "IN_PROGRESS"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : row.status === "OPEN"
                                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                                  : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20";
                          return (
                            <tr key={idx} className="hover:bg-accent/50 transition-colors duration-200">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {row.item}
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusColor}`}>
                                  {row.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground">
                                {row.pic}
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground text-right">
                                {row.tenggat}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Isu */}
                <section id="sec-isu" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Isu, Risiko & Kendala
                  </h3>
                  <div className="space-y-3">
                    {periodData.isu.map((item, idx) => {
                      const severityColor =
                        item.severity === "HIGH"
                          ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                          : item.severity === "MEDIUM"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
                      return (
                        <div
                          key={idx}
                          className={`flex items-start justify-between gap-4 p-4 rounded-xl border border-border ${item.severity === "HIGH" ? "border-red-500/30 bg-red-500/5" : ""}`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${severityColor}`}>
                                {item.severity}
                              </span>
                              {item.berulang && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                                  <Clock className="w-3 h-3" />
                                  Isu Berulang (≥3x)
                                </span>
                              )}
                            </div>
                            <span className="text-sm font-semibold text-foreground">
                              {item.judul}
                            </span>
                            <p className="text-xs text-muted-foreground mt-1">
                              {item.penjelasan}
                            </p>
                            <span className="text-xs font-medium text-primary mt-2 inline-block">
                              Kategori: {item.kategori}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-medium text-muted-foreground">
                              {item.kategori}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Tren */}
                <section id="sec-tren" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Analisis Tren
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {periodData.tren.map((item, idx) => {
                      const isUp = item.arah === "up";
                      const icon = isUp ? (
                        <TrendingUpIcon className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      );
                      return (
                        <div key={idx} className="p-5 rounded-xl border border-border bg-card">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold uppercase text-muted-foreground">
                              {item.label}
                            </span>
                            <div className={`flex items-center gap-1 ${item.warna}`}>
                              {icon}
                              <span className="font-bold">{item.perubahan}</span>
                              <span className="text-[10px]">dari periode lalu</span>
                            </div>
                          </div>
                          <div className="text-[32px] font-extrabold text-foreground">
                            {item.nilai}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Rekomendasi */}
                <section id="sec-rekomendasi" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Rekomendasi Strategis
                  </h3>
                  <div className="space-y-4">
                    {periodData.rekomendasi.map((item, idx) => {
                      const prioritasColor =
                        item.prioritas === "HIGH"
                          ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                          : item.prioritas === "MEDIUM"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
                      return (
                        <div
                          key={idx}
                          className="flex gap-4 p-5 rounded-xl border border-border bg-card"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${prioritasColor}`}>
                                {item.prioritas}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                Kepercayaan: {item.skorKepercayaan}
                              </span>
                            </div>
                            <span className="text-sm font-semibold text-foreground">
                              {item.judul}
                            </span>
                            <p className="text-sm text-foreground mt-2 leading-relaxed">
                              {item.rationale}
                            </p>
                          </div>
                        </div>
                      )}
                    )}
                    <div className="mt-6 p-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800/30">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                            Disclaimer Wajib
                          </p>
                          <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
                            Rekomendasi dihasilkan oleh ML sebagai pendukung keputusan, bukan pengganti keputusan manusia.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Rencana */}
                <section id="sec-rencana" className="print-page-break mb-12">
                  <h3 className="text-[18px] font-bold text-foreground mb-5">
                    Rencana Tindak Lanjut Periode Berikutnya
                  </h3>
                  <div className="space-y-3">
                    {periodData.rencana.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-4 p-4 rounded-xl border border-border bg-card"
                      >
                        <div className="flex-1">
                          <span className="text-sm font-medium text-foreground">
                            {item.tugas}
                          </span>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span>
                              <Calendar className="w-3 h-3 mr-1" />
                              {item.target}
                            </span>
                            <span>
                              <User className="w-3 h-3 mr-1" />
                              {item.pic}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Lampiran */}
                {includeLampiran && (
                  <section id="sec-lampiran" className="print-page-break">
                    <h3 className="text-[18px] font-bold text-foreground mb-5">
                      Lampiran
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              File Sumber (.md)
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              Ukuran
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                              Terakhir Diubah
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {periodData.lampiran.map((row, idx) => (
                            <tr key={idx} className="hover:bg-accent/50 transition-colors duration-200">
                              <td className="px-4 py-3 text-sm text-foreground">
                                <span className="flex items-center gap-2">
                                  <FileTextIcon className="w-4 h-4 text-muted-foreground" />
                                  {row.file}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground">
                                {row.ukuran}
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground text-right">
                                {row.tanggal}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}
              </>
            ) : (
              // ============ SINGLE SECTION VIEW (LAYAR) ============
              <>
                {activeSection === "sampul" && (
                  <section id="sec-sampul" className="print-page-break">
                    <div className="text-center mb-12">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        LAPORAN PERIODIK
                      </div>
                      <h2 className="text-[26px] sm:text-[32px] md:text-[36px] font-extrabold tracking-tight text-foreground mb-3 uppercase">
                        {periodData.judul}
                      </h2>
                      <p className="text-[15px] text-muted-foreground max-w-[600px] mx-auto leading-relaxed">
                        {periodData.subjudul}
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-secondary p-5 rounded-xl border border-border">
                        <h3 className="text-xs font-bold uppercase text-muted-foreground mb-3">
                          Unit / Divisi
                        </h3>
                        <p className="text-lg font-semibold text-foreground">
                          {periodData.unit}
                        </p>
                      </div>
                      <div className="bg-secondary p-5 rounded-xl border border-border">
                        <h3 className="text-xs font-bold uppercase text-muted-foreground mb-3">
                          Periode
                        </h3>
                        <p className="text-lg font-semibold text-foreground">
                          {periodData.tanggal}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        Tanggal Dibuat: {periodData.tanggal}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4" />
                        Status: {status}
                      </span>
                    </div>
                  </section>
                )}

                {activeSection === "ringkasan" && (
                  <section id="sec-ringkasan" className="print-page-break">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-2">
                        <LayoutList className="w-5 h-5 text-primary" />
                        <h3 className="text-[18px] font-bold text-foreground">
                          Ringkasan Eksekutif
                        </h3>
                      </div>

                      {isGeneratingAI ? (
                        <Loader2 className="w-4 h-4 text-primary animate-spin" />
                      ) : (
                        <button
                          onClick={handleGenerateAI}
                          disabled={isGeneratingAI || status === "FINAL"}
                          title={
                            status === "FINAL"
                              ? "Ubah status ke Draft untuk mengedit ulang"
                              : "Buat ulang ringkasan otomatis dengan AI"
                          }
                          className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed text-[12px] font-medium px-3 py-1.5 rounded-md shadow-sm transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                        >
                          <Settings className="w-3.5 h-3.5 text-muted-foreground" />
                          <span>Generate AI</span>
                          <Sparkles className="w-3.5 h-3.5 text-primary" />
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="space-y-3">
                        <textarea
                          rows={4}
                          value={draftText}
                          onChange={(e) => setDraftText(e.target.value)}
                          className="w-full rounded-xl border border-input p-3.5 text-[14px] leading-relaxed text-foreground bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-200"
                        />
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => {
                              setDraftText(summaryText);
                              setIsEditing(false);
                            }}
                            className="px-3.5 py-1.5 rounded-lg border border-border text-foreground text-[13px] font-medium hover:bg-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                          >
                            Batal
                          </button>
                          <button
                            onClick={handleSaveEdit}
                            className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground text-[13px] font-semibold hover:bg-primary/90 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                          >
                            Simpan Perubahan
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {isGeneratingAI ? (
                          <div className="flex flex-col gap-3">
                            <Skeleton variant="title" className="w-3/4" />
                            <Skeleton variant="text" className="w-full" />
                            <Skeleton variant="text" className="w-4/5" />
                          </div>
                        ) : (
                          <p className="text-[14.5px] leading-[1.7] text-foreground">
                            {summaryText}{" "}
                            {isExpanded && <span>{extraText} </span>}
                            <button
                              onClick={() => setIsExpanded(!isExpanded)}
                              className="text-primary hover:underline font-medium inline transition-colors duration-200 cursor-pointer"
                            >
                              {isExpanded ? "tampilkan lebih sedikit" : "baca selengkapnya"}
                            </button>
                          </p>
                        )}
                      </div>
                    )}
                  </section>
                )}

                {activeSection === "statistik" && (
                  <section id="sec-statistik" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Statistik Periode
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="border-[1.5px] border-border rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px] group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-accent text-accent-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                              <Users className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              Total Rapat
                            </span>
                          </div>
                          <CalendarCheck className="w-5 h-5 text-primary" />
                        </div>
                        <div className="mt-4 flex items-end justify-between">
                          <span className="text-[32px] font-extrabold text-foreground leading-none">
                            {periodData.kpi.totalRapat}
                          </span>
                        </div>
                      </div>
                      <div className="border-[1.5px] border-border rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px] group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-accent text-accent-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                              <CheckSquare className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              Total Keputusan
                            </span>
                          </div>
                          <Gavel className="w-5 h-5 text-primary" />
                        </div>
                        <div className="mt-4 flex items-end justify-between">
                          <span className="text-[32px] font-extrabold text-foreground leading-none">
                            {periodData.kpi.totalKeputusan}
                          </span>
                          <div className="text-right text-[11px] leading-tight text-muted-foreground">
                            <div className="font-semibold text-foreground">
                              +{periodData.kpi.totalKeputusan - 42} dari
                            </div>
                            <div>periode lalu</div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[1.5px] border-[#10b981] rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px] group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-[#10b981] text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              Tingkat Penyelesaian
                            </span>
                          </div>
                          <Award className="w-5 h-5 text-[#10b981]" />
                        </div>
                        <div className="mt-4 flex items-end justify-between">
                          <span className="text-[32px] font-extrabold text-[#10b981] leading-none">
                            {periodData.kpi.selesaiPersen}%
                          </span>
                        </div>
                      </div>
                      <div className="border-[1.5px] border-[#ef4444] rounded-xl p-5 bg-card flex flex-col justify-between min-h-[140px] group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-[#ef4444] text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                              <Clock className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              Action Item Terlambat
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <span className="text-[32px] font-extrabold text-[#ef4444] leading-none">
                            {periodData.kpi.terlambat}
                          </span>
                          <span className="bg-[#ef4444] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Butuh perhatian
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {activeSection === "topik" && (
                  <section id="sec-topik" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Topik & Kegiatan Utama
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {periodData.topik.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-4 rounded-xl border border-border flex items-center justify-between group ${item.warna}`}
                        >
                          <div>
                            <span className="text-sm font-medium text-foreground">
                              {item.topik}
                            </span>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                              {item.frekuensi} kali disebutkan
                            </p>
                          </div>
                          <div className="w-2 h-full rounded-l-full bg-current opacity-60 group-hover:opacity-100 transition-colors duration-200" />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {activeSection === "keputusan" && (
                  <section id="sec-keputusan" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Keputusan Penting
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {periodData.keputusan.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start justify-between gap-4 p-4 rounded-xl border border-border bg-card group-hover:bg-accent/50 transition-colors duration-200"
                        >
                          <div className="flex-1">
                            <span className="text-sm font-semibold text-foreground">
                              {item.judul}
                            </span>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                              <span>
                                <Calendar className="w-3 h-3 mr-1" />
                                {item.tanggal}
                              </span>
                              <span className="hidden md:inline">
                                <FileText className="w-3 h-3 mr-1" />
                                {item.referensi}
                              </span>
                              <span className="hidden md:inline">
                                <User className="w-3 h-3 mr-1" />
                                {item.pic}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {activeSection === "tindak-lanjut" && (
                  <section id="sec-tindak-lanjut" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Status Tindak Lanjut
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              Item Tindak Lanjut
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              Status
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              PIC
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                              Tenggat Waktu
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {periodData.tindakLanjut.map((row, idx) => {
                            const statusColor =
                              row.status === "DONE"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                                : row.status === "IN_PROGRESS"
                                  ? "bg-primary/10 text-primary border-primary/20"
                                  : row.status === "OPEN"
                                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                                    : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20";
                            return (
                              <tr key={idx} className="hover:bg-accent/50 transition-colors duration-200">
                                <td className="px-4 py-3 text-sm text-foreground">
                                  {row.item}
                                </td>
                                <td className="px-4 py-3">
                                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusColor}`}>
                                    {row.status}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-sm text-foreground">
                                  {row.pic}
                                </td>
                                <td className="px-4 py-3 text-sm text-foreground text-right">
                                  {row.tenggat}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {activeSection === "isu" && (
                  <section id="sec-isu" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Isu, Risiko & Kendala
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {periodData.isu.map((item, idx) => {
                        const severityColor =
                          item.severity === "HIGH"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                            : item.severity === "MEDIUM"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                              : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
                        return (
                          <div
                            key={idx}
                            className={`flex items-start justify-between gap-4 p-4 rounded-xl border border-border transition-colors duration-200 ${item.severity === "HIGH" ? "border-red-500/30 bg-red-500/5" : ""}`}
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${severityColor}`}>
                                  {item.severity}
                                </span>
                                {item.berulang && (
                                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                                    <Clock className="w-3 h-3" />
                                    Isu Berulang (≥3x)
                                  </span>
                                )}
                              </div>
                              <span className="text-sm font-semibold text-foreground">
                                {item.judul}
                              </span>
                              <p className="text-xs text-muted-foreground mt-1">
                                {item.penjelasan}
                              </p>
                              <span className="text-xs font-medium text-primary mt-2 inline-block">
                                Kategori: {item.kategori}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-medium text-muted-foreground">
                                {item.kategori}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {activeSection === "tren" && (
                  <section id="sec-tren" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Analisis Tren
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {periodData.tren.map((item, idx) => {
                        const isUp = item.arah === "up";
                        const icon = isUp ? (
                          <TrendingUpIcon className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        );
                        return (
                          <div key={idx} className="p-5 rounded-xl border border-border bg-card">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-bold uppercase text-muted-foreground">
                                {item.label}
                              </span>
                              <div className={`flex items-center gap-1 ${item.warna}`}>
                                {icon}
                                <span className="font-bold">{item.perubahan}</span>
                                <span className="text-[10px]">dari periode lalu</span>
                              </div>
                            </div>
                            <div className="text-[32px] font-extrabold text-foreground">
                              {item.nilai}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {activeSection === "rekomendasi" && (
                  <section id="sec-rekomendasi" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Rekomendasi Strategis
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {periodData.rekomendasi.map((item, idx) => {
                        const prioritasColor =
                          item.prioritas === "HIGH"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                            : item.prioritas === "MEDIUM"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                              : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
                        return (
                          <div
                            key={idx}
                            className="flex gap-4 p-5 rounded-xl border border-border bg-card group-hover:bg-accent/50 transition-colors duration-200"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${prioritasColor}`}>
                                  {item.prioritas}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  Kepercayaan: {item.skorKepercayaan}
                                </span>
                              </div>
                              <span className="text-sm font-semibold text-foreground">
                                {item.judul}
                              </span>
                              <p className="text-sm text-foreground mt-2 leading-relaxed">
                                {item.rationale}
                              </p>
                            </div>
                          </div>
                        )}
                      )}
                      <div className="mt-6 p-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800/30">
                        <div className="flex items-start gap-3">
                          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                              Disclaimer Wajib
                            </p>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
                              Rekomendasi dihasilkan oleh ML sebagai pendukung keputusan, bukan pengganti keputusan manusia.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {activeSection === "rencana" && (
                  <section id="sec-rencana" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Rencana Tindak Lanjut Periode Berikutnya
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {periodData.rencana.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start justify-between gap-4 p-4 rounded-xl border border-border bg-card"
                        >
                          <div className="flex-1">
                            <span className="text-sm font-medium text-foreground">
                              {item.tugas}
                            </span>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                              <span>
                                <Calendar className="w-3 h-3 mr-1" />
                                {item.target}
                              </span>
                              <span>
                                <User className="w-3 h-3 mr-1" />
                                {item.pic}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {activeSection === "lampiran" && includeLampiran && (
                  <section id="sec-lampiran" className="print-page-break">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[18px] font-bold text-foreground">
                        Lampiran
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              File Sumber (.md)
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground">
                              Ukuran
                            </th>
                            <th className="px-4 py-3 text-xs font-bold uppercase text-muted-foreground text-right">
                              Terakhir Diubah
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {periodData.lampiran.map((row, idx) => (
                            <tr key={idx} className="hover:bg-accent/50 transition-colors duration-200">
                              <td className="px-4 py-3 text-sm text-foreground">
                                <span className="flex items-center gap-2">
                                  <FileTextIcon className="w-4 h-4 text-muted-foreground" />
                                  {row.file}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground">
                                {row.ukuran}
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground text-right">
                                {row.tanggal}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {activeSection === "lampiran" && !includeLampiran && (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <FolderKanban className="w-12 h-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Lampiran disembunyikan. Aktifkan toggle &quot;Sertakan Lampiran Dokumen Sumber&quot; di bagian atas.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* ================= NAVIGASI PREV / NEXT SECTION ================= */}
          {!isPrintPreview && (
            <div className="w-full max-w-[1040px] mt-6 flex items-center justify-between gap-4">
              {prevSection && (
                <button
                  onClick={handlePrevSection}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border dark:border-slate-700/80 bg-card dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  <span>Sebelumnya: {SECTION_LABELS[prevSection]}</span>
                </button>
              )}
              {nextSection && (
                <button
                  onClick={handleNextSection}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium shadow-md hover:bg-primary/90 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <span className="text-slate-700 dark:text-slate-200">Selanjutnya: {SECTION_LABELS[nextSection]}</span>
                  <ChevronRight className="w-4 h-4 text-primary-foreground" />
                </button>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ================= FLOATING ACTION BAR ================= */}
      <div className="no-print sticky bottom-4 mt-6 mb-1 bg-card border border-border rounded-2xl shadow-2xl px-4 py-3 flex flex-wrap items-center justify-center gap-3 transition-colors duration-200">
        <button
          onClick={() => {
            if (status === "FINAL") {
              showToast({
                type: "warning",
                title: "Status Final",
                message: "Dokumen berstatus Final. Ubah ke Draft untuk mengedit.",
                duration: 3500,
              });
              return;
            }
            setIsEditing(!isEditing);
          }}
          aria-pressed={isEditing}
          className={`inline-flex items-center gap-2 font-semibold text-[13px] px-4 py-2.5 rounded-xl shadow transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 ${
            isEditing
              ? "bg-primary text-primary-foreground ring-2 ring-ring"
              : "bg-surface text-foreground hover:bg-accent"
          }`}
        >
          <Pencil className="w-4 h-4" />
          <span>{isEditing ? "Sedang Edit" : "Edit Konten"}</span>
        </button>

        <button
          onClick={handleFinalizeClick}
          disabled={status === "FINAL" || isFinalizing}
          className={`inline-flex items-center gap-2 font-semibold text-[13px] px-4 py-2.5 rounded-xl shadow transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 ${
            status === "FINAL"
              ? "bg-emerald-500 text-emerald-foreground hover:bg-emerald-600"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          } ${isFinalizing ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {isFinalizing ? (
            <Loader2 className="w-4 h-4 text-primary-foreground animate-spin" />
          ) : (
            <CheckCircle2 className="w-4 h-4" />
          )}
          <span>
            {status === "FINAL" ? "Sudah Final" : "Finalkan Laporan"}
          </span>
        </button>

        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className={`inline-flex items-center gap-2 font-semibold text-[13px] px-4 py-2.5 rounded-xl shadow transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 bg-accent text-accent-foreground hover:bg-secondary ${isExporting ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {isExporting ? (
            <Loader2 className="w-4 h-4 text-accent-foreground animate-spin" />
          ) : (
            <FileDown className="w-4 h-4" />
          )}
          <span>Export PDF</span>
        </button>
      </div>

      {/* ================= MODAL KONFIRMASI FINALKAN ================= */}
      {finalizeConfirmOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center no-print">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setFinalizeConfirmOpen(false)}
          />
          <div
            className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 mx-4 transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 dark:bg-amber-900/30 dark:text-amber-400 flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Konfirmasi Finalkan Laporan
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Apakah Anda yakin ingin mengubah status laporan ke
              <span className="font-semibold">FINAL</span>? Dokumen yang sudah
              difinalkan tidak dapat diedit kembali tanpa mengubah status ke
              Draft terlebih dahulu.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setFinalizeConfirmOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmFinalize}
                disabled={isFinalizing}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer ${
                  isFinalizing
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {isFinalizing ? (
                  <Loader2 className="w-4 h-4 text-primary-foreground animate-spin" />
                ) : (
                  "Ya, Finalkan"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
