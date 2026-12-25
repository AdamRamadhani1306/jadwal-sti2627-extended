Rebuild aplikasi web "Jadwal Perkuliahan STI Semester 3" (ITEBIS PGRI Dewantara Jombang) di Google AI Studio dengan target deploy ke GitHub lalu Vercel (Vite + React + TypeScript + Tailwind CSS, siap build statis). Pertahankan seluruh data jadwal, dosen, ruangan, SKS, dan keterangan resmi yang ada[cite: 1, 2, 4].

## 1. Identitas, Aset & Palet
- Judul: Jadwal Perkuliahan STI Semester 3 | ITEBIS PGRI Dewantara[cite: 4]
- Institusi: Institut Teknologi dan Bisnis PGRI Dewantara Jombang (TA Gasal 2026/2027, Angkatan 2025)[cite: 4]
- Aset: `logo-sti.jpeg` (logo utama) dan `favicon.ico` (pasang di `<link rel="icon">` dan taruh di `public/`)[cite: 3, 4, 5].
- Visual: Dark futuristic glassmorphism (`#020617`, `#5b8cff`, `#3730a3`, `#6d28d9`), font `Orbitron` & `Exo 2`[cite: 1, 4].

## 2. Fitur Jadwal Lama (Wajib Dipertahankan)
- Class Switcher: Kelas A (4 hari, 8 matkul, 7 dosen) & Kelas B (3 hari, 8 matkul, 6 dosen), termasuk perubahan aksen latar saat switch[cite: 2, 4].
- Filter hari ("Semua Hari" + per hari sesuai kelas aktif)[cite: 2, 4].
- Highlight hari ini berdasarkan `new Date().getDay()` dengan badge "Hari Ini" (jangan menyembunyikan hari lain secara otomatis saat pertama kali dibuka)[cite: 2].
- Kartu sesi: sesi, rentang waktu, nama matkul + SKS, dosen, ruangan, aksen warna[cite: 1, 4].
- Bagian Keterangan Jadwal (7 poin, termasuk WA `+62 815-4712-0896`) & Footer[cite: 4].

## 3. Fitur Baru yang Wajib Dibangun
1. **Animasi Interaktif (Ringan & Responsif):**
   - Transisi halus saat ganti kelas/filter, *tilt/glow* tipis pada kartu jadwal, dan *micro-interaction* pada tombol (hormati `prefers-reduced-motion`).
   - Pastikan tidak ada elemen yang terjebak `opacity: 0` di mobile.
2. **Banner / Modal Ucapan Tanggal Tertentu:**
   - Dukungan aturan ucapan berbasis tanggal (`MM-DD` atau rentang tanggal), termasuk preset **Selamat Natal (25 Desember)** yang otomatis muncul saat tanggalnya cocok.
   - Sediakan tombol preview/toggle di UI (atau di Mode Admin) agar bisa dicek kapan saja.
3. **Pemberitahuan ETS & EAS:**
   - Komponen *announcement/alert* khusus **ETS** dan **EAS** (bisa difilter per kelas A/B atau "Semua Kelas", tampilkan tanggal/rentang, ruang/catatan, dan status aktif).
4. **Mode Admin (Client-side + Export/Import JSON):**
   - Akses Mode Admin lewat tombol/shortcut dengan PIN/passcode lock sederhana (sertakan info jelas bahwa ini proteksi UI statis, bukan auth server).
   - CRUD **Tugas per Hari** (kelas, hari/tanggal, mata kuliah, judul tugas, deadline, status selesai).
   - CRUD **Pemberitahuan ETS & EAS** (jenis ETS/EAS, kelas, judul, tanggal/periode, catatan, aktif/nonaktif).
   - CRUD **Ucapan Hari Tertentu** (nama event, tanggal/rentang, pesan ucapan, tema aksen).
   - Simpan otomatis ke `localStorage` + fitur **Export JSON**, **Import JSON**, dan **Reset ke Default** agar perubahan mudah di-commit ke GitHub.

## 4. Data Sumber Referensi
Gunakan isi file berikut sebagai sumber data awal (jangan hilangkan matkul, dosen, ruangan, maupun SKS)[cite: 1, 2, 4]:
- HTML: <!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Jadwal Perkuliahan STI Semester 3 | ITEBIS PGRI Dewantara</title>
  <link rel="stylesheet" href="style.css" />
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;800;900&family=Exo+2:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body>

  <!-- Animated background -->
  <div class="bg-grid"></div>
  <div class="bg-orbs">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
  </div>

  <!-- HEADER -->
  <header class="header">
    <div class="header-inner">
      <div class="logo-wrap">
        <img src="logo-sti.jpeg" alt="Logo Sistem Teknologi Informasi" class="logo-img" />
        <div class="logo-text">
          <span class="logo-title">SISTEM</span>
          <span class="logo-sub">Teknologi Informasi</span>
          <span class="logo-inst">ITEBIS PGRI Dewantara Jombang</span>
        </div>
      </div>
      <div class="header-badge">
        <span class="badge-label">TA Gasal</span>
        <span class="badge-year">2026/2027</span>
      </div>
    </div>
  </header>

  <!-- HERO SECTION -->
  <section class="hero">
    <div class="hero-content">
      <p class="hero-tag">Prodi Sistem &amp; Teknologi Informasi · Semester 3</p>
      <h1 class="hero-title">Jadwal<br /><span class="gradient-text">Perkuliahan</span></h1>
      <p class="hero-desc" id="hero-desc">Angkatan 2025 · Kelas Reguler A · Semester Gasal 2026/2027</p>
      <div class="hero-pills" id="hero-pills">
        <span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>4 Hari Kuliah</span>
        <span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>8 Mata Kuliah</span>
        <span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>7 Dosen</span>
      </div>
    </div>
    <div class="hero-circuit">
      <svg viewBox="0 0 400 300" class="circuit-svg">
        <g stroke="url(#grad1)" stroke-width="1.5" fill="none" opacity="0.35">
          <line x1="50" y1="50" x2="350" y2="50"/>
          <line x1="350" y1="50" x2="350" y2="250"/>
          <line x1="50" y1="250" x2="350" y2="250"/>
          <line x1="50" y1="50" x2="50" y2="250"/>
          <line x1="200" y1="50" x2="200" y2="150"/>
          <line x1="50" y1="150" x2="350" y2="150"/>
          <line x1="130" y1="50" x2="130" y2="100"/>
          <line x1="270" y1="150" x2="270" y2="250"/>
          <line x1="130" y1="200" x2="130" y2="250"/>
          <line x1="130" y1="100" x2="200" y2="100"/>
          <circle cx="200" cy="150" r="5" fill="url(#grad1)" opacity="0.8"/>
          <circle cx="130" cy="100" r="4" fill="url(#grad1)" opacity="0.8"/>
          <circle cx="270" cy="150" r="4" fill="url(#grad1)" opacity="0.8"/>
          <circle cx="50" cy="150" r="8" fill="none" stroke="url(#grad1)" stroke-width="2" opacity="0.6"/>
          <circle cx="350" cy="150" r="8" fill="none" stroke="url(#grad1)" stroke-width="2" opacity="0.6"/>
          <circle cx="200" cy="50" r="8" fill="none" stroke="url(#grad1)" stroke-width="2" opacity="0.6"/>
          <circle cx="200" cy="250" r="8" fill="none" stroke="url(#grad1)" stroke-width="2" opacity="0.6"/>
        </g>
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#5b8cff"/>
            <stop offset="100%" style="stop-color:#3730a3"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  </section>

  <!-- CLASS SWITCHER -->
  <div class="class-switcher-wrap">
    <div class="class-switcher-inner">
      <span class="switcher-label">Pilih Kelas:</span>
      <div class="class-switcher">
        <button class="class-btn active" data-class="A">Kelas A</button>
        <button class="class-btn" data-class="B">Kelas B</button>
      </div>
    </div>
  </div>

  <!-- FILTER TABS -->
  <div class="filter-bar">
    <div class="filter-inner" id="filter-inner-A">
      <button class="filter-btn active" data-day="all">Semua Hari</button>
      <button class="filter-btn" data-day="senin">Senin</button>
      <button class="filter-btn" data-day="rabu">Rabu</button>
      <button class="filter-btn" data-day="kamis">Kamis</button>
      <button class="filter-btn" data-day="sabtu">Sabtu</button>
    </div>
    <div class="filter-inner" id="filter-inner-B" style="display:none">
      <button class="filter-btn active" data-day="all">Semua Hari</button>
      <button class="filter-btn" data-day="jumat">Jumat</button>
      <button class="filter-btn" data-day="sabtu">Sabtu</button>
      <button class="filter-btn" data-day="minggu">Minggu</button>
    </div>
  </div>

  <!-- ===================== SCHEDULE KELAS A ===================== -->
  <main class="schedule-section" id="schedule-A">

    <!-- SENIN -->
    <div class="day-block" data-day="senin">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#5b8cff,#3730a3)"></span>
          <h2>Senin</h2>
        </div>
        <span class="day-count">2 Mata Kuliah · Sesi 7–12</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S7–9</span><span class="time-range">12.00 – 14.00</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pengantar Akuntansi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Nurianah, S.E., M.A</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>209</span>
          </div>
          <div class="session-bar" style="--color:#5b8cff"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S10–12</span><span class="time-range">14.00 – 16.00</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Perancangan Basis Data <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Arbiati Faizah, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>Lab. Komputer</span>
          </div>
          <div class="session-bar" style="--color:#5b8cff"></div>
        </div>

      </div>
    </div>

    <!-- RABU -->
    <div class="day-block" data-day="rabu">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#7c3aed,#a78bfa)"></span>
          <h2>Rabu</h2>
        </div>
        <span class="day-count">3 Mata Kuliah · Sesi 5–11</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S5–6</span><span class="time-range">10.10 – 11.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Etika Profesi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 2 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Langgeng Pravitno Utomo, SE., MSA</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>209</span>
          </div>
          <div class="session-bar" style="--color:#7c3aed"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S7–9</span><span class="time-range">12.00 – 14.00</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Analisa dan Perancangan Sistem Informasi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Arbiati Faizah, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>209</span>
          </div>
          <div class="session-bar" style="--color:#7c3aed"></div>
        </div>

        <div class="session-card" style="--delay:0.15s">
          <div class="session-time"><span class="sesi-num">S10–11</span><span class="time-range">14.00 – 15.20</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Ke-PGRI-an <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 2 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Irea Arrahima, S.E., MM</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>209</span>
          </div>
          <div class="session-bar" style="--color:#7c3aed"></div>
        </div>

      </div>
    </div>

    <!-- KAMIS -->
    <div class="day-block" data-day="kamis">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#10b981,#059669)"></span>
          <h2>Kamis</h2>
        </div>
        <span class="day-count">1 Mata Kuliah · Sesi 5–6</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S5–6</span><span class="time-range">10.10 – 11.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pancasila <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 2 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Muhammad Amanulloh Mz, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>208</span>
          </div>
          <div class="session-bar" style="--color:#10b981"></div>
        </div>

      </div>
    </div>

    <!-- SABTU -->
    <div class="day-block" data-day="sabtu">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#f59e0b,#ef4444)"></span>
          <h2>Sabtu</h2>
        </div>
        <span class="day-count">2 Mata Kuliah · Sesi 1–6</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S1–3</span><span class="time-range">07.30 – 09.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Jaringan Komputer <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Sugianto, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>207</span>
          </div>
          <div class="session-bar" style="--color:#f59e0b"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S4–6</span><span class="time-range">09.30 – 11.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pemrograman Berorientasi Objek <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Syaiful Imron, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>Lab. Komputer</span>
          </div>
          <div class="session-bar" style="--color:#ef4444"></div>
        </div>

      </div>
    </div>

  </main>

  <!-- ===================== SCHEDULE KELAS B ===================== -->
  <main class="schedule-section" id="schedule-B" style="display:none">

    <!-- JUMAT -->
    <div class="day-block" data-day="jumat">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#3b82f6,#10b981)"></span>
          <h2>Jumat</h2>
        </div>
        <span class="day-count">3 Mata Kuliah · Sesi 1–5</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S1–2</span><span class="time-range">18.00 – 18.50</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Etika Profesi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 2 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Muhammad Amanulloh Mz, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#3b82f6"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S3</span><span class="time-range">18.50 – 19.15</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pancasila <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 1 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Muhammad Amanulloh Mz, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#3b82f6"></div>
        </div>

        <div class="session-card" style="--delay:0.15s">
          <div class="session-time"><span class="sesi-num">S4–5</span><span class="time-range">19.15 – 20.05</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Ke-PGRI-an <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 2 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Irea Arrahima, S.E., MM</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#10b981"></div>
        </div>

      </div>
    </div>

    <!-- SABTU -->
    <div class="day-block" data-day="sabtu">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#f59e0b,#ef4444)"></span>
          <h2>Sabtu</h2>
        </div>
        <span class="day-count">2 Mata Kuliah · Sesi 1–6</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S1–3</span><span class="time-range">18.00 – 19.15</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pengantar Akuntansi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Nurianah, S.E., M.A</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#f59e0b"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S4–6</span><span class="time-range">19.15 – 20.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Analisa dan Perancangan Sistem Informasi <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Arbiati Faizah, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#ef4444"></div>
        </div>

      </div>
    </div>

    <!-- MINGGU -->
    <div class="day-block" data-day="minggu">
      <div class="day-header">
        <div class="day-label">
          <span class="day-dot" style="background: linear-gradient(135deg,#ec4899,#8b5cf6)"></span>
          <h2>Minggu</h2>
        </div>
        <span class="day-count">3 Mata Kuliah · Sesi 1–9</span>
      </div>
      <div class="schedule-grid">

        <div class="session-card" style="--delay:0.05s">
          <div class="session-time"><span class="sesi-num">S1–3</span><span class="time-range">08.00 – 09.30</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Pemrograman Berorientasi Objek <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Syaiful Imron, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>R. Sidang Mnj</span>
          </div>
          <div class="session-bar" style="--color:#ec4899"></div>
        </div>

        <div class="session-card" style="--delay:0.1s">
          <div class="session-time"><span class="sesi-num">S4–6</span><span class="time-range">09.30 – 11.00</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Perancangan Basis Data <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Arbiati Faizah, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>Lab. Komputer</span>
          </div>
          <div class="session-bar" style="--color:#8b5cf6"></div>
        </div>

        <div class="session-card" style="--delay:0.15s">
          <div class="session-time"><span class="sesi-num">S7–9</span><span class="time-range">11.00 – 13.00</span></div>
          <div class="session-info">
            <h3 class="matkul-name">Jaringan Komputer <span style="font-weight:400;color:var(--muted);font-size:0.72rem;">· 3 SKS</span></h3>
            <p class="dosen-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Sugianto, S.Kom, M.Kom</p>
            <span class="room-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>Lab. Komputer</span>
          </div>
          <div class="session-bar" style="--color:#8b5cf6"></div>
        </div>

      </div>
    </div>

  </main>

  <!-- INFO SECTION -->
  <section class="info-section">
    <h2 class="info-title">Keterangan Jadwal</h2>
    <div class="info-grid">
      <div class="info-card">
        <div class="info-icon">📌</div>
        <p>Kelas A merupakan reguler pagi/siang; Kelas B merupakan reguler malam/akhir pekan. Seluruh sesi tatap muka teori Kelas B bertempat di <strong>Ruang Sidang Manajemen</strong>.</p>
      </div>
      <div class="info-card">
        <div class="info-icon">💻</div>
        <p>Perkuliahan praktikum (<strong>Perancangan Basis Data</strong> &amp; <strong>Pemrograman Berorientasi Objek</strong>) dilaksanakan di <strong class="text-online">Lab. Komputer</strong>.</p>
      </div>
      <div class="info-card">
        <div class="info-icon">✅</div>
        <p>Mahasiswa wajib memenuhi persentase kehadiran minimal <strong>75%</strong> untuk dapat mengikuti Ujian Akhir Semester (UAS).</p>
      </div>
      <div class="info-card">
        <div class="info-icon">⏱️</div>
        <p>Toleransi keterlambatan maksimal <strong>15 - 20 menit</strong> dari jadwal perkuliahan yang telah ditetapkan.</p>
      </div>
      <div class="info-card">
        <div class="info-icon">🔔</div>
        <p>Perpindahan jadwal dan penggunaan ruang kelas di luar jadwal wajib melapor ke Sekretariat Program Studi.</p>
      </div>
      <div class="info-card">
        <div class="info-icon">📱</div>
        <p>Perubahan Jadwal Pada Web hubungi WA: <strong>+62 815-4712-0896</strong></p>
      </div>
      <div class="info-card">
        <div class="info-icon">🏛️</div>
        <p>Status Jadwal: <strong>Resmi / Verifikasi</strong> — S1 Sistem dan Teknologi Informasi, ITEBIS PGRI Dewantara Jombang.</p>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-inner">
      <img src="logo-sti.jpeg" alt="Logo STI" class="footer-logo" />
      <div>
        <p class="footer-name">Prodi Sistem Teknologi Informasi</p>
        <p class="footer-inst">Institut Teknologi dan Bisnis PGRI Dewantara Jombang</p>
      </div>
      <p class="footer-copy">© 2026 STI ITEBIS PGRI Dewantara</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>

- CSS: /* ============================================================
   JADWAL STI — ITB PGRI Dewantara
   Color palette from logo: cyan-blue to violet/purple
   ============================================================ */

:root {
  --cyan:    #5b8cff;
  --blue:    #3454d1;
  --violet:  #3730a3;
  --purple:  #6d28d9;
  --dark:    #020617;
  --dark2:   #050914;
  --dark3:   #0b1120;
  --glass:   rgba(255,255,255,0.04);
  --glass2:  rgba(255,255,255,0.07);
  --border:  rgba(255,255,255,0.08);
  --text:    #e2e8f0;
  --muted:   #64748b;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  background: var(--dark);
  color: var(--text);
  font-family: 'Exo 2', sans-serif;
  overflow-x: hidden;
  min-height: 100vh;
}

/* ---- ANIMATED BACKGROUND ---- */
.bg-grid {
  position: fixed; inset: 0; z-index: 0;
  background-image:
    linear-gradient(rgba(91,140,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(91,140,255,0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

.bg-orbs { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }

.orb {
  position: absolute; border-radius: 50%;
  filter: blur(80px); opacity: 0.18;
  animation: orbFloat 10s ease-in-out infinite alternate;
}
.orb-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, var(--cyan), transparent 70%);
  top: -150px; left: -150px;
  animation-duration: 12s;
}
.orb-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, var(--violet), transparent 70%);
  bottom: 10%; right: -100px;
  animation-duration: 9s; animation-delay: -3s;
}
.orb-3 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, var(--purple), transparent 70%);
  top: 40%; left: 30%;
  animation-duration: 15s; animation-delay: -6s;
}

@keyframes orbFloat {
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(40px, 30px) scale(1.1); }
}

/* ---- HEADER ---- */
.header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(5,10,20,0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  padding: 14px 0;
}
.header-inner {
  max-width: 1100px; margin: 0 auto;
  padding: 0 24px;
  display: flex; align-items: center; justify-content: space-between;
}
.logo-wrap { display: flex; align-items: center; gap: 14px; }
.logo-img {
  width: 52px; height: 52px;
  border-radius: 12px;
  object-fit: cover;
  border: 1.5px solid rgba(91,140,255,0.3);
  box-shadow: 0 0 16px rgba(91,140,255,0.2);
}
.logo-text { display: flex; flex-direction: column; line-height: 1.2; }
.logo-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem; font-weight: 800;
  background: linear-gradient(90deg, var(--cyan), var(--violet));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.logo-sub { font-size: 0.72rem; color: var(--muted); letter-spacing: 0.06em; text-transform: uppercase; }
.logo-inst { font-size: 0.65rem; color: rgba(100,116,139,0.7); margin-top: 1px; }

.header-badge {
  display: flex; flex-direction: column; align-items: flex-end;
  background: var(--glass2);
  border: 1px solid var(--border);
  border-radius: 10px; padding: 6px 14px;
}
.badge-label { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); }
.badge-year {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.85rem; font-weight: 700;
  color: var(--cyan);
}

/* ---- HERO ---- */
.hero {
  position: relative; z-index: 1;
  max-width: 1100px; margin: 0 auto;
  padding: 70px 24px 50px;
  display: flex; align-items: center; justify-content: space-between;
  gap: 40px;
}
.hero-content { flex: 1; }
.hero-tag {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em;
  color: var(--cyan); margin-bottom: 18px;
}
.hero-tag::before {
  content: ''; display: inline-block;
  width: 24px; height: 1.5px;
  background: var(--cyan);
}
.hero-title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900; line-height: 1.05;
  margin-bottom: 18px;
  animation: fadeUp 0.8s ease both;
}
.gradient-text {
  background: linear-gradient(135deg, var(--cyan) 0%, var(--violet) 60%, var(--purple) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-desc {
  color: var(--muted); font-size: 0.95rem; margin-bottom: 30px;
  animation: fadeUp 0.8s ease 0.15s both;
}
.hero-pills {
  display: flex; flex-wrap: wrap; gap: 10px;
  animation: fadeUp 0.8s ease 0.25s both;
}
.pill {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 999px;
  font-size: 0.78rem; font-weight: 500;
  background: var(--glass2);
  border: 1px solid var(--border);
  color: var(--text);
  transition: border-color 0.3s, background 0.3s;
}
.pill:hover { border-color: rgba(91,140,255,0.4); background: rgba(91,140,255,0.07); }
.pill svg { width: 14px; height: 14px; color: var(--cyan); }

.hero-circuit {
  flex: 0 0 260px;
  animation: fadeUp 0.8s ease 0.35s both;
  opacity: 0.6;
}
.circuit-svg { width: 100%; max-width: 260px; }

/* ---- FILTER BAR ---- */
.filter-bar {
  position: relative; z-index: 1;
  padding: 0 24px 32px;
}
.filter-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; gap: 10px; flex-wrap: wrap;
}
.filter-btn {
  padding: 9px 22px; border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--glass);
  color: var(--muted);
  font-family: 'Exo 2', sans-serif;
  font-size: 0.85rem; font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}
.filter-btn:hover {
  border-color: rgba(91,140,255,0.4);
  color: var(--cyan);
  background: rgba(91,140,255,0.06);
}
.filter-btn.active {
  background: linear-gradient(135deg, rgba(91,140,255,0.2), rgba(55,48,163,0.2));
  border-color: rgba(91,140,255,0.5);
  color: var(--cyan);
}

/* ---- SCHEDULE SECTION ---- */
.schedule-section {
  position: relative; z-index: 1;
  max-width: 1100px; margin: 0 auto;
  padding: 0 24px 60px;
  display: flex; flex-direction: column; gap: 48px;
}

/* ---- DAY BLOCK ---- */
.day-block {
  animation: fadeUp 0.6s ease both;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.day-block.hidden {
  display: none;
}

.day-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 20px; padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}
.day-label { display: flex; align-items: center; gap: 12px; }
.day-dot {
  width: 12px; height: 12px; border-radius: 50%;
  background: linear-gradient(135deg, var(--cyan), var(--violet));
  box-shadow: 0 0 10px rgba(91,140,255,0.5);
  flex-shrink: 0;
}
.day-header h2 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.5rem; font-weight: 700;
  color: #fff;
}
.day-count {
  font-size: 0.78rem; color: var(--muted);
  background: var(--glass2);
  border: 1px solid var(--border);
  padding: 4px 12px; border-radius: 999px;
}

/* ---- SCHEDULE GRID ---- */
.schedule-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
}

/* ---- SESSION CARD ---- */
.session-card {
  position: relative; overflow: hidden;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px;
  display: flex; align-items: flex-start; gap: 16px;
  cursor: default;
  animation: fadeUp 0.5s ease calc(var(--delay, 0s)) both;
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}
.session-card:hover {
  transform: translateY(-3px);
  border-color: rgba(91,140,255,0.25);
  background: rgba(255,255,255,0.06);
}
.session-card::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 0% 0%, rgba(91,140,255,0.04), transparent 60%);
  pointer-events: none;
}

.session-bar {
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px;
  background: var(--color, var(--cyan));
  border-radius: 3px 0 0 3px;
  box-shadow: 0 0 8px var(--color, var(--cyan));
}

.session-time {
  display: flex; flex-direction: column; align-items: center;
  min-width: 44px;
  padding-left: 6px;
}
.sesi-num {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.65rem; font-weight: 700;
  color: var(--cyan);
  letter-spacing: 0.05em;
  margin-bottom: 4px;
}
.time-range {
  font-size: 0.68rem; color: var(--muted);
  white-space: nowrap; text-align: center;
  line-height: 1.4;
}

.session-info { flex: 1; }
.matkul-name {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.88rem; font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 7px;
  line-height: 1.3;
}
.dosen-name {
  display: flex; align-items: center; gap: 5px;
  font-size: 0.72rem; color: var(--muted);
  margin-bottom: 8px;
}
.dosen-name svg { width: 12px; height: 12px; flex-shrink: 0; }

.room-tag {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 10px; border-radius: 999px;
  background: rgba(91,140,255,0.07);
  border: 1px solid rgba(91,140,255,0.18);
  font-size: 0.68rem; color: var(--cyan);
}
.room-tag svg { width: 11px; height: 11px; }

/* ---- INFO SECTION ---- */
.info-section {
  position: relative; z-index: 1;
  max-width: 1100px; margin: 0 auto;
  padding: 0 24px 70px;
}
.info-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.2rem; font-weight: 700;
  color: #fff; margin-bottom: 24px;
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.info-card {
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  display: flex; flex-direction: column; gap: 10px;
  transition: border-color 0.3s;
}
.info-card:hover { border-color: rgba(55,48,163,0.4); }
.info-icon { font-size: 1.5rem; }
.info-card p { font-size: 0.8rem; color: var(--muted); line-height: 1.6; }
.info-card strong { color: var(--text); }

/* ---- FOOTER ---- */
.footer {
  position: relative; z-index: 1;
  border-top: 1px solid var(--border);
  background: rgba(5,10,20,0.6);
  padding: 28px 24px;
}
.footer-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; align-items: center; gap: 16px;
  flex-wrap: wrap;
}
.footer-logo {
  width: 40px; height: 40px; border-radius: 8px;
  object-fit: cover; border: 1px solid var(--border);
}
.footer-name { font-size: 0.85rem; font-weight: 600; color: var(--text); }
.footer-inst { font-size: 0.72rem; color: var(--muted); }
.footer-copy {
  margin-left: auto;
  font-size: 0.72rem; color: var(--muted);
}

/* ---- ANIMATIONS ---- */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ---- RESPONSIVE ---- */
@media (max-width: 768px) {
  .hero { flex-direction: column; padding: 40px 16px 30px; }
  .hero-circuit { display: none; }
  .schedule-grid { grid-template-columns: 1fr; }
  .header-inner { padding: 0 16px; }
  .hero-title { font-size: 2.2rem; }
  .schedule-section, .info-section, .filter-bar { padding-left: 16px; padding-right: 16px; }
  .footer-copy { margin-left: 0; width: 100%; }
}

@media (max-width: 480px) {
  .logo-inst { display: none; }
  .day-header { flex-direction: column; align-items: flex-start; gap: 8px; }
  .info-grid { grid-template-columns: 1fr; }
}

/* ============================================================
   CLASS SWITCHER — Kelas A / Kelas B
   ============================================================ */

.class-switcher-wrap {
  position: relative; z-index: 1;
  padding: 0 24px 10px;
}
.class-switcher-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; align-items: center; gap: 14px;
}
.switcher-label {
  font-size: 0.8rem; color: var(--muted);
  font-weight: 500; white-space: nowrap;
  text-transform: uppercase; letter-spacing: 0.08em;
}
.class-switcher {
  display: flex;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 4px;
  gap: 4px;
}
.class-btn {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 22px; border-radius: 999px;
  border: none; cursor: pointer;
  font-family: 'Exo 2', sans-serif;
  font-size: 0.85rem; font-weight: 600;
  color: var(--muted);
  background: transparent;
  transition: all 0.25s ease;
  white-space: nowrap;
}
.class-btn:hover {
  color: var(--text);
  background: var(--glass2);
}
.class-btn.active {
  background: linear-gradient(135deg, rgba(91,140,255,0.25), rgba(55,48,163,0.25));
  border: 1px solid rgba(91,140,255,0.45);
  color: #fff;
  box-shadow: 0 0 16px rgba(91,140,255,0.15);
}
.class-btn-icon { font-size: 1rem; }

/* Kelas B accent — orb warna sedikit berbeda */
body.class-b .orb-1 {
  background: radial-gradient(circle, #6d28d9, transparent 70%);
}
body.class-b .orb-2 {
  background: radial-gradient(circle, var(--blue), transparent 70%);
}

@media (max-width: 480px) {
  .class-switcher-wrap { padding-left: 16px; padding-right: 16px; }
  .class-btn { padding: 7px 16px; font-size: 0.8rem; }
  .switcher-label { display: none; }
}

/* ---- INFO CARD ONLINE ---- */
.info-card-online {
  border-color: rgba(0, 212, 255, 0.25);
  background: linear-gradient(135deg, rgba(91,140,255,0.06), rgba(55,48,163,0.06));
  position: relative;
  overflow: hidden;
}
.info-card-online::before {
  content: '';
  position: absolute; top: 0; left: 0;
  width: 3px; height: 100%;
  background: linear-gradient(180deg, var(--cyan), var(--violet));
  border-radius: 3px 0 0 3px;
}
.info-card-online:hover {
  border-color: rgba(91,140,255,0.45);
  box-shadow: 0 0 20px rgba(91,140,255,0.08);
}
.text-online {
  color: var(--cyan);
  font-style: normal;
}

- JS: /* ============================================================
   script.js — Jadwal STI ITB PGRI Dewantara
   v2.0 — with Kelas A / Kelas B switcher
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Data kelas ── */
  const classData = {
    A: {
      desc: 'Angkatan 2025 · Kelas Reguler A · Semester Gasal 2026/2027',
      pills: ['4 Hari Kuliah', '8 Mata Kuliah', '7 Dosen'],
      dayMap: { 1: 'senin', 3: 'rabu', 4: 'kamis', 6: 'sabtu' }
    },
    B: {
      desc: 'Angkatan 2025 · Kelas Reguler B · Semester Gasal 2026/2027',
      pills: ['3 Hari Kuliah', '8 Mata Kuliah', '6 Dosen'],
      dayMap: { 5: 'jumat', 6: 'sabtu', 0: 'minggu' }
    }
  };

  let activeClass = 'A';

  /* ── Class switcher ── */
  const classBtns     = document.querySelectorAll('.class-btn');
  const scheduleA     = document.getElementById('schedule-A');
  const scheduleB     = document.getElementById('schedule-B');
  const filterInnerA  = document.getElementById('filter-inner-A');
  const filterInnerB  = document.getElementById('filter-inner-B');
  const heroDesc      = document.getElementById('hero-desc');

  const pillIcons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  ];

  function switchClass(cls) {
    activeClass = cls;

    // Update buttons
    classBtns.forEach(b => b.classList.toggle('active', b.dataset.class === cls));

    // Toggle schedule & filter visibility
    if (cls === 'A') {
      scheduleA.style.display  = '';
      scheduleB.style.display  = 'none';
      filterInnerA.style.display = '';
      filterInnerB.style.display = 'none';
      document.body.classList.remove('class-b');
    } else {
      scheduleA.style.display  = 'none';
      scheduleB.style.display  = '';
      filterInnerA.style.display = 'none';
      filterInnerB.style.display = '';
      document.body.classList.add('class-b');
    }

    // Update hero desc
    heroDesc.textContent = classData[cls].desc;

    // Update hero pills
    const pillsWrap = document.getElementById('hero-pills');
    pillsWrap.innerHTML = classData[cls].pills
      .map((label, i) => `<span class="pill">${pillIcons[i]}${label}</span>`)
      .join('');

    // Reset filter to "Semua Hari" and show all days
    const activeFilterInner = cls === 'A' ? filterInnerA : filterInnerB;
    const filterBtns = activeFilterInner.querySelectorAll('.filter-btn');
    filterBtns.forEach(b => b.classList.remove('active'));
    filterBtns[0].classList.add('active');

    const activeSchedule = cls === 'A' ? scheduleA : scheduleB;
    activeSchedule.querySelectorAll('.day-block').forEach(block => block.classList.remove('hidden'));

    // Re-run fade-in observer on new cards
    setupObserver(activeSchedule);

    // Re-highlight today for active class
    highlightToday(cls);
  }

  classBtns.forEach(btn => {
    btn.addEventListener('click', () => switchClass(btn.dataset.class));
  });

  /* ── Filter buttons (both sets) ── */
  function setupFilterBtns(filterInner, scheduleEl) {
    const btns   = filterInner.querySelectorAll('.filter-btn');
    const blocks = scheduleEl.querySelectorAll('.day-block');

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.day;
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        blocks.forEach(block => {
          if (target === 'all' || block.dataset.day === target) {
            block.classList.remove('hidden');
          } else {
            block.classList.add('hidden');
          }
        });
      });
    });
  }

  setupFilterBtns(filterInnerA, scheduleA);
  setupFilterBtns(filterInnerB, scheduleB);

  /* ── Intersection Observer: fade-in on scroll ── */
  function setupObserver(container) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    container.querySelectorAll('.session-card, .info-card').forEach(el => {
      el.style.opacity    = '0';
      el.style.transform  = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

  // Init observers for both schedules
  setupObserver(scheduleA);
  setupObserver(scheduleB);

  // Info cards — observer terpisah dengan threshold sangat rendah agar pasti muncul
  const infoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        infoObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -10px 0px' });

  document.querySelectorAll('.info-card').forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    infoObserver.observe(el);
  });

  /* ── Highlight current day ── */
  function highlightToday(cls) {
    // Remove existing badges
    document.querySelectorAll('.today-badge').forEach(b => b.remove());

    const dayMap   = classData[cls].dayMap;
    const today    = new Date().getDay();
    const todayKey = dayMap[today];
    if (!todayKey) return;

    const activeSchedule = cls === 'A' ? scheduleA : scheduleB;
    const activeFilterInner = cls === 'A' ? filterInnerA : filterInnerB;

    // Auto-click matching filter button
    const todayBtn = activeFilterInner.querySelector(`.filter-btn[data-day="${todayKey}"]`);
    if (todayBtn) todayBtn.click();

    // Add badge
    const dayBlock = activeSchedule.querySelector(`.day-block[data-day="${todayKey}"]`);
    if (dayBlock) {
      const h2    = dayBlock.querySelector('h2');
      const badge = document.createElement('span');
      badge.className   = 'today-badge';
      badge.textContent = '📅 Hari Ini';
      badge.style.cssText = `
        display:inline-flex; align-items:center; gap:5px;
        font-family:'Exo 2',sans-serif; font-size:0.7rem; font-weight:600;
        padding:3px 10px; border-radius:999px;
        background:rgba(91,140,255,0.15); border:1px solid rgba(91,140,255,0.4);
        color:#5b8cff; margin-left:12px; vertical-align:middle;
      `;
      h2.appendChild(badge);
    }
  }

  // Initial highlight for Kelas A
  highlightToday('A');

  /* ── Circuit SVG pulse animation ── */
  const circles = document.querySelectorAll('.circuit-svg circle[fill="url(#grad1)"]');
  let pulseDir  = 1;
  let pulseVal  = 0.5;

  setInterval(() => {
    pulseVal += pulseDir * 0.05;
    if (pulseVal >= 1)   pulseDir = -1;
    if (pulseVal <= 0.3) pulseDir = 1;
    circles.forEach(c => c.setAttribute('opacity', pulseVal.toFixed(2)));
  }, 80);

  /* ── Particle effect on card hover ── */
  document.querySelectorAll('.session-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        createParticle(
          rect.left + Math.random() * rect.width,
          rect.top  + Math.random() * rect.height
        );
      }
    });
  });

  function createParticle(x, y) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:fixed; z-index:9999; pointer-events:none;
      width:4px; height:4px; border-radius:50%;
      background:rgba(91,140,255,0.6);
      left:${x}px; top:${y}px;
      transform:translate(-50%,-50%) scale(1);
      transition: all 0.6s ease;
    `;
    document.body.appendChild(p);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const dist  = 30 + Math.random() * 40;
      p.style.transform = `translate(calc(-50% + ${Math.cos(angle)*dist}px), calc(-50% + ${Math.sin(angle)*dist}px)) scale(0)`;
      p.style.opacity   = '0';
    });
    setTimeout(() => p.remove(), 700);
  }

});


## 5. Output yang Diharapkan
- Aplikasi interaktif yang langsung bisa di-preview di AI Studio.
- Struktur folder rapi untuk `git push` ke GitHub dan `vercel.json` / konfigurasi build standar Vite.
- Checklist singkat setelah export: penempatan `logo-sti.jpeg` & `favicon.ico`, cara mengganti PIN admin, dan alur update data via JSON.