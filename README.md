# NotulaAI

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)

NotulaAI adalah aplikasi web untuk membantu mengelola dokumen notulensi rapat, memantau tindak lanjut, dan melihat ringkasan informasi rapat dalam satu dashboard. Proyek ini menyediakan antarmuka untuk mengurangi pencatatan dan pemantauan yang tersebar, sehingga dokumen, keputusan, dan pekerjaan lanjutan lebih mudah ditinjau.

> **Status proyek:** implementasi saat ini berfokus pada prototipe frontend. Data dokumen dan tindak lanjut menggunakan data contoh; backend, database, serta integrasi AI belum tersedia.

## Fitur Utama

- **Dashboard** untuk melihat ringkasan dokumen, tindak lanjut terbuka/terlambat, tingkat penyelesaian, dan isu.
- **Manajemen dokumen** dengan pencarian dan filter berdasarkan unit serta status, halaman detail, dan aksi hapus atau proses ulang pada antarmuka.
- **Unggah notulensi Markdown** melalui pemilih file atau drag-and-drop, dengan validasi ekstensi dan ukuran, parsing YAML frontmatter, serta pemeriksaan duplikat berbasis SHA-256.
- **Pemantauan tindak lanjut** dengan filter status, PIC, dan tenggat, serta kontrol perubahan status pada antarmuka.
- **Halaman laporan** dengan navigasi bagian laporan dan opsi untuk menyertakan lampiran.
- **Antarmuka responsif** dengan navigasi, pilihan tema terang/gelap, profil pengguna, dan notifikasi toast.

## Teknologi yang Digunakan

- **Bahasa:** TypeScript
- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Ikon:** Lucide React
- **Markdown:** React Markdown dan Remark GFM
- **Linting:** ESLint
- **Penyimpanan data:** belum menggunakan database; data utama yang ditampilkan masih berupa mock data

## Prasyarat

- Node.js **20.9.0 atau lebih baru**
- npm (disertakan bersama Node.js)
- Git

## Menjalankan di Lokal

1. Clone repositori:

   ```bash
   git clone https://github.com/dindayulianita/notula-ai.git
   ```

2. Masuk ke direktori proyek:

   ```bash
   cd notula-ai
   ```

3. Pasang dependensi:

   ```bash
   npm ci
   ```

4. Jalankan server development:

   ```bash
   npm run dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000) di browser.

Saat ini proyek tidak memerlukan file `.env` untuk dijalankan secara lokal.

### Perintah lain

```bash
npm run lint    # Menjalankan ESLint
npm run build   # Membuat build produksi
npm run start   # Menjalankan build produksi
```

Jalankan `npm run build` sebelum `npm run start`.

## Struktur Folder

```text
notula-ai/
├── app/
│   ├── action-items/       # Halaman tindak lanjut
│   ├── components/         # Komponen bersama, navigasi, tema, dan notifikasi
│   ├── documents/          # Daftar dan detail dokumen
│   ├── reports/            # Halaman laporan
│   ├── upload/             # Halaman unggah notulensi
│   ├── layout.tsx          # Layout dan provider aplikasi
│   └── page.tsx            # Dashboard
├── lib/
│   └── mock-data.ts        # Data contoh untuk prototipe
├── public/                 # Aset statis
├── types/                  # Definisi tipe TypeScript
├── package.json
└── README.md
```
