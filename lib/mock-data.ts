/**
 * Data dummy (mock) untuk NotulaAI sesuai PRD v1.0.
 * Semua data berbahasa Indonesia dan mengacu pada Divisi IT Kementerian Kelautan
 * dan Perikanan (KKP). Digunakan untuk pengembangan frontend sebelum terhubung
 * dengan backend/API yang sebenarnya.
 */

import type {
  DocumentItem,
  DocumentStatus,
  PeriodicReport,
  PeriodType,
  ReportStatus,
  ActionStatus,
  Severity,
} from "@/types/notula";

export interface ActionItemView {
  id: string;
  tugas: string;
  pic: string;
  tenggat: string;
  status: ActionStatus;
  dokumen: string;
  dokumenId: string;
  isOverdue: boolean;
}

export const ALL_ACTION_ITEMS: ActionItemView[] = [
  {
    id: "a-001",
    tugas: "Sinkronisasi API e-Monev",
    pic: "Bpk. Andi Saputra",
    tenggat: "15-12-2026",
    status: "IN_PROGRESS",
    dokumen: "Rapat Koordinasi Teknis Divisi IT",
    dokumenId: "doc-001",
    isOverdue: true,
  },
  {
    id: "a-002",
    tugas: "Pemeliharaan Server Utama",
    pic: "Ibu. Siti Rahayu",
    tenggat: "07-12-2026",
    status: "DONE",
    dokumen: "Rapat Koordinasi Teknis Divisi IT",
    dokumenId: "doc-001",
    isOverdue: false,
  },
  {
    id: "a-003",
    tugas: "Keamanan Basis Data",
    pic: "Bpk. Rudi Hartono",
    tenggat: "05-12-2026",
    status: "OPEN",
    dokumen: "Rapat Koordinasi Teknis Divisi IT",
    dokumenId: "doc-001",
    isOverdue: true,
  },
  {
    id: "a-004",
    tugas: "Digitalisasi Arsip",
    pic: "Ibu. Maya Dewi",
    tenggat: "10-12-2026",
    status: "CANCELLED",
    dokumen: "Rapat Koordinasi Teknis Divisi IT",
    dokumenId: "doc-001",
    isOverdue: false,
  },
  {
    id: "a-005",
    tugas: "Sinkronisasi API e-Monev Seluruh Divisi",
    pic: "Bpk. Andi Saputra",
    tenggat: "15-01-2027",
    status: "IN_PROGRESS",
    dokumen: "Rapat Koordinasi Triwulan Q4 2026",
    dokumenId: "doc-002",
    isOverdue: false,
  },
  {
    id: "a-006",
    tugas: "Keamanan Basis Data Pusat",
    pic: "Bpk. Rudi Hartono",
    tenggat: "10-01-2027",
    status: "OPEN",
    dokumen: "Rapat Koordinasi Triwulan Q4 2026",
    dokumenId: "doc-002",
    isOverdue: false,
  },
  {
    id: "a-007",
    tugas: "Sinkronisasi API e-Monev Nasional",
    pic: "Bpk. Andi Saputra",
    tenggat: "31-01-2027",
    status: "IN_PROGRESS",
    dokumen: "Rapat Koordinasi Tahunan 2026",
    dokumenId: "doc-003",
    isOverdue: false,
  },
  {
    id: "a-008",
    tugas: "Keamanan Basis Data Pusat",
    pic: "Bpk. Rudi Hartono",
    tenggat: "15-02-2027",
    status: "OPEN",
    dokumen: "Rapat Koordinasi Tahunan 2026",
    dokumenId: "doc-003",
    isOverdue: false,
  },
];

/* ========================= DAFTAR DOKUMEN .md ========================= */

export const MOCK_DOCUMENTS: DocumentItem[] = [
  {
    id: "doc-001",
    judul: "Rapat Koordinasi Teknis Divisi IT",
    tanggal: "2026-11-15",
    unit: "Divisi IT Biro Perencanaan",
    pemimpin_rapat: "Bpk. Andi Saputra",
    notulis: "Ibu. Siti Rahayu",
    lokasi: "Ruang Rapat Gedung Utama Lantai 3",
    peserta: [
      "Bpk. Andi Saputra",
      "Ibu. Siti Rahayu",
      "Bpk. Rudi Hartono",
      "Ibu. Maya Dewi",
    ],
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
      peserta: [
        "Bpk. Andi Saputra",
        "Ibu. Siti Rahayu",
        "Bpk. Rudi Hartono",
        "Ibu. Maya Dewi",
      ],
    },
    file_size: 12400,
    uploaded_at: "2026-11-15T09:00:00Z",
    status: "COMPLETED",
    sha256:
      "a3f5c8e2b1d4e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1",
  },
  {
    id: "doc-002",
    judul: "Rapat Evaluasi Sistem Informasi",
    tanggal: "2026-11-22",
    unit: "Divisi IT Biro Perencanaan",
    pemimpin_rapat: "Ibu. Siti Rahayu",
    notulis: "Bpk. Rudi Hartono",
    lokasi: "Ruang Rapat Gedung Utama Lantai 2",
    peserta: ["Ibu. Siti Rahayu", "Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
    content: `# Rapat Evaluasi Sistem Informasi

## Ringkasan Eksekutif
Evaluasi terhadap kinerja sistem informasi yang digunakan divisi IT selama periode November 2026.

## Keputusan Penting
- Perbaiki modul pelaporan otomatis.
- Tingkatkan keamanan akses basis data.

## Tindak Lanjut
- [ ] Perbaikan modul pelaporan (PIC: Bpk. Rudi, Tenggat: 30-11-2026)
- [ ] Audit keamanan basis data (PIC: Tim Keamanan Siber, Tenggat: 10-12-2026)
`,
    frontmatter: {
      judul: "Rapat Evaluasi Sistem Informasi",
      tanggal: "2026-11-22",
      unit: "Divisi IT Biro Perencanaan",
      pemimpin_rapat: "Ibu. Siti Rahayu",
      notulis: "Bpk. Rudi Hartono",
      lokasi: "Ruang Rapat Gedung Utama Lantai 2",
      peserta: ["Ibu. Siti Rahayu", "Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
    },
    file_size: 9850,
    uploaded_at: "2026-11-22T14:30:00Z",
    status: "COMPLETED",
    sha256:
      "b4c6d9f3e2a5d7f8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2",
  },
  {
    id: "doc-003",
    judul: "Rapat Perencanaan Digitalisasi Arsip",
    tanggal: "2026-11-29",
    unit: "Divisi IT Biro Perencanaan",
    pemimpin_rapat: "Bpk. Rudi Hartono",
    notulis: "Ibu. Maya Dewi",
    lokasi: "Ruang Rapat Gedung Utama Lantai 3",
    peserta: ["Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
    content: `# Rapat Perencanaan Digitalisasi Arsip

## Ringkasan Eksekutif
Perencanaan digitalisasi arsip laporan kinerja divisi IT untuk tahun 2027.

## Keputusan Penting
- Pilih vendor digitalisasi arsip.
- Tetapkan jadwal pelaksanaan digitalisasi.

## Tindak Lanjut
- [ ] Seleksi vendor digitalisasi (PIC: Ibu. Maya, Tenggat: 15-12-2026)
- [ ] Sosialisasi ke seluruh divisi (PIC: Bpk. Rudi, Tenggat: 20-12-2026)
`,
    frontmatter: {
      judul: "Rapat Perencanaan Digitalisasi Arsip",
      tanggal: "2026-11-29",
      unit: "Divisi IT Biro Perencanaan",
      pemimpin_rapat: "Bpk. Rudi Hartono",
      notulis: "Ibu. Maya Dewi",
      lokasi: "Ruang Rapat Gedung Utama Lantai 3",
      peserta: ["Bpk. Rudi Hartono", "Ibu. Maya Dewi"],
    },
    file_size: 7620,
    uploaded_at: "2026-11-29T10:15:00Z",
    status: "QUEUED",
  },
];

/* ========================= LAPORAN PERIODIK (5 PERIODE) ========================= */

export const MOCK_PERIODIC_REPORTS: PeriodicReport[] = [
  {
    id: "rep-daily-001",
    judul: "RINGKASAN HARIAN — 07 DESEMBER 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode harian yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "07-12-2026",
    period_type: "DAILY",
    status: "DRAFT",
    kpi: {
      total_rapat: 5,
      total_keputusan: 8,
      selesai_persen: 92,
      terlambat: 1,
    },
    ringkasan:
      "Hari ini Divisi IT telah melaksanakan 5 rapat koordinasi teknis dan menyetujui 8 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 92% dengan hanya 1 action item yang mengalami keterlambatan.",
    extra_text:
      "Fokus utama hari ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja.",
    topik: [
      {
        topik: "Integrasi Data e-Monev",
        frekuensi: 4,
        warna: "bg-primary/10 text-primary",
      },
      {
        topik: "Pemeliharaan Server",
        frekuensi: 2,
        warna: "bg-accent/10 text-accent",
      },
      {
        topik: "Keamanan Basis Data",
        frekuensi: 1,
        warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
    ],
    keputusan: [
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
    tindak_lanjut: [
      {
        id: "a1",
        tugas: "Sinkronisasi API e-Monev",
        pic: "Bpk. Andi Saputra",
        tenggat: "07-12-2026",
        status: "IN_PROGRESS",
      },
      {
        id: "a2",
        tugas: "Pemeliharaan Server Utama",
        pic: "Ibu. Siti Rahayu",
        tenggat: "07-12-2026",
        status: "DONE",
      },
    ],
    isu: [
      {
        id: "i1",
        isu: "Keterlambatan Sinkronisasi API",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: false,
        penjelasan:
          "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan pada pagi hari.",
      },
    ],
    tren: [
      {
        label: "Total Rapat",
        nilai: "5",
        perubahan: "+2",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Keputusan Selesai",
        nilai: "92%",
        perubahan: "+8%",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Action Item Terlambat",
        nilai: "1",
        perubahan: "-1",
        arah: "down",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    rekomendasi: [
      {
        id: "r1",
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale:
          "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja harian.",
        skor_kepercayaan: "95%",
      },
    ],
    rencana: [
      {
        tugas: "Evaluasi keamanan sinkronisasi API",
        target: "07-12-2026",
        pic: "Tim Keamanan Siber",
      },
      {
        tugas: "Monitoring server harian",
        target: "08-12-2026",
        pic: "Divisi Infrastruktur",
      },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "07-12-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "07-12-2026" },
    ],
    created_at: "2026-12-07T09:00:00Z",
    updated_at: "2026-12-07T09:00:00Z",
  },
  {
    id: "rep-weekly-001",
    judul: "RINGKASAN MINGGUAN — MINGGU KE-49 (2026)",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode mingguan yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "07-12-2026",
    period_type: "WEEKLY",
    status: "DRAFT",
    kpi: {
      total_rapat: 14,
      total_keputusan: 23,
      selesai_persen: 85,
      terlambat: 3,
    },
    ringkasan:
      "Minggu ini Divisi IT telah melaksanakan 14 rapat koordinasi teknis dan menyetujui 23 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 85% dengan 3 action item yang mengalami keterlambatan.",
    extra_text:
      "Fokus utama minggu ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja.",
    topik: [
      {
        topik: "Integrasi Data e-Monev",
        frekuensi: 12,
        warna: "bg-primary/10 text-primary",
      },
      {
        topik: "Pemeliharaan Server",
        frekuensi: 8,
        warna: "bg-accent/10 text-accent",
      },
      {
        topik: "Digitalisasi Arsip",
        frekuensi: 5,
        warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      },
      {
        topik: "Keamanan Basis Data",
        frekuensi: 4,
        warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
    ],
    keputusan: [
      {
        id: "k1",
        text: "Persetujuan Integrasi e-Monev",
        source_ref: "Notula Rapat No. IT/112/2026",
        confidence: 0.92,
      },
      {
        id: "k2",
        text: "Pengalihan Budget Pemeliharaan Server",
        source_ref: "Notula Rapat No. IT/115/2026",
        confidence: 0.85,
      },
    ],
    tindak_lanjut: [
      {
        id: "a1",
        tugas: "Sinkronisasi API e-Monev",
        pic: "Bpk. Andi Saputra",
        tenggat: "10-12-2026",
        status: "IN_PROGRESS",
      },
      {
        id: "a2",
        tugas: "Pemeliharaan Server Utama",
        pic: "Ibu. Siti Rahayu",
        tenggat: "05-12-2026",
        status: "DONE",
      },
      {
        id: "a3",
        tugas: "Keamanan Basis Data",
        pic: "Bpk. Rudi Hartono",
        tenggat: "09-12-2026",
        status: "OPEN",
      },
    ],
    isu: [
      {
        id: "i1",
        isu: "Keterlambatan Sinkronisasi API Berulang",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan:
          "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan 2 kali dalam seminggu terakhir.",
      },
      {
        id: "i2",
        isu: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: false,
        penjelasan:
          "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends.",
      },
    ],
    tren: [
      {
        label: "Total Rapat",
        nilai: "14",
        perubahan: "+3",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Keputusan Selesai",
        nilai: "85%",
        perubahan: "+5%",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Action Item Terlambat",
        nilai: "3",
        perubahan: "-2",
        arah: "down",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    rekomendasi: [
      {
        id: "r1",
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale:
          "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja mingguan.",
        skor_kepercayaan: "92%",
      },
      {
        id: "r2",
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale:
          "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skor_kepercayaan: "85%",
      },
    ],
    rencana: [
      {
        tugas: "Evaluasi keamanan sinkronisasi API",
        target: "10-12-2026",
        pic: "Tim Keamanan Siber",
      },
      {
        tugas: "Rekrutasi staf teknis pemeliharaan",
        target: "12-12-2026",
        pic: "HRD Divisi IT",
      },
      {
        tugas: "Upgrade infrastruktur jaringan cabang",
        target: "15-12-2026",
        pic: "Divisi Infrastruktur",
      },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "02-12-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "04-12-2026" },
      { file: "notula-rapat-03.md", ukuran: "15.2 KB", tanggal: "06-12-2026" },
    ],
    created_at: "2026-12-07T09:00:00Z",
    updated_at: "2026-12-07T09:00:00Z",
  },
  {
    id: "rep-monthly-001",
    judul: "RINGKASAN BULANAN — NOVEMBER 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode bulanan yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "01-12-2026",
    period_type: "MONTHLY",
    status: "DRAFT",
    kpi: {
      total_rapat: 42,
      total_keputusan: 67,
      selesai_persen: 78,
      terlambat: 9,
    },
    ringkasan:
      "Sepanjang bulan November 2026, Divisi IT Biro Perencanaan telah melaksanakan 42 rapat koordinasi teknis dan evaluasi sistem internal. Sebanyak 67 keputusan strategis telah disepakati dengan tingkat penyelesaian tindak lanjut mencapai 78%.",
    extra_text:
      "Fokus utama bulan ini meliputi integrasi data e-Monev, pemeliharaan infrastruktur server, serta percepatan digitalisasi arsip laporan kinerja. Terdapat 9 item tindak lanjut yang mengalami keterlambatan dan memerlukan eskalasi pada minggu pertama Desember 2026.",
    topik: [
      {
        topik: "Integrasi Data e-Monev",
        frekuensi: 12,
        warna: "bg-primary/10 text-primary",
      },
      {
        topik: "Pemeliharaan Server",
        frekuensi: 8,
        warna: "bg-accent/10 text-accent",
      },
      {
        topik: "Digitalisasi Arsip",
        frekuensi: 6,
        warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      },
      {
        topik: "Keamanan Basis Data",
        frekuensi: 5,
        warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
      {
        topik: "Sinkronisasi API",
        frekuensi: 4,
        warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      },
      {
        topik: "Evaluasi Sistem",
        frekuensi: 3,
        warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      },
    ],
    keputusan: [
      {
        id: "k1",
        text: "Persetujuan Integrasi e-Monev",
        source_ref: "Notula Rapat No. IT/112/2026",
        confidence: 0.95,
      },
      {
        id: "k2",
        text: "Pengalihan Budget Pemeliharaan Server",
        source_ref: "Notula Rapat No. IT/115/2026",
        confidence: 0.88,
      },
      {
        id: "k3",
        text: "Standarisasi Digitalisasi Arsip",
        source_ref: "Notula Rapat No. IT/118/2026",
        confidence: 0.76,
      },
    ],
    tindak_lanjut: [
      {
        id: "a1",
        tugas: "Sinkronisasi API e-Monev",
        pic: "Bpk. Andi Saputra",
        tenggat: "15-12-2026",
        status: "IN_PROGRESS",
      },
      {
        id: "a2",
        tugas: "Pemeliharaan Server Utama",
        pic: "Ibu. Siti Rahayu",
        tenggat: "20-11-2026",
        status: "DONE",
      },
      {
        id: "a3",
        tugas: "Keamanan Basis Data",
        pic: "Bpk. Rudi Hartono",
        tenggat: "05-12-2026",
        status: "OPEN",
      },
      {
        id: "a4",
        tugas: "Digitalisasi Arsip",
        pic: "Ibu. Maya Dewi",
        tenggat: "10-12-2026",
        status: "CANCELLED",
      },
    ],
    isu: [
      {
        id: "i1",
        isu: "Keterlambatan Sinkronisasi API",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan:
          "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang.",
      },
      {
        id: "i2",
        isu: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: false,
        penjelasan:
          "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends.",
      },
      {
        id: "i3",
        isu: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan: "Fluktuasi koneksi jaringan di beberapa lokasi cabang.",
      },
    ],
    tren: [
      {
        label: "Total Rapat",
        nilai: "42",
        perubahan: "+12",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Keputusan Selesai",
        nilai: "78%",
        perubahan: "+5%",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Action Item Terlambat",
        nilai: "9",
        perubahan: "-3",
        arah: "down",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    rekomendasi: [
      {
        id: "r1",
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale:
          "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja.",
        skor_kepercayaan: "92%",
      },
      {
        id: "r2",
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale:
          "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skor_kepercayaan: "85%",
      },
      {
        id: "r3",
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale:
          "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skor_kepercayaan: "70%",
      },
    ],
    rencana: [
      {
        tugas: "Evaluasi keamanan sinkronisasi API",
        target: "15-12-2026",
        pic: "Tim Keamanan Siber",
      },
      {
        tugas: "Rekrutasi staf teknis pemeliharaan",
        target: "05-01-2027",
        pic: "HRD Divisi IT",
      },
      {
        tugas: "Upgrade infrastruktur jaringan cabang",
        target: "20-01-2027",
        pic: "Divisi Infrastruktur",
      },
    ],
    lampiran: [
      { file: "notula-rapat-01.md", ukuran: "12.4 KB", tanggal: "01-11-2026" },
      { file: "notula-rapat-02.md", ukuran: "8.7 KB", tanggal: "08-11-2026" },
      { file: "notula-rapat-03.md", ukuran: "15.2 KB", tanggal: "15-11-2026" },
      { file: "notula-rapat-04.md", ukuran: "11.1 KB", tanggal: "22-11-2026" },
      { file: "notula-rapat-05.md", ukuran: "9.8 KB", tanggal: "29-11-2026" },
    ],
    created_at: "2026-12-01T09:00:00Z",
    updated_at: "2026-12-01T09:00:00Z",
  },
  {
    id: "rep-quarterly-001",
    judul: "RINGKASAN TRIWULAN — Q4 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode triwulanan yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "31-12-2026",
    period_type: "QUARTERLY",
    status: "DRAFT",
    kpi: {
      total_rapat: 126,
      total_keputusan: 201,
      selesai_persen: 82,
      terlambat: 27,
    },
    ringkasan:
      "Triwulan IV 2026, Divisi IT Biro Perencanaan telah melaksanakan 126 rapat koordinasi teknis dan menyetujui 201 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 82% dengan 27 action item yang mengalami keterlambatan.",
    extra_text:
      "Fokus utama triwulan ini meliputi integrasi data e-Monev ke semua unit kerja, pemeliharaan infrastruktur server besar-besaran, digitalisasi arsip laporan kinerja seluruh divisi, serta evaluasi keamanan sistem menyeluruh.",
    topik: [
      {
        topik: "Integrasi Data e-Monev",
        frekuensi: 45,
        warna: "bg-primary/10 text-primary",
      },
      {
        topik: "Pemeliharaan Server",
        frekuensi: 32,
        warna: "bg-accent/10 text-accent",
      },
      {
        topik: "Digitalisasi Arsip",
        frekuensi: 28,
        warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      },
      {
        topik: "Keamanan Basis Data",
        frekuensi: 24,
        warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
      {
        topik: "Sinkronisasi API",
        frekuensi: 18,
        warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      },
      {
        topik: "Evaluasi Sistem",
        frekuensi: 15,
        warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      },
    ],
    keputusan: [
      {
        id: "k1",
        text: "Persetujuan Integrasi e-Monev ke Seluruh Unit",
        source_ref: "Notula Rapat No. IT/201/2026",
        confidence: 0.94,
      },
      {
        id: "k2",
        text: "Pengalihan Budget Pemeliharaan Server Triwulan",
        source_ref: "Notula Rapat No. IT/205/2026",
        confidence: 0.88,
      },
      {
        id: "k3",
        text: "Standarisasi Digitalisasi Arsip Divisi",
        source_ref: "Notula Rapat No. IT/210/2026",
        confidence: 0.82,
      },
      {
        id: "k4",
        text: "Evaluasi Keamanan Sistem Menyeluruh",
        source_ref: "Notula Rapat No. IT/215/2026",
        confidence: 0.79,
      },
    ],
    tindak_lanjut: [
      {
        id: "a1",
        tugas: "Sinkronisasi API e-Monev Seluruh Divisi",
        pic: "Bpk. Andi Saputra",
        tenggat: "15-01-2027",
        status: "IN_PROGRESS",
      },
      {
        id: "a2",
        tugas: "Pemeliharaan Server Pusat Triwulan",
        pic: "Ibu. Siti Rahayu",
        tenggat: "30-11-2026",
        status: "DONE",
      },
      {
        id: "a3",
        tugas: "Keamanan Basis Data Pusat",
        pic: "Bpk. Rudi Hartono",
        tenggat: "10-01-2027",
        status: "OPEN",
      },
      {
        id: "a4",
        tugas: "Digitalisasi Arsip Tahun 2026",
        pic: "Ibu. Maya Dewi",
        tenggat: "31-12-2026",
        status: "CANCELLED",
      },
    ],
    isu: [
      {
        id: "i1",
        isu: "Keterlambatan Sinkronisasi API Berulang",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan:
          "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang selama 3 bulan terakhir.",
      },
      {
        id: "i2",
        isu: "Ketersedian Staf Pemeliharaan Akhir Tahun",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: true,
        penjelasan:
          "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends dan cutian collectif.",
      },
      {
        id: "i3",
        isu: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan:
          "Fluktuasi koneksi jaringan di beberapa lokasi cabang di luar Jakarta.",
      },
    ],
    tren: [
      {
        label: "Total Rapat",
        nilai: "126",
        perubahan: "+18",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Keputusan Selesai",
        nilai: "82%",
        perubahan: "+12%",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Action Item Terlambat",
        nilai: "27",
        perubahan: "-8",
        arah: "down",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    rekomendasi: [
      {
        id: "r1",
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale:
          "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja triwulanan.",
        skor_kepercayaan: "94%",
      },
      {
        id: "r2",
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale:
          "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skor_kepercayaan: "88%",
      },
      {
        id: "r3",
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale:
          "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skor_kepercayaan: "75%",
      },
    ],
    rencana: [
      {
        tugas: "Evaluasi keamanan sinkronisasi API",
        target: "15-01-2027",
        pic: "Tim Keamanan Siber",
      },
      {
        tugas: "Rekrutasi staf teknis pemeliharaan",
        target: "05-02-2027",
        pic: "HRD Divisi IT",
      },
      {
        tugas: "Upgrade infrastruktur jaringan cabang",
        target: "20-02-2027",
        pic: "Divisi Infrastruktur",
      },
    ],
    lampiran: [
      { file: "notula-rapat-q4-01.md", ukuran: "25.4 KB", tanggal: "01-10-2026" },
      { file: "notula-rapat-q4-02.md", ukuran: "18.7 KB", tanggal: "08-10-2026" },
      { file: "notula-rapat-q4-03.md", ukuran: "32.2 KB", tanggal: "15-10-2026" },
      { file: "notula-rapat-q4-04.md", ukuran: "22.1 KB", tanggal: "22-10-2026" },
    ],
    created_at: "2026-12-31T09:00:00Z",
    updated_at: "2026-12-31T09:00:00Z",
  },
  {
    id: "rep-yearly-001",
    judul: "RINGKASAN TAHUNAN — TAHUN 2026",
    subjudul:
      "Ringkasan kegiatan, keputusan, dan rekomendasi strategis untuk periode tahunan yang berlaku.",
    unit: "Divisi IT Biro Perencanaan",
    tanggal: "31-12-2026",
    period_type: "YEARLY",
    status: "DRAFT",
    kpi: {
      total_rapat: 485,
      total_keputusan: 784,
      selesai_persen: 85,
      terlambat: 98,
    },
    ringkasan:
      "Tahun 2026, Divisi IT Biro Perencanaan telah melaksanakan 485 rapat koordinasi teknis dan menyetujui 784 keputusan strategis. Tingkat penyelesaian tindak lanjut mencapai 85% dengan 98 action item yang mengalami keterlambatan.",
    extra_text:
      "Fokus utama tahun ini meliputi integrasi data e-Monev ke seluruh divisi, pemeliharaan infrastruktur server skala nasional, digitalisasi arsip laporan kinerja seluruh unit kerja, evaluasi keamanan sistem menyeluruh, serta transformasi digital pembiayaan dan kekelautan.",
    topik: [
      {
        topik: "Integrasi Data e-Monev",
        frekuensi: 180,
        warna: "bg-primary/10 text-primary",
      },
      {
        topik: "Pemeliharaan Server",
        frekuensi: 145,
        warna: "bg-accent/10 text-accent",
      },
      {
        topik: "Digitalisasi Arsip",
        frekuensi: 128,
        warna: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      },
      {
        topik: "Keamanan Basis Data",
        frekuensi: 112,
        warna: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      },
      {
        topik: "Sinkronisasi API",
        frekuensi: 98,
        warna: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      },
      {
        topik: "Evaluasi Sistem",
        frekuensi: 85,
        warna: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      },
    ],
    keputusan: [
      {
        id: "k1",
        text: "Persetujuan Integrasi e-Monev Nasional",
        source_ref: "Notula Rapat No. IT/401/2026",
        confidence: 0.96,
      },
      {
        id: "k2",
        text: "Pengalihan Budget Pemeliharaan Server Tahunan",
        source_ref: "Notula Rapat No. IT/405/2026",
        confidence: 0.9,
      },
      {
        id: "k3",
        text: "Standarisasi Digitalisasi Arsip Divisi",
        source_ref: "Notula Rapat No. IT/410/2026",
        confidence: 0.85,
      },
      {
        id: "k4",
        text: "Evaluasi Keamanan Sistem Menyeluruh",
        source_ref: "Notula Rapat No. IT/415/2026",
        confidence: 0.8,
      },
    ],
    tindak_lanjut: [
      {
        id: "a1",
        tugas: "Sinkronisasi API e-Monev Nasional",
        pic: "Bpk. Andi Saputra",
        tenggat: "31-01-2027",
        status: "IN_PROGRESS",
      },
      {
        id: "a2",
        tugas: "Pemeliharaan Server Pusat Tahunan",
        pic: "Ibu. Siti Rahayu",
        tenggat: "30-12-2026",
        status: "DONE",
      },
      {
        id: "a3",
        tugas: "Keamanan Basis Data Pusat",
        pic: "Bpk. Rudi Hartono",
        tenggat: "15-02-2027",
        status: "OPEN",
      },
      {
        id: "a4",
        tugas: "Digitalisasi Arsip Tahun 2026",
        pic: "Ibu. Maya Dewi",
        tenggat: "31-12-2026",
        status: "CANCELLED",
      },
    ],
    isu: [
      {
        id: "i1",
        isu: "Keterlambatan Sinkronisasi API Berulang",
        severity: "HIGH",
        kategori: "Teknis",
        berulang: true,
        penjelasan:
          "Sinkronisasi API antara sistem e-Monev dan basis data pusat mengalami gangguan berulang sepanjang tahun 2026.",
      },
      {
        id: "i2",
        isu: "Ketersedian Staf Pemeliharaan",
        severity: "MEDIUM",
        kategori: "Sumber Daya Manusia",
        berulang: true,
        penjelasan:
          "Terbatasnya staf teknis untuk pemeliharaan server pada waktu weekends dan cutian collectif sepanjang tahun.",
      },
      {
        id: "i3",
        isu: "Koneksi Jaringan Cabang",
        severity: "LOW",
        kategori: "Infrastruktur",
        berulang: false,
        penjelasan:
          "Fluktuasi koneksi jaringan di beberapa lokasi cabang di luar Jakarta.",
      },
    ],
    tren: [
      {
        label: "Total Rapat",
        nilai: "485",
        perubahan: "+65",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Keputusan Selesai",
        nilai: "85%",
        perubahan: "+15%",
        arah: "up",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Action Item Terlambat",
        nilai: "98",
        perubahan: "-22",
        arah: "down",
        warna: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    rekomendasi: [
      {
        id: "r1",
        judul: "Tingkatkan Keamanan Sinkronisasi API",
        prioritas: "HIGH",
        rationale:
          "Gangguan sinkronisasi API berulang berisiko ketidakakuratan data laporan kinerja tahunan.",
        skor_kepercayaan: "96%",
      },
      {
        id: "r2",
        judul: "Rekrut Staf Teknis Tambahan",
        prioritas: "MEDIUM",
        rationale:
          "Terbatasnya staf pemeliharaan mempengaruhi waktu respons pada gangguan sistem.",
        skor_kepercayaan: "90%",
      },
      {
        id: "r3",
        judul: "Upgrade Jaringan Cabang",
        prioritas: "LOW",
        rationale:
          "Meningkatkan stabilitas koneksi untuk mendukung operasional harian.",
        skor_kepercayaan: "80%",
      },
    ],
    rencana: [
      {
        tugas: "Evaluasi keamanan sinkronisasi API",
        target: "31-01-2027",
        pic: "Tim Keamanan Siber",
      },
      {
        tugas: "Rekrutasi staf teknis pemeliharaan",
        target: "15-02-2027",
        pic: "HRD Divisi IT",
      },
      {
        tugas: "Upgrade infrastruktur jaringan cabang",
        target: "28-02-2027",
        pic: "Divisi Infrastruktur",
      },
    ],
    lampiran: [
      {
        file: "notula-rapat-2026-01.md",
        ukuran: "45.2 KB",
        tanggal: "01-01-2026",
      },
      {
        file: "notula-rapat-2026-02.md",
        ukuran: "38.7 KB",
        tanggal: "01-04-2026",
      },
      {
        file: "notula-rapat-2026-03.md",
        ukuran: "52.1 KB",
        tanggal: "01-07-2026",
      },
      {
        file: "notula-rapat-2026-04.md",
        ukuran: "41.8 KB",
        tanggal: "01-10-2026",
      },
    ],
    created_at: "2026-12-31T09:00:00Z",
    updated_at: "2026-12-31T09:00:00Z",
  },
];

/* ========================= HELPER FUNCTIONS ========================= */

/** Ambil laporan periodik berdasarkan tipe periode */
export function getReportByPeriod(
  periodType: PeriodType
): PeriodicReport | undefined {
  return MOCK_PERIODIC_REPORTS.find((r) => r.period_type === periodType);
}

/** Ambil semua laporan periodik */
export function getAllPeriodicReports(): PeriodicReport[] {
  return [...MOCK_PERIODIC_REPORTS];
}

/** Ambil dokumen berdasarkan ID */
export function getDocumentById(id: string): DocumentItem | undefined {
  return MOCK_DOCUMENTS.find((d) => d.id === id);
}

/** Label bahasa Indonesia untuk tipe periode */
export const PERIOD_LABELS: Record<PeriodType, string> = {
  DAILY: "Harian",
  WEEKLY: "Mingguan",
  MONTHLY: "Bulanan",
  QUARTERLY: "Triwulan",
  YEARLY: "Tahunan",
};

/** Label bahasa Indonesia untuk status laporan */
export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  DRAFT: "Draft",
  FINAL: "Final",
};

/** Label bahasa Indonesia untuk status action item */
export const ACTION_STATUS_LABELS: Record<ActionStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "Diproses",
  DONE: "Selesai",
  CANCELLED: "Dibatalkan",
};

/** Label bahasa Indonesia untuk tingkat keparahan */
export const SEVERITY_LABELS: Record<Severity, string> = {
  LOW: "Rendah",
  MEDIUM: "Sedang",
  HIGH: "Tinggi",
};

/** Label bahasa Indonesia untuk status dokumen */
export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  QUEUED: "Antrean",
  PARSING: "Mem-paring",
  ANALYZING: "Menganalisis",
  COMPLETED: "Selesai",
  FAILED: "Gagal",
};
