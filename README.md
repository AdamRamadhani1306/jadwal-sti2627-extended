# Jadwal Perkuliahan STI Semester 3 | ITEBIS PGRI Dewantara

Aplikasi web jadwal perkuliahan resmi Program Studi **Sistem dan Teknologi Informasi** Semester 3 (TA Gasal 2026/2027, Angkatan 2025) Institut Teknologi dan Bisnis PGRI Dewantara Jombang. Dibangun dengan **Vite + React + TypeScript + Tailwind CSS**, siap build statis untuk **GitHub** dan **Vercel**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```

## Checklist Setelah Export ke GitHub & Vercel

1. **Aset Logo & Favicon**
   - Letakkan logo utama di `public/logo-sti.jpeg` (selama file belum ada, aplikasi menampilkan emblem monogram `STI` otomatis tanpa gambar rusak).
   - Letakkan favicon di `public/favicon.ico` (fallback `public/favicon.svg` sudah tersedia).

2. **Mengganti PIN Mode Admin**
   - PIN default adalah `2026` (proteksi UI statis sisi klien, bukan autentikasi server).
   - Untuk menggantinya, set environment variable `VITE_ADMIN_PIN` di `.env.local` dan di **Vercel → Settings → Environment Variables**, atau ubah fallback di `src/config/admin.ts`.

3. **Alur Update Data via JSON**
   - Buka **Mode Admin** melalui tombol **Admin** di header atau pintasan keyboard `Ctrl+Shift+A` (`Cmd+Shift+A` di macOS).
   - Kelola **Tugas per Hari**, **Pemberitahuan ETS & EAS**, dan **Ucapan Hari Tertentu** (termasuk preset *Selamat Natal* tanggal `12-25`).
   - Perubahan otomatis tersimpan di `localStorage` browser lokal.
   - Agar tampil bagi seluruh pengunjung di Vercel: klik **Export JSON** untuk mengunduh `defaultData.json`, timpa file `src/data/defaultData.json` di repository, lalu `git commit` dan `git push` ke GitHub.

## Struktur Folder Utama

- `public/` — Aset statis (`logo-sti.jpeg`, `favicon.ico`, `favicon.svg`)
- `src/config/admin.ts` — Konfigurasi PIN & key `localStorage`
- `src/data/scheduleData.ts` — Data resmi jadwal Kelas A & B serta 7 keterangan jadwal
- `src/data/defaultData.json` — Sumber data dinamis bawaan (tugas, ETS/EAS, ucapan event)
- `src/lib/storage.ts` — Persistensi `localStorage`, validasi import JSON, dan export JSON
- `src/lib/dateUtils.ts` — Utilitas hari (`new Date().getDay()`) dan pencocokan tanggal `MM-DD`
- `src/components/` — Komponen modular (Header, Hero, SessionCard, ExamAnnouncements, TaskSection, GreetingBanner, AdminModal, InfoSection, Footer, Toast)
- `vercel.json` — Konfigurasi deploy statis Vite di Vercel
