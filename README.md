# Roster Digital — SMP Negeri 1 Noling (2026 / 2027)

Aplikasi web roster (jadwal pelajaran) modern untuk **SMP Negeri 1 Noling, Kabupaten Luwu**, lengkap dengan 3 revisi jadwal bawaan serta **sinkronisasi live/lifetime ke Google Sheets**.

## Fitur Utama
- **3 Revisi Terpasang Langsung**: `REVISI (3) NOVEMBER 2026` (default), `JADWAL 2026-2027 REVISI (2)`, dan `JADWAL 2026-2027 REVISI`.
- **Jam WITA Live & Highlight Jam Pelajaran Aktif**: Otomatis menyorot jam pelajaran yang sedang berlangsung (WITA / UTC+8).
- **6 Tampilan Lengkap**:
  1. **Matriks Lengkap** — Grid Senin–Sabtu × VII.1–IX.2, warna per mapel, pencarian & filter cepat (guru/mapel/hari), klik sel untuk edit.
  2. **Per Kelas** — Jadwal khusus per kelas (`VII.1`–`IX.2`) lengkap dengan Wali Kelas, Guru BK, distribusi JP, dan cetak jadwal kelas.
  3. **Per Guru** — Jadwal mengajar pribadi per guru, total JP aktual, tugas tambahan, dan cetak jadwal guru.
  4. **Jadwal Hari Ini** — Fokus jadwal harian semua kelas dengan indikator jam berjalan.
  5. **Rekap & Cek Bentrok** — Deteksi otomatis jika ada guru yang bentrok mengajar di 2 kelas pada jam yang sama + tabel beban mengajar & NIP.
  6. **Info Sekolah** — Wali Kelas, Tugas Tambahan, Guru BK, Kurikulum, Pembiasaan, & 12 Ekstrakurikuler.
- **Siap Cetak Resmi**: Dilengkapi Kop Surat SMP Negeri 1 Noling & kolom tanda tangan Kepala Sekolah dan Wakil Kurikulum.

## Cara Menghubungkan Lifetime ke Google Sheets (Gratis Selamanya)

### Opsi A — Google Apps Script (2-Arah Read + Write, Direkomendasikan)
1. Buka file roster Anda di Google Drive. Jika masih berformat `.xlsx`, klik **File → Simpan sebagai Google Spreadsheet**.
2. Di Google Spreadsheet tersebut, buka menu **Ekstensi (Extensions) → Apps Script**.
3. Salin seluruh isi file `google-apps-script/Code.gs`, tempel di editor Apps Script, lalu simpan.
4. Klik **Terapkan (Deploy) → Deployment baru → Aplikasi web**:
   - *Jalankan sebagai*: **Saya (Me)**
   - *Yang memiliki akses*: **Siapa saja (Anyone)**
5. Salin **URL Aplikasi Web** yang dihasilkan, buka aplikasi roster ini, klik **⚡ Sinkronisasi Sheets**, tempel URL tersebut, lalu klik **Hubungkan & Sinkronkan**.

### Opsi B — Google Sheets Publik (1-Arah Read-Only)
1. Simpan file sebagai **Google Spreadsheet** (bukan `.xlsx`).
2. Ubah pengaturan **Share → Anyone with the link (Viewer)**.
3. Buka **⚡ Sinkronisasi Sheets → tab Google Sheets Publik**, masukkan URL spreadsheet, lalu klik **Tarik Data**.

## Cara Deploy Gratis Lifetime (Agar Bisa Dibuka dari HP Guru & Siswa)
Karena aplikasi ini berupa HTML/CSS/JS murni (tanpa server backend), Anda bisa langsung meng-upload folder `roster-smpn1-noling` ke:
- **Netlify Drop** (https://app.netlify.com/drop) — cukup drag-and-drop folder ini, langsung dapat link HTTPS gratis!
- **GitHub Pages** atau **Vercel** — gratis selamanya.
