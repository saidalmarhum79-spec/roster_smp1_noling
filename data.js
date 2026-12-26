// Data Master Roster SMP Negeri 1 Noling - Tahun Pelajaran 2026/2027 Semester Ganjil
// Sumber: File Jadwal 2026-2027 (3 Revisi: Revisi 1, Revisi 2, Revisi 3 November 2026)

window.ROSTER_SCHOOL_INFO = {
  pemerintah: "PEMERINTAH KABUPATEN LUWU",
  dinas: "DINAS PENDIDIKAN",
  namaSekolah: "SMP NEGERI 1 NOLING",
  email: "smpn1noling@gmail.com",
  semester: "SEMESTER GANJIL",
  tahunPelajaran: "2026 / 2027",
  kotaTanggal: "Noling, 13 Juli 2026",
  kepalaSekolah: {
    nama: "Arifin Nibebisalira, SE., M.Si",
    nip: "197403122006041014"
  },
  wakilKurikulum: {
    nama: "Suparman, S.Sos., MM",
    nip: "197003022008011016"
  },
  defaultSpreadsheetId: "1oSn_wdWSemy7Ic5iDDI1rcYEziX1Vadm291o7BIFg8k",
  classes: ["VII.1", "VII.2", "VII.3", "VIII.1", "VIII.2", "VIII.3", "IX.1", "IX.2"],
  kurikulum: [
    { jenjang: "Kelas VII & VIII", nama: "Kurikulum Merdeka Belajar", jpPerPekan: 38 },
    { jenjang: "Kelas IX", nama: "Kurikulum 2013", jpPerPekan: 38 }
  ],
  ekstrakurikuler: [
    "Pramuka", "PMR", "Bahasa Inggris", "Tilawatil Qur'an",
    "Seni Tari", "Seni Musik", "Pencak Silat", "Sepak Bola Mini",
    "Volly Ball", "Sepak Takraw", "Bulu Tangkis", "Tennis Meja"
  ],
  pembiasaan: [
    "Menjaga Kebersihan Lingkungan Sekolah",
    "Memberi Salam",
    "Berdo'a Sebelum dan Sesudah Belajar",
    "Sholat Dhuhur Berjamaah"
  ]
};

window.ROSTER_SUBJECTS = {
  A: { code: "A", name: "Pendidikan Agama dan Budi Pekerti", short: "PAI", jp: 2, bg: "#f1f5f9", border: "#94a3b8", text: "#1e293b", pill: "#475569" },
  B: { code: "B", name: "Pend. Pancasila", short: "PPKn", jp: 3, bg: "#fef9c3", border: "#eab308", text: "#713f12", pill: "#ca8a04" },
  C: { code: "C", name: "Bahasa Indonesia", short: "B. Indo", jp: 6, bg: "#dcfce7", border: "#22c55e", text: "#14532d", pill: "#16a34a" },
  D: { code: "D", name: "Bahasa Inggris", short: "B. Ing", jp: 4, bg: "#e0f2fe", border: "#0ea5e9", text: "#0c4a6e", pill: "#0284c7" },
  E: { code: "E", name: "Matematika", short: "MTK", jp: 5, bg: "#ffe4e6", border: "#f43f5e", text: "#881337", pill: "#e11d48" },
  F: { code: "F", name: "IPA Terpadu", short: "IPA", jp: 5, bg: "#d1fae5", border: "#10b981", text: "#064e3b", pill: "#059669" },
  G: { code: "G", name: "IPS Terpadu", short: "IPS", jp: 4, bg: "#dbeafe", border: "#3b82f6", text: "#1e3a8a", pill: "#2563eb" },
  H: { code: "H", name: "Seni Budaya / Prakarya", short: "SBK/Prak", jp: 3, bg: "#ffedd5", border: "#f97316", text: "#7c2d12", pill: "#ea580c" },
  I: { code: "I", name: "PJOK", short: "PJOK", jp: 3, bg: "#cffafe", border: "#06b6d4", text: "#164e63", pill: "#0891b2" },
  J: { code: "J", name: "Informatika", short: "INF", jp: 2, bg: "#f3e8ff", border: "#a855f7", text: "#581c87", pill: "#9333ea" }
};

// Rekap Beban Mengajar (Kolom T - AE)
window.ROSTER_TEACHER_LOADS = [
  { no: 1, nama: "Amir, S.Ag., M.Si", nip: "19720929 200701 1 022", mapelInti: "Pendidikan Agama dan Budi Pekerti", jpInti: 6, kelasInti: "7.1, 7.2", mapelLain: "", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "-", jpTambahan: 0, totalJp: 8 },
  { no: 2, nama: "Herlina Pairi, S.Pd", nip: "19680408 200604 2 009", mapelInti: "PKN", jpInti: 24, kelasInti: "7.1, 7.2, 7.3, 8.1, 8.2, 8.3, 9.1, 9.2", mapelLain: "BK", jpLain: 12, kelasLain: "7.1, 7.2, 7.3", guruWali: 2, tugasTambahan: "Waka Ur. Kesiswaan / Wali Kelas 9.2", jpTambahan: 0, totalJp: 38 },
  { no: 3, nama: "Suparman, S.Sos., MM", nip: "19700302 200801 1 016", mapelInti: "IPS Terpadu", jpInti: 12, kelasInti: "8.3, 9.1, 9.2", mapelLain: "-", jpLain: 8, kelasLain: "9.1, 9.2", guruWali: 2, tugasTambahan: "Waka Ur. Kurikulum", jpTambahan: 12, totalJp: 34 },
  { no: 4, nama: "Drs. Surahbil", nip: "19680807 200801 1 015", mapelInti: "Matematika", jpInti: 15, kelasInti: "8.3, 9.1, 9.2", mapelLain: "PJOK", jpLain: 6, kelasLain: "7.1, 7.2", guruWali: 2, tugasTambahan: "Waka Ur. Sarana Prasarana", jpTambahan: 12, totalJp: 35 },
  { no: 5, nama: "Sapika, S.Pd., M.Si", nip: "19791125 200801 2 012", mapelInti: "Bahasa Indonesia", jpInti: 24, kelasInti: "8.2, 8.3, 9.1, 9.2", mapelLain: "", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "Wali Kelas 8.3", jpTambahan: 2, totalJp: 28 },
  { no: 6, nama: "Sunarti, S.Pd., M.Si", nip: "19681231 200502 2 008", mapelInti: "Matematika", jpInti: 25, kelasInti: "7.1, 7.2, 7.3, 8.1, 8.2", mapelLain: "", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "Wali Kelas 8.1", jpTambahan: 2, totalJp: 29 },
  { no: 7, nama: "Ani Sakunda, S.Si., M.Si", nip: "19711116 200701 2 012", mapelInti: "IPA Terpadu", jpInti: 25, kelasInti: "8.1, 8.2, 8.3, 9.1, 9.2", mapelLain: "PAK", jpLain: 9, kelasLain: "", guruWali: 2, tugasTambahan: "-", jpTambahan: 0, totalJp: 36 },
  { no: 8, nama: "Hadriani, SE", nip: "19750817 200701 2 031", mapelInti: "IPS Terpadu", jpInti: 12, kelasInti: "7.1, 8.1, 8.2", mapelLain: "", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "Kepala Perpustakaan", jpTambahan: 12, totalJp: 26 },
  { no: 9, nama: "Rohani, S.Ag", nip: "19691231 200903 2 007", mapelInti: "Pendidikan Agama dan Budi Pekerti", jpInti: 9, kelasInti: "7.3, 8.1, 8.2, 8.3", mapelLain: "PJOK", jpLain: 6, kelasLain: "9.1, 9.2", guruWali: 2, tugasTambahan: "Wali Kelas 9.1 / BK Kelas IX", jpTambahan: 12, totalJp: 29 },
  { no: 10, nama: "Kardiana, SE", nip: "19740410 201410 2 001", mapelInti: "IPS Terpadu", jpInti: 4, kelasInti: "7.2, 7.3", mapelLain: "PRAKARYA", jpLain: 24, kelasLain: "7.1, 7.2, 7.3, 8.1, 8.2, 8.3, 9.1, 9.2", guruWali: 2, tugasTambahan: "Wali Kelas 8.2", jpTambahan: 2, totalJp: 32 },
  { no: 11, nama: "Marliah Majid, S.Ag", nip: "19740530 201410 2 001", mapelInti: "Pendidikan Agama dan Budi Pekerti", jpInti: 6, kelasInti: "9.1, 9.2", mapelLain: "BK", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "Wali Kelas 9.2 (Rev 1-2)", jpTambahan: 0, totalJp: 8 },
  { no: 12, nama: "Suliati, S.Pd", nip: "-", mapelInti: "Bahasa Inggris", jpInti: 12, kelasInti: "8.3, 9.1, 9.2", mapelLain: "", jpLain: 0, kelasLain: "", guruWali: 2, tugasTambahan: "Kepala Laboratorium", jpTambahan: 12, totalJp: 26 },
  { no: 13, nama: "Febriani Basir Kora', S.Pd", nip: "-", mapelInti: "Bahasa Inggris", jpInti: 20, kelasInti: "7.1, 7.2, 7.3, 8.1, 8.2", mapelLain: "PJOK + PRAMUKA", jpLain: 3, kelasLain: "7.3", guruWali: 2, tugasTambahan: "Wali Kelas 7.3 / BK Kelas VII", jpTambahan: 2, totalJp: 27 },
  { no: 14, nama: "Ushila Usdha Sabil, S.Pd", nip: "-", mapelInti: "IPA Terpadu", jpInti: 15, kelasInti: "7.1, 7.2, 7.3", mapelLain: "INFORMATIKA", jpLain: 14, kelasLain: "7.1, 7.2, 8.1, 8.2, 8.3, 9.1, 9.2", guruWali: 2, tugasTambahan: "Wali Kelas 7.2", jpTambahan: 2, totalJp: 33 },
  { no: 15, nama: "Hikma, S.Pd", nip: "-", mapelInti: "PJOK", jpInti: 9, kelasInti: "8.1, 8.2, 8.3", mapelLain: "INFORMATIKA", jpLain: 2, kelasLain: "7.3", guruWali: 2, tugasTambahan: "BK Kelas VIII", jpTambahan: 12, totalJp: 25 },
  { no: 16, nama: "Jumriati, S.Pd", nip: "-", mapelInti: "Bahasa Indonesia", jpInti: 24, kelasInti: "7.1, 7.2, 7.3, 8.1", mapelLain: "PMR", jpLain: 2, kelasLain: "", guruWali: 2, tugasTambahan: "Wali Kelas 7.1", jpTambahan: 2, totalJp: 30 }
];

// 3 Sheet Revisi Lengkap
window.ROSTER_SHEETS = {
  "REVISI (3) NOVEMBER 2026": {
    sheetName: " REVISI (3) NOVEMBER 2026",
    label: "Revisi (3) November 2026 (Terbaru)",
    teachers: {
      "01": { code: "01", name: "Arifin Nibebisalira, SE., M.Si", declaredJp: 24 },
      "02": { code: "02", name: "Suparman, S.Sos., MM", declaredJp: 12 },
      "03": { code: "03", name: "Herlina Pairi, S.Pd", declaredJp: 24 },
      "04": { code: "04", name: "Drs. Surahbil", declaredJp: 21 },
      "05": { code: "05", name: "Sapika, S.Pd., M.Si", declaredJp: 24 },
      "06": { code: "06", name: "Sunarti, S.Pd., M.Si", declaredJp: 25 },
      "07": { code: "07", name: "Ani Sakunda, S.Si., M.Si", declaredJp: 25 },
      "08": { code: "08", name: "Hadriani, SE", declaredJp: 12 },
      "09": { code: "09", name: "Rohani, S.Ag", declaredJp: 12 },
      "10": { code: "10", name: "Suliati, S.Pd", declaredJp: 24 },
      "11": { code: "11", name: "Kardiana, SE", declaredJp: 18 },
      "12": { code: "12", name: "Ushila Usdha Sabil, S.Pd", declaredJp: 24 },
      "13": { code: "13", name: "Jumriati, S.Pd", declaredJp: 12 },
      "14": { code: "14", name: "Hikma, S.Pd", declaredJp: 15 },
      "15": { code: "15", name: "Febriani Basir Kora', S.Pd", declaredJp: 14 }
    },
    waliKelas: {
      "VII.1": "Jumriati, S.Pd",
      "VII.2": "Ushila Usdha Sabil, S.Pd",
      "VII.3": "Febriani Basir Kora', S.Pd",
      "VIII.1": "Sunarti, S.Pd., M.Si",
      "VIII.2": "Kardiana, SE",
      "VIII.3": "Sapika, S.Pd., M.Si",
      "IX.1": "Rohani, S.Ag",
      "IX.2": "Herlina Pairi, S.Pd"
    },
    guruBK: [
      { kelas: "Kelas VII", nama: "Febriani Basir Kora', S.Pd" },
      { kelas: "Kelas VIII", nama: "Hikma, S.Pd" },
      { kelas: "Kelas IX", nama: "Rohani, S.Ag" }
    ],
    tugasTambahan: [
      { nama: "Suparman, S.Sos., MM", jabatan: "Waka Ur. Kurikulum" },
      { nama: "Herlina Pairi, S.Pd", jabatan: "Waka Ur. Kesiswaan" },
      { nama: "Drs. Surahbil", jabatan: "Waka Ur. Sarana Prasarana" },
      { nama: "Suliati, S.Pd", jabatan: "Kepala Laboratorium" },
      { nama: "Hadriani, SE", jabatan: "Kepala Perpustakaan" }
    ],
    schedule: [
      // SENIN
      { day: "SENIN", time: "07.15-08.10", jam: "", type: "event", label: "UPACARA BENDERA", row: 9 },
      { day: "SENIN", time: "08.10-08.50", jam: "1", type: "class", row: 10, cells: ["E.06", "B.03", "A.09", "H.11", "I.14", "F.07", "H.10", "E.04"] },
      { day: "SENIN", time: "08.50-09.30", jam: "2", type: "class", row: 11, cells: ["E.06", "B.03", "A.09", "H.11", "I.14", "F.07", "H.10", "E.04"] },
      { day: "SENIN", time: "09.30-10.10", jam: "3", type: "class", row: 12, cells: ["E.06", "B.03", "A.09", "H.11", "I.14", "F.07", "H.10", "E.04"] },
      { day: "SENIN", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 13 },
      { day: "SENIN", time: "10.40-11.20", jam: "4", type: "class", row: 14, cells: ["C.13", "E.06", "F.12", "A.09", "B.03", "C.05", "E.04", "F.07"] },
      { day: "SENIN", time: "11.20-12.00", jam: "5", type: "class", row: 15, cells: ["C.13", "E.06", "F.12", "A.09", "B.03", "C.05", "E.04", "F.07"] },
      { day: "SENIN", time: "12.00-12.40", jam: "6", type: "class", row: 16, cells: ["H.11", "E.06", "F.12", "A.09", "B.03", "C.05", "E.04", "F.07"] },
      { day: "SENIN", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 17 },

      // SELASA
      { day: "SELASA", time: "07.30-08.10", jam: "1", type: "class", row: 18, cells: ["H.11", "C.13", "D.15", "J.12", "C.05", "I.14", "D.10", "F.07"] },
      { day: "SELASA", time: "08.10-08.50", jam: "2", type: "class", row: 19, cells: ["H.11", "C.13", "D.15", "B.03", "C.05", "I.14", "D.10", "F.07"] },
      { day: "SELASA", time: "08.50-09.30", jam: "3", type: "class", row: 20, cells: ["F.12", "C.13", "H.11", "B.03", "G.08", "I.14", "C.05", "D.10"] },
      { day: "SELASA", time: "09.30-10.10", jam: "4", type: "class", row: 21, cells: ["F.12", "D.15", "H.11", "B.03", "G.08", "G.02", "C.05", "D.10"] },
      { day: "SELASA", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 22 },
      { day: "SELASA", time: "10.40-11.20", jam: "5", type: "class", row: 23, cells: ["F.12", "D.15", "H.11", "C.13", "A.09", "G.02", "F.07", "B.03"] },
      { day: "SELASA", time: "11.20-12.00", jam: "6", type: "class", row: 24, cells: ["G.08", "H.11", "F.12", "C.13", "A.09", "D.10", "F.07", "B.03"] },
      { day: "SELASA", time: "12.00-12.40", jam: "7", type: "class", row: 25, cells: ["G.08", "H.11", "F.12", "C.13", "A.09", "D.10", "F.07", "B.03"] },
      { day: "SELASA", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 26 },

      // RABU
      { day: "RABU", time: "07.30-08.10", jam: "1", type: "class", row: 27, cells: ["I.04", "G.11", "C.13", "J.12", "C.05", "B.03", "A.09", "D.10"] },
      { day: "RABU", time: "08.10-08.50", jam: "2", type: "class", row: 28, cells: ["I.04", "G.11", "C.13", "I.14", "C.05", "B.03", "A.09", "D.10"] },
      { day: "RABU", time: "08.50-09.30", jam: "3", type: "class", row: 29, cells: ["I.04", "F.12", "G.11", "I.14", "E.06", "B.03", "A.09", "C.05"] },
      { day: "RABU", time: "09.30-10.10", jam: "4", type: "class", row: 30, cells: ["D.15", "F.12", "G.11", "I.14", "E.06", "D.10", "G.02", "C.05"] },
      { day: "RABU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 31 },
      { day: "RABU", time: "10.40-11.20", jam: "5", type: "class", row: 32, cells: ["D.15", "F.12", "B.03", "E.06", "F.07", "D.10", "G.02", "H.10"] },
      { day: "RABU", time: "11.20-12.00", jam: "6", type: "class", row: 33, cells: ["C.13", "D.15", "B.03", "E.06", "F.07", "G.02", "D.10", "H.10"] },
      { day: "RABU", time: "12.00-12.40", jam: "7", type: "class", row: 34, cells: ["C.13", "D.15", "B.03", "E.06", "F.07", "G.02", "D.10", "H.10"] },
      { day: "RABU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 35 },

      // KAMIS
      { day: "KAMIS", time: "07.30-08.10", jam: "1", type: "class", row: 36, cells: ["B.03", "J.12", "I.15", "C.13", "C.05", "H.11", "I.14", "G.02"] },
      { day: "KAMIS", time: "08.10-08.50", jam: "2", type: "class", row: 37, cells: ["B.03", "J.12", "I.15", "C.13", "C.05", "E.04", "I.14", "G.02"] },
      { day: "KAMIS", time: "08.50-09.30", jam: "3", type: "class", row: 38, cells: ["B.03", "G.11", "I.15", "C.13", "E.06", "E.04", "I.14", "C.05"] },
      { day: "KAMIS", time: "09.30-10.10", jam: "4", type: "class", row: 39, cells: ["D.15", "G.11", "J.14", "G.08", "E.06", "E.04", "J.12", "C.05"] },
      { day: "KAMIS", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 40 },
      { day: "KAMIS", time: "10.40-11.20", jam: "5", type: "class", row: 41, cells: ["D.15", "C.13", "J.14", "G.08", "E.06", "A.09", "J.12", "C.05"] },
      { day: "KAMIS", time: "11.20-12.00", jam: "6", type: "class", row: 42, cells: ["F.12", "C.13", "E.06", "F.07", "G.08", "A.09", "C.05", "E.04"] },
      { day: "KAMIS", time: "12.00-12.40", jam: "7", type: "class", row: 43, cells: ["F.12", "C.13", "E.06", "F.07", "G.08", "A.09", "C.05", "E.04"] },
      { day: "KAMIS", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 44 },

      // JUM'AT
      { day: "JUM'AT", time: "07.00-07.30", jam: "", type: "event", label: "SKJ (Senam Kesegaran Jasmani)", row: 45 },
      { day: "JUM'AT", time: "07.30-08.20", jam: "", type: "event", label: "JUM'AT BERSIH", row: 46 },
      { day: "JUM'AT", time: "08.20-08.35", jam: "", type: "break", label: "Istirahat", row: 47 },
      { day: "JUM'AT", time: "08.35-09.15", jam: "1", type: "class", row: 48, cells: ["E.06", "F.12", "C.13", "G.08", "D.15", "H.11", "C.05", "A.09"] },
      { day: "JUM'AT", time: "09.15-09.55", jam: "2", type: "class", row: 49, cells: ["E.06", "F.12", "C.13", "G.08", "D.15", "H.11", "C.05", "A.09"] },
      { day: "JUM'AT", time: "09.55-10.35", jam: "3", type: "class", row: 50, cells: ["C.13", "E.06", "G.11", "D.15", "J.12", "F.07", "G.02", "A.09"] },
      { day: "JUM'AT", time: "10.35-11.15", jam: "4", type: "class", row: 51, cells: ["C.13", "E.06", "G.11", "D.15", "J.12", "F.07", "G.02", "C.05"] },
      { day: "JUM'AT", time: "11.15-13.15", jam: "5-6", type: "event", label: "Agama Kristen", row: 52 },

      // SABTU
      { day: "SABTU", time: "07.30-08.10", jam: "1", type: "class", row: 54, cells: ["A.09", "H.11", "C.13", "F.07", "D.15", "J.12", "B.03", "I.14"] },
      { day: "SABTU", time: "08.10-08.50", jam: "2", type: "class", row: 55, cells: ["A.09", "I.04", "C.13", "F.07", "D.15", "J.12", "B.03", "I.14"] },
      { day: "SABTU", time: "08.50-09.30", jam: "3", type: "class", row: 56, cells: ["A.09", "I.04", "E.06", "F.07", "H.11", "E.04", "B.03", "I.14"] },
      { day: "SABTU", time: "09.30-10.10", jam: "4", type: "class", row: 57, cells: ["G.08", "I.04", "E.06", "D.15", "H.11", "E.04", "F.07", "J.12"] },
      { day: "SABTU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 58 },
      { day: "SABTU", time: "10.40-11.20", jam: "5", type: "class", row: 59, cells: ["G.08", "A.09", "E.06", "D.15", "H.11", "C.05", "F.07", "J.12"] },
      { day: "SABTU", time: "11.20-12.00", jam: "6", type: "class", row: 60, cells: ["J.12", "A.09", "D.15", "E.06", "F.07", "C.05", "E.04", "G.02"] },
      { day: "SABTU", time: "12.00-12.40", jam: "7", type: "class", row: 61, cells: ["J.12", "A.09", "D.15", "E.06", "F.07", "C.05", "E.04", "G.02"] },
      { day: "SABTU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 62 }
    ]
  },

  "JADWAL 2026-2027 REVISI (2)": {
    sheetName: "JADWAL 2026-2027 REVISI (2)",
    label: "Jadwal 2026-2027 Revisi (2)",
    teachers: {
      "01": { code: "01", name: "Arifin Nibebisalira, SE., M.Si", declaredJp: 24 },
      "02": { code: "02", name: "Suparman, S.Sos., MM", declaredJp: 12 },
      "03": { code: "03", name: "Amir, S.Ag., M.Si", declaredJp: 6 },
      "04": { code: "04", name: "Herlina Pairi, S.Pd", declaredJp: 21 },
      "05": { code: "05", name: "Drs. Surahbil", declaredJp: 21 },
      "06": { code: "06", name: "Sapika, S.Pd., M.Si", declaredJp: 24 },
      "07": { code: "07", name: "Sunarti, S.Pd., M.Si", declaredJp: 25 },
      "08": { code: "08", name: "Ani Sakunda, S.Si., M.Si", declaredJp: 25 },
      "09": { code: "09", name: "Hadriani, SE", declaredJp: 12 },
      "10": { code: "10", name: "Rohani, S.Ag", declaredJp: 15 },
      "11": { code: "11", name: "Marliah Majid, S.Ag", declaredJp: 10 },
      "12": { code: "12", name: "Suliati, S.Pd", declaredJp: 24 },
      "13": { code: "13", name: "Kardiana, SE", declaredJp: 18 },
      "14": { code: "14", name: "Ushila Usdha Sabil, S.Pd", declaredJp: 24 },
      "15": { code: "15", name: "Jumriati, S.Pd", declaredJp: 12 },
      "16": { code: "16", name: "Hikma, S.Pd", declaredJp: 15 },
      "17": { code: "17", name: "Febriani Basir Kora', S.Pd", declaredJp: 14 }
    },
    waliKelas: {
      "VII.1": "Jumriati, S.Pd",
      "VII.2": "Ushila Usdha Sabil, S.Pd",
      "VII.3": "Febriani Basir Kora', S.Pd",
      "VIII.1": "Sunarti, S.Pd., M.Si",
      "VIII.2": "Kardiana, SE",
      "VIII.3": "Sapika, S.Pd., M.Si",
      "IX.1": "Rohani, S.Ag",
      "IX.2": "Marliah Majid, S.Ag"
    },
    guruBK: [
      { kelas: "Kelas VII", nama: "Febriani Basir Kora', S.Pd" },
      { kelas: "Kelas VIII", nama: "Hikma, S.Pd" },
      { kelas: "Kelas IX", nama: "Marliah Majid, S.Ag" }
    ],
    tugasTambahan: [
      { nama: "Suparman, S.Sos., MM", jabatan: "Waka Ur. Kurikulum" },
      { nama: "Drs. Surahbil", jabatan: "Waka Ur. Kesiswaan" },
      { nama: "Rohani, S.Ag", jabatan: "Waka Ur. Sarana Prasarana" },
      { nama: "Suliati, S.Pd", jabatan: "Kepala Laboratorium" },
      { nama: "Hadriani, SE", jabatan: "Kepala Perpustakaan" }
    ],
    schedule: [
      { day: "SENIN", time: "07.15-08.10", jam: "", type: "event", label: "UPACARA BENDERA", row: 9 },
      { day: "SENIN", time: "08.10-08.50", jam: "1", type: "class", row: 10, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "08.50-09.30", jam: "2", type: "class", row: 11, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "09.30-10.10", jam: "3", type: "class", row: 12, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 13 },
      { day: "SENIN", time: "10.40-11.20", jam: "4", type: "class", row: 14, cells: ["C.15", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "11.20-12.00", jam: "5", type: "class", row: 15, cells: ["C.15", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "12.00-12.40", jam: "6", type: "class", row: 16, cells: ["", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 17 },

      { day: "SELASA", time: "07.30-08.10", jam: "1", type: "class", row: 18, cells: ["H.13", "C.15", "D.17", "J.14", "C.06", "I.16", "D.12", "F.08"] },
      { day: "SELASA", time: "08.10-08.50", jam: "2", type: "class", row: 19, cells: ["H.13", "C.15", "D.17", "B.04", "C.06", "I.16", "D.12", "F.08"] },
      { day: "SELASA", time: "08.50-09.30", jam: "3", type: "class", row: 20, cells: ["F.14", "C.15", "H.13", "B.04", "G.09", "I.16", "C.06", "D.12"] },
      { day: "SELASA", time: "09.30-10.10", jam: "4", type: "class", row: 21, cells: ["F.14", "D.17", "H.13", "B.04", "G.09", "G.02", "C.06", "D.12"] },
      { day: "SELASA", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 22 },
      { day: "SELASA", time: "10.40-11.20", jam: "5", type: "class", row: 23, cells: ["F.14", "D.17", "H.13", "C.15", "A.10", "G.02", "F.08", "B.04"] },
      { day: "SELASA", time: "11.20-12.00", jam: "6", type: "class", row: 24, cells: ["G.09", "H.13", "F.14", "C.15", "A.10", "D.12", "F.08", "B.04"] },
      { day: "SELASA", time: "12.00-12.40", jam: "7", type: "class", row: 25, cells: ["G.09", "H.13", "F.14", "C.15", "A.10", "D.12", "F.08", "B.04"] },
      { day: "SELASA", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 26 },

      { day: "RABU", time: "07.30-08.10", jam: "1", type: "class", row: 27, cells: ["I.05", "G.13", "C.15", "J.14", "C.06", "B.04", "I.10", "D.12"] },
      { day: "RABU", time: "08.10-08.50", jam: "2", type: "class", row: 28, cells: ["I.05", "G.13", "C.15", "I.16", "C.06", "B.04", "I.10", "D.12"] },
      { day: "RABU", time: "08.50-09.30", jam: "3", type: "class", row: 29, cells: ["I.05", "F.14", "G.13", "I.16", "E.07", "B.04", "I.10", "C.06"] },
      { day: "RABU", time: "09.30-10.10", jam: "4", type: "class", row: 30, cells: ["D.17", "F.14", "G.13", "I.16", "E.07", "D.12", "G.02", "C.06"] },
      { day: "RABU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 31 },
      { day: "RABU", time: "10.40-11.20", jam: "5", type: "class", row: 32, cells: ["D.17", "F.14", "B.04", "E.07", "F.08", "D.12", "G.02", "H.13"] },
      { day: "RABU", time: "11.20-12.00", jam: "6", type: "class", row: 33, cells: ["C.15", "D.17", "B.04", "E.07", "F.08", "G.02", "D.12", "H.13"] },
      { day: "RABU", time: "12.00-12.40", jam: "7", type: "class", row: 34, cells: ["C.15", "D.17", "B.04", "E.07", "F.08", "G.02", "D.12", "H.13"] },
      { day: "RABU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 35 },

      { day: "KAMIS", time: "07.30-08.10", jam: "1", type: "class", row: 36, cells: ["B.04", "J.14", "I.17", "C.15", "G.09", "H.13", "C.06", "G.02"] },
      { day: "KAMIS", time: "08.10-08.50", jam: "2", type: "class", row: 37, cells: ["B.04", "J.14", "I.17", "C.15", "G.09", "E.05", "C.06", "G.02"] },
      { day: "KAMIS", time: "08.50-09.30", jam: "3", type: "class", row: 38, cells: ["B.04", "G.13", "I.17", "C.15", "E.07", "E.05", "J.14", "C.06"] },
      { day: "KAMIS", time: "09.30-10.10", jam: "4", type: "class", row: 39, cells: ["D.17", "G.13", "J.16", "G.09", "E.07", "E.05", "J.14", "C.06"] },
      { day: "KAMIS", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 40 },
      { day: "KAMIS", time: "10.40-11.20", jam: "5", type: "class", row: 41, cells: ["D.17", "C.15", "J.16", "G.09", "E.07", "A.10", "H.12", "C.06"] },
      { day: "KAMIS", time: "11.20-12.00", jam: "6", type: "class", row: 42, cells: ["F.14", "C.15", "E.07", "F.08", "C.06", "A.10", "H.12", "E.05"] },
      { day: "KAMIS", time: "12.00-12.40", jam: "7", type: "class", row: 43, cells: ["F.14", "C.15", "E.07", "F.08", "C.06", "A.10", "H.12", "E.05"] },
      { day: "KAMIS", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 44 },

      { day: "JUM'AT", time: "07.00-07.30", jam: "", type: "event", label: "SKJ (Senam Kesegaran Jasmani)", row: 45 },
      { day: "JUM'AT", time: "07.30-08.20", jam: "", type: "event", label: "JUM'AT BERSIH", row: 46 },
      { day: "JUM'AT", time: "08.20-08.35", jam: "", type: "break", label: "Istirahat", row: 47 },
      { day: "JUM'AT", time: "08.35-09.15", jam: "1", type: "class", row: 48, cells: ["E.07", "F.14", "C.15", "G.09", "D.17", "H.13", "C.06", "A.11"] },
      { day: "JUM'AT", time: "09.15-09.55", jam: "2", type: "class", row: 49, cells: ["E.07", "F.14", "C.15", "G.09", "D.17", "H.13", "C.06", "A.11"] },
      { day: "JUM'AT", time: "09.55-10.35", jam: "3", type: "class", row: 50, cells: ["C.15", "E.07", "G.13", "D.17", "J.14", "F.08", "G.02", "A.11"] },
      { day: "JUM'AT", time: "10.35-11.15", jam: "4", type: "class", row: 51, cells: ["C.15", "E.07", "G.13", "D.17", "J.14", "F.08", "G.02", "C.06"] },
      { day: "JUM'AT", time: "11.15-13.15", jam: "5-6", type: "event", label: "Agama Kristen", row: 52 },

      { day: "SABTU", time: "07.30-08.10", jam: "1", type: "class", row: 54, cells: ["A.03", "H.13", "C.15", "F.08", "D.17", "J.14", "B.04", "I.10"] },
      { day: "SABTU", time: "08.10-08.50", jam: "2", type: "class", row: 55, cells: ["A.03", "I.05", "C.15", "F.08", "D.17", "J.14", "B.04", "I.10"] },
      { day: "SABTU", time: "08.50-09.30", jam: "3", type: "class", row: 56, cells: ["A.03", "I.05", "E.07", "F.08", "H.11", "E.05", "B.04", "I.10"] },
      { day: "SABTU", time: "09.30-10.10", jam: "4", type: "class", row: 57, cells: ["G.09", "I.05", "E.07", "D.17", "H.11", "E.05", "F.08", "J.14"] },
      { day: "SABTU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 58 },
      { day: "SABTU", time: "10.40-11.20", jam: "5", type: "class", row: 59, cells: ["G.09", "A.03", "E.07", "D.17", "H.11", "C.06", "F.08", "J.14"] },
      { day: "SABTU", time: "11.20-12.00", jam: "6", type: "class", row: 60, cells: ["J.14", "A.03", "D.17", "E.07", "F.08", "C.06", "E.05", "G.02"] },
      { day: "SABTU", time: "12.00-12.40", jam: "7", type: "class", row: 61, cells: ["J.14", "A.03", "D.17", "E.07", "F.08", "C.06", "E.05", "G.02"] },
      { day: "SABTU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 62 }
    ]
  },

  "JADWAL 2026-2027 REVISI": {
    sheetName: "JADWAL 2026-2027 REVISI",
    label: "Jadwal 2026-2027 Revisi (1)",
    teachers: {
      "01": { code: "01", name: "Arifin Nibebisalira, SE., M.Si", declaredJp: 24 },
      "02": { code: "02", name: "Suparman, S.Sos., MM", declaredJp: 12 },
      "03": { code: "03", name: "Amir, S.Ag., M.Si", declaredJp: 6 },
      "04": { code: "04", name: "Herlina Pairi, S.Pd", declaredJp: 21 },
      "05": { code: "05", name: "Drs. Surahbil", declaredJp: 21 },
      "06": { code: "06", name: "Sapika, S.Pd., M.Si", declaredJp: 24 },
      "07": { code: "07", name: "Sunarti, S.Pd., M.Si", declaredJp: 25 },
      "08": { code: "08", name: "Ani Sakunda, S.Si., M.Si", declaredJp: 25 },
      "09": { code: "09", name: "Hadriani, SE", declaredJp: 12 },
      "10": { code: "10", name: "Rohani, S.Ag", declaredJp: 15 },
      "11": { code: "11", name: "Marliah Majid, S.Ag", declaredJp: 10 },
      "12": { code: "12", name: "Suliati, S.Pd", declaredJp: 24 },
      "13": { code: "13", name: "Kardiana, SE", declaredJp: 18 },
      "14": { code: "14", name: "Ushila Usdha Sabil, S.Pd", declaredJp: 24 },
      "15": { code: "15", name: "Jumriati, S.Pd", declaredJp: 12 },
      "16": { code: "16", name: "Hikma, S.Pd", declaredJp: 15 },
      "17": { code: "17", name: "Febriani Basir Kora', S.Pd", declaredJp: 14 }
    },
    waliKelas: {
      "VII.1": "Jumriati, S.Pd",
      "VII.2": "Ushila Usdha Sabil, S.Pd",
      "VII.3": "Febriani Basir Kora', S.Pd",
      "VIII.1": "Sunarti, S.Pd., M.Si",
      "VIII.2": "Kardiana, SE",
      "VIII.3": "Sapika, S.Pd., M.Si",
      "IX.1": "Rohani, S.Ag",
      "IX.2": "Marliah Majid, S.Ag"
    },
    guruBK: [
      { kelas: "Kelas VII", nama: "Febriani Basir Kora', S.Pd" },
      { kelas: "Kelas VIII", nama: "Hikma, S.Pd" },
      { kelas: "Kelas IX", nama: "Marliah Majid, S.Ag" }
    ],
    tugasTambahan: [
      { nama: "Suparman, S.Sos., MM", jabatan: "Waka Ur. Kurikulum" },
      { nama: "Drs. Surahbil", jabatan: "Waka Ur. Kesiswaan" },
      { nama: "Rohani, S.Ag", jabatan: "Waka Ur. Sarana Prasarana" },
      { nama: "Suliati, S.Pd", jabatan: "Kepala Laboratorium" },
      { nama: "Hadriani, SE", jabatan: "Kepala Perpustakaan" }
    ],
    schedule: [
      { day: "SENIN", time: "07.15-08.10", jam: "", type: "event", label: "UPACARA BENDERA", row: 9 },
      { day: "SENIN", time: "08.10-08.50", jam: "1", type: "class", row: 10, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "08.50-09.30", jam: "2", type: "class", row: 11, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "09.30-10.10", jam: "3", type: "class", row: 12, cells: ["E.07", "B.04", "A.10", "H.13", "I.16", "F.08", "A.11", "E.05"] },
      { day: "SENIN", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 13 },
      { day: "SENIN", time: "10.40-11.20", jam: "4", type: "class", row: 14, cells: ["C.15", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "11.20-12.00", jam: "5", type: "class", row: 15, cells: ["C.15", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "12.00-12.40", jam: "6", type: "class", row: 16, cells: ["H.13", "E.07", "F.14", "A.10", "B.04", "C.06", "E.05", "F.08"] },
      { day: "SENIN", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 17 },

      { day: "SELASA", time: "07.30-08.10", jam: "1", type: "class", row: 18, cells: ["H.13", "C.15", "D.17", "J.14", "C.06", "I.16", "D.12", "F.08"] },
      { day: "SELASA", time: "08.10-08.50", jam: "2", type: "class", row: 19, cells: ["H.13", "C.15", "D.17", "B.04", "C.06", "I.16", "D.12", "F.08"] },
      { day: "SELASA", time: "08.50-09.30", jam: "3", type: "class", row: 20, cells: ["F.14", "C.15", "H.13", "B.04", "G.09", "I.16", "C.06", "D.12"] },
      { day: "SELASA", time: "09.30-10.10", jam: "4", type: "class", row: 21, cells: ["F.14", "D.17", "H.13", "B.04", "G.09", "G.02", "C.06", "D.12"] },
      { day: "SELASA", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 22 },
      { day: "SELASA", time: "10.40-11.20", jam: "5", type: "class", row: 23, cells: ["F.14", "D.17", "H.13", "C.15", "A.10", "G.02", "F.08", "B.04"] },
      { day: "SELASA", time: "11.20-12.00", jam: "6", type: "class", row: 24, cells: ["G.09", "H.13", "F.14", "C.15", "A.10", "D.12", "F.08", "B.04"] },
      { day: "SELASA", time: "12.00-12.40", jam: "7", type: "class", row: 25, cells: ["G.09", "H.13", "F.14", "C.15", "A.10", "D.12", "F.08", "B.04"] },
      { day: "SELASA", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 26 },

      { day: "RABU", time: "07.30-08.10", jam: "1", type: "class", row: 27, cells: ["I.05", "G.13", "C.15", "J.14", "C.06", "B.04", "I.10", "D.12"] },
      { day: "RABU", time: "08.10-08.50", jam: "2", type: "class", row: 28, cells: ["I.05", "G.13", "C.15", "I.16", "C.06", "B.04", "I.10", "D.12"] },
      { day: "RABU", time: "08.50-09.30", jam: "3", type: "class", row: 29, cells: ["I.05", "F.14", "G.13", "I.16", "E.07", "B.04", "I.10", "C.06"] },
      { day: "RABU", time: "09.30-10.10", jam: "4", type: "class", row: 30, cells: ["D.17", "F.14", "G.13", "I.16", "E.07", "D.12", "G.02", "C.06"] },
      { day: "RABU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 31 },
      { day: "RABU", time: "10.40-11.20", jam: "5", type: "class", row: 32, cells: ["D.17", "F.14", "B.04", "E.07", "F.08", "D.12", "G.02", "H.13"] },
      { day: "RABU", time: "11.20-12.00", jam: "6", type: "class", row: 33, cells: ["C.15", "D.17", "B.04", "E.07", "F.08", "G.02", "D.12", "H.13"] },
      { day: "RABU", time: "12.00-12.40", jam: "7", type: "class", row: 34, cells: ["C.15", "D.17", "B.04", "E.07", "F.08", "G.02", "D.12", "H.13"] },
      { day: "RABU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 35 },

      { day: "KAMIS", time: "07.30-08.10", jam: "1", type: "class", row: 36, cells: ["B.04", "J.14", "I.17", "C.15", "G.09", "H.13", "C.06", "G.02"] },
      { day: "KAMIS", time: "08.10-08.50", jam: "2", type: "class", row: 37, cells: ["B.04", "J.14", "I.17", "C.15", "G.09", "E.05", "C.06", "G.02"] },
      { day: "KAMIS", time: "08.50-09.30", jam: "3", type: "class", row: 38, cells: ["B.04", "G.13", "I.17", "C.15", "E.07", "E.05", "J.14", "C.06"] },
      { day: "KAMIS", time: "09.30-10.10", jam: "4", type: "class", row: 39, cells: ["D.17", "G.13", "J.16", "G.09", "E.07", "E.05", "J.14", "C.06"] },
      { day: "KAMIS", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 40 },
      { day: "KAMIS", time: "10.40-11.20", jam: "5", type: "class", row: 41, cells: ["D.17", "C.15", "J.16", "G.09", "E.07", "A.10", "H.13", "C.06"] },
      { day: "KAMIS", time: "11.20-12.00", jam: "6", type: "class", row: 42, cells: ["F.14", "C.15", "E.07", "F.08", "C.06", "A.10", "H.13", "E.05"] },
      { day: "KAMIS", time: "12.00-12.40", jam: "7", type: "class", row: 43, cells: ["F.14", "C.15", "E.07", "F.08", "C.06", "A.10", "H.13", "E.05"] },
      { day: "KAMIS", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 44 },

      { day: "JUM'AT", time: "07.00-07.30", jam: "", type: "event", label: "SKJ (Senam Kesegaran Jasmani)", row: 45 },
      { day: "JUM'AT", time: "07.30-08.20", jam: "", type: "event", label: "JUM'AT BERSIH", row: 46 },
      { day: "JUM'AT", time: "08.20-08.35", jam: "", type: "break", label: "Istirahat", row: 47 },
      { day: "JUM'AT", time: "08.35-09.15", jam: "1", type: "class", row: 48, cells: ["E.07", "F.14", "C.15", "G.09", "D.17", "H.13", "C.06", "A.11"] },
      { day: "JUM'AT", time: "09.15-09.55", jam: "2", type: "class", row: 49, cells: ["E.07", "F.14", "C.15", "G.09", "D.17", "H.13", "C.06", "A.11"] },
      { day: "JUM'AT", time: "09.55-10.35", jam: "3", type: "class", row: 50, cells: ["C.15", "E.07", "G.13", "D.17", "J.14", "F.08", "G.02", "A.11"] },
      { day: "JUM'AT", time: "10.35-11.15", jam: "4", type: "class", row: 51, cells: ["C.15", "E.07", "G.13", "D.17", "J.14", "F.08", "G.02", "C.06"] },
      { day: "JUM'AT", time: "11.15-13.15", jam: "5-6", type: "event", label: "Agama Kristen", row: 52 },

      { day: "SABTU", time: "07.30-08.10", jam: "1", type: "class", row: 54, cells: ["A.03", "H.13", "C.15", "F.08", "D.17", "J.14", "B.04", "I.10"] },
      { day: "SABTU", time: "08.10-08.50", jam: "2", type: "class", row: 55, cells: ["A.03", "I.05", "C.15", "F.08", "D.17", "J.14", "B.04", "I.10"] },
      { day: "SABTU", time: "08.50-09.30", jam: "3", type: "class", row: 56, cells: ["A.03", "I.05", "E.07", "F.08", "H.13", "E.05", "B.04", "I.10"] },
      { day: "SABTU", time: "09.30-10.10", jam: "4", type: "class", row: 57, cells: ["G.09", "I.05", "E.07", "D.17", "H.13", "E.05", "F.08", "J.14"] },
      { day: "SABTU", time: "10.10-10.40", jam: "", type: "break", label: "Istirahat", row: 58 },
      { day: "SABTU", time: "10.40-11.20", jam: "5", type: "class", row: 59, cells: ["G.09", "A.03", "E.07", "D.17", "", "C.06", "F.08", "J.14"] },
      { day: "SABTU", time: "11.20-12.00", jam: "6", type: "class", row: 60, cells: ["J.14", "A.03", "D.17", "E.07", "F.08", "C.06", "E.05", "G.02"] },
      { day: "SABTU", time: "12.00-12.40", jam: "7", type: "class", row: 61, cells: ["J.14", "A.03", "D.17", "E.07", "F.08", "C.06", "E.05", "G.02"] },
      { day: "SABTU", time: "12.40-13.20", jam: "-", type: "footer", label: "Sholat Dhuhur Berjamaah / Pulang", row: 62 }
    ]
  }
};
