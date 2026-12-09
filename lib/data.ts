/**
 * Semua konten web ada di file ini.
 * Ganti peran anggota, foto, dan gambar layar di sini saja.
 */

export const TEAM_NAME = "Kelompok 4";
export const TEAM_ORIGIN = "Pendidikan Teknik Informatika · Fakultas Teknik · Universitas Negeri Malang";

export type Member = {
  name: string;
  nim: string;
  role: string; // role di proyek KONSEPIN (Tabel 1.3 laporan)
  color: string; // warna aksen kartu
  tint: string; // warna latar section saat kartu ini di depan
  photo?: string; // contoh: "/tim/nabigh.jpg" (taruh file di folder public/tim, rasio 4:5, mis. 800x1000)
};

export const members: Member[] = [
  { name: "Nabigh Nailur Ridho", nim: "240533608084", role: "UI Designer", color: "#ff6b57", tint: "#ffe3dc", photo: "/tim/nabigh.jpg" },
  { name: "Nazwa Hilmia Zida", nim: "240533604545", role: "UX Researcher", color: "#22c3a4", tint: "#d6f5ee", photo: "/tim/nazwa.jpg" },
  { name: "Paul Fajar Sabatino", nim: "240533609596", role: "UX Designer", color: "#ffc23d", tint: "#fff0c9", photo: "/tim/paul.jpg" },
  { name: "Yemima Natasha Henna", nim: "240533607246", role: "UX Researcher", color: "#8b77ff", tint: "#e7e2ff", photo: "/tim/yemima.jpg" },
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  status: "selesai" | "segera";
  color: string;
  tags: string[];
  thumbs?: string[];
  paper?: string; // link Google Drive paper/laporan proyek
};

export const projects: Project[] = [
  {
    slug: "wisata",
    title: "LENGANG",
    kicker: "Wisata Government · Proposal UI/UX Industri",
    summary:
      "Layanan informasi keramaian wisata alam dari pemerintah daerah untuk Kota Batu dan Kabupaten Malang, supaya wisatawan rentan bisa memilih waktu dan tempat yang lebih tenang.",
    status: "selesai",
    color: "#24563f",
    tags: ["Figma", "Design Thinking", "Tourism Crowd Intelligence"],
    thumbs: ["/lengang/01-beranda.jpg", "/lengang/02-detail-destinasi.jpg", "/lengang/03-rencana-b.jpg"],
    paper: "https://drive.google.com/file/d/1SOJtWb0rO2K9gvuRUfVB4Jj9_EkTXfP2/view?usp=sharing",
  },
  {
    slug: "pendidikan",
    title: "KONSEPIN",
    kicker: "Pendidikan · Laporan UI/UX Design",
    summary:
      "Aplikasi mobile yang membantu mahasiswa DKV mengubah referensi menjadi konsep desain: kumpulkan referensi, rakit dan pilih konsep, catat revisi dosen, sampai jadi portofolio.",
    status: "selesai",
    color: "#2e2a6b",
    tags: ["Figma", "Design Thinking", "Aplikasi mobile", "AI sebagai asisten"],
    thumbs: ["/konsepin/10-papan-konsep.jpg", "/konsepin/04-beranda.jpg", "/konsepin/12-bandingkan-sketsa.jpg"],
    paper: "https://drive.google.com/file/d/1AFjgjxznI5agm5ov55s2RZ08S06hiSI7/view?usp=sharing",
  },
];

/* ------------------------------------------------------------------ */
/* LENGANG                                                             */
/* ------------------------------------------------------------------ */

export const LENGANG = {
  fullTitle:
    "Perancangan Layanan Informasi LENGANG Berbasis Tourism Crowd Intelligence untuk Keramaian dan Alternatif Destinasi Wisata Alam bagi Wisatawan Rentan di Kota Batu dan Kabupaten Malang",
  figmaFile: "https://www.figma.com/design/6VF9F3FwooXDK0563AEKTX/LENGANG?node-id=0-1",
  protoWisatawan:
    "https://www.figma.com/proto/6VF9F3FwooXDK0563AEKTX/LENGANG?node-id=3-2&starting-point-node-id=3-2&scaling=contain",
  protoPemda:
    "https://www.figma.com/proto/6VF9F3FwooXDK0563AEKTX/LENGANG?node-id=20-2&starting-point-node-id=20-2&scaling=contain",
};

export const lengangProblems = [
  { title: "Tidak menjawab “ramai atau tidak?”", body: "Layanan wisata yang ada menampilkan tiket, lokasi, dan kuliner, tapi bukan kepadatan per destinasi." },
  { title: "Tidak ada rencana cadangan", body: "Saat sudah terlanjur berangkat, wisatawan tidak punya info cepat soal alternatif sejenis yang lebih sepi." },
  { title: "Wisatawan rentan paling terdampak", body: "Lansia, keluarga dengan balita, ibu hamil, penyandang disabilitas, dan yang sensitif keramaian." },
  { title: "Pemerintah tidak melihat sebaran", body: "Data kunjungan umumnya tahunan, tidak menunjukkan titik mana yang padat dan jam berapa." },
];

export const lengangStats = [
  { value: "10,8 jt", label: "kunjungan Kota Batu 2024 (data sementara)" },
  { value: "5 jt", label: "wisatawan Kabupaten Malang 2025 (BPS)" },
  { value: "21", label: "layar high-fidelity di Figma" },
  { value: "12", label: "fitur, didukung 4 modul AI" },
];

export const lengangStatus = [
  { label: "Lengang", color: "#d8eedf", ink: "#1f5b3c" },
  { label: "Sedang", color: "#fbefc4", ink: "#7a5a00" },
  { label: "Ramai", color: "#fde0cf", ink: "#9a3f12" },
  { label: "Padat", color: "#f9d5d5", ink: "#9b1c24" },
  { label: "Belum ada info", color: "#ececec", ink: "#4a4a4a" },
];

export const lengangAI = [
  { name: "Crowd Prediction", body: "Memprediksi kepadatan destinasi dan titik kawasan berdasarkan hari, jam, musim, event, dan histori.", example: "Area air terjun Coban Rondo diperkirakan padat pukul 10.00–13.00" },
  { name: "Hotspot Detection", body: "Menemukan titik yang konsisten jadi pusat konsentrasi, bukan ramai sesaat.", example: "Area air terjun dan area parkir Coban Rondo adalah hotspot tetap" },
  { name: "Pattern Detection", body: "Mengaitkan waktu, hari, cuaca, atau event dengan pergerakan pengunjung.", example: "Sabtu–Minggu cuaca cerah → padat 10.00–13.00" },
  { name: "Recommendation", body: "Alternatif lebih sepi untuk wisatawan, dan usulan pengelolaan untuk pemerintah.", example: "Sama-sama air terjun, diperkirakan lebih sepi" },
];

export const lengangFeatures = [
  "Profil Kenyamanan",
  "Status Keramaian per destinasi & per titik",
  "Prakiraan Jam Sepi",
  "Peta Keramaian",
  "Rencana B",
  "Pantau Destinasi",
  "Lapor Kondisi",
  "Pengumuman Resmi",
  "Ringkasan Kepadatan & Tabel Hotspot",
  "Panel Pola Terdeteksi",
  "Panel Rekomendasi Pengelolaan",
  "Panel Pengelola",
];

export const lengangSteps = [
  { name: "Empathize", body: "Data kunjungan, penelitian daya dukung, berita libur panjang, dan telaah aplikasi sejenis." },
  { name: "Define", body: "Masalah inti dipecah jadi 4 akar masalah dan 3 pertanyaan desain." },
  { name: "Ideate", body: "12 fitur dan 4 modul AI, dipetakan ke tiap pertanyaan desain." },
  { name: "Prototype", body: "Mockup high-fidelity jadi prototipe interaktif Figma dengan 2 alur." },
  { name: "Test", body: "Penelusuran skenario, evaluasi heuristik, dan pemeriksaan WCAG 2.2 AA." },
];

export type Screen = {
  title: string;
  note: string;
  image?: string;
};

export type ScreenGroup = {
  id: string;
  label: string;
  accent: string;
  tint?: string; // warna penanda layar aktif di daftar (default hijau muda)
  proto?: string;
  screens: Screen[];
};

/**
 * Layar dari file Figma LENGANG (halaman "Layar penuh (statis)").
 * Untuk menambah layar: ekspor frame dari Figma ke public/lengang/, lalu tambahkan di sini.
 * Layar panjang bisa digulir di dalam bingkai HP.
 */
export const lengangGroups: ScreenGroup[] = [
  {
    id: "awal",
    label: "Alur awal",
    accent: "#2f6b4f",
    proto: LENGANG.protoWisatawan,
    screens: [
      { title: "Splash", note: "Layar pembuka LENGANG, layanan informasi wisata Pemda.", image: "/lengang/00-splash.jpg" },
      { title: "Pengenalan 1", note: "Layar pengenalan pertama dari tiga: apa itu LENGANG.", image: "/lengang/0a-pengenalan-1.jpg" },
      { title: "Pengenalan 2", note: "Layar pengenalan kedua dari tiga.", image: "/lengang/0b-pengenalan-2.jpg" },
      { title: "Pengenalan 3", note: "Layar pengenalan ketiga sebelum masuk akun.", image: "/lengang/0c-pengenalan-3.jpg" },
      { title: "Masuk (login dummy)", note: "Masuk akun atau lanjut sebagai tamu. Akun contoh sudah terisi untuk prototipe.", image: "/lengang/0d-masuk.jpg" },
      { title: "Atur Profil Kenyamanan", note: "Opsional: kebutuhan rombongan diisi sekali untuk menyaring rekomendasi.", image: "/lengang/0e-atur-profil.jpg" },
      { title: "Izin Lokasi Anonim", note: "Opsional: berbagi lokasi hanya di dalam kawasan wisata, tanpa identitas.", image: "/lengang/0f-izin-lokasi.jpg" },
    ],
  },
  {
    id: "wisatawan",
    label: "Aplikasi wisatawan",
    accent: "#24563f",
    proto: LENGANG.protoWisatawan,
    screens: [
      { title: "Beranda", note: "Pencarian, filter coban/sumber/camping, info resmi Dinas, dan destinasi yang sedang lengang.", image: "/lengang/01-beranda.jpg" },
      { title: "Detail Destinasi (Padat)", note: "Kondisi sekarang dengan label sumber, keramaian per titik kawasan, prakiraan jam sepi, dan akses jalur.", image: "/lengang/02-detail-destinasi.jpg" },
      { title: "Rencana B", note: "Alternatif sejenis yang lebih sepi, lengkap dengan alasan dari AI.", image: "/lengang/03-rencana-b.jpg" },
      { title: "Peta Keramaian", note: "Pin berstatus di peta, bisa dialihkan ke tampilan daftar.", image: "/lengang/04-peta-keramaian.jpg" },
      { title: "Pantau", note: "Kabar otomatis saat destinasi pilihan diperkirakan lengang.", image: "/lengang/05-pantau.jpg" },
      { title: "Pantau (kosong)", note: "Tampilan saat belum ada destinasi yang dipantau.", image: "/lengang/05b-pantau-kosong.jpg" },
      { title: "Profil", note: "Profil Kenyamanan, pengaturan lokasi anonim, dan pintu masuk petugas Pemda (demo).", image: "/lengang/06-profil.jpg" },
      { title: "Kondisi Data", note: "Variasi tampilan saat data lengkap, kurang, atau belum ada info.", image: "/lengang/07-kondisi-data.jpg" },
      { title: "Laporkan Kondisi", note: "Pengunjung melaporkan keramaian di lokasi, dikirim tanpa nama.", image: "/lengang/08-laporkan-kondisi.jpg" },
      { title: "Pengumuman Resmi", note: "Imbauan dari Dinas Pariwisata dengan label Info resmi, diarahkan ke Rencana B.", image: "/lengang/09-pengumuman-resmi.jpg" },
    ],
  },
  {
    id: "pemda",
    label: "Pemerintah daerah",
    accent: "#1b3a2d",
    proto: LENGANG.protoPemda,
    screens: [
      { title: "Masuk Petugas", note: "Akses untuk Dinas Pariwisata dan pengelola destinasi.", image: "/lengang/g0-masuk-petugas.jpg" },
      { title: "Ringkasan & Hotspot", note: "Jumlah titik per status, dan tabel hotspot yang paling sering padat.", image: "/lengang/g1-ringkasan-hotspot.jpg" },
      { title: "Detail Hotspot (AI)", note: "Prediksi per jam, pola terdeteksi, dan usulan pengelolaan berlabel Usulan AI.", image: "/lengang/g2-detail-hotspot.jpg" },
      { title: "Panel Pengelola", note: "Pengelola memperbarui status dengan satu ketukan, menggantikan perkiraan AI.", image: "/lengang/g3-panel-pengelola.jpg" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* KONSEPIN (Pendidikan)                                                */
/* Sumber: Laporan UI/UX Design KONSEPIN, Kelompok 4, Desember 2026.    */
/* ------------------------------------------------------------------ */

export const KONSEPIN = {
  tagline: "Bikin konsep jadi gampang",
  fullTitle:
    "Perancangan Aplikasi Mobile “KONSEPIN” untuk Membantu Mahasiswa Desain Komunikasi Visual Mengubah Referensi Menjadi Konsep Desain",
  figmaFile: "https://www.figma.com/design/Q66QXvCBWbKDJKwLOVTkIi",
  proto:
    "https://www.figma.com/proto/Q66QXvCBWbKDJKwLOVTkIi/KONSEPIN?node-id=7-845&starting-point-node-id=7%3A845&scaling=scale-down",
  coral: "#ff5a36",
  indigo: "#2e2a6b",
  ai: "#8b6cff",
};

export const konsepinStats = [
  { value: "4", label: "mahasiswa DKV diwawancarai" },
  { value: "22", label: "layar mockup high-fidelity" },
  { value: "100%", label: "task success rate (3 partisipan)" },
  { value: "7,0 / 7", label: "rata-rata Single Ease Question" },
];

export const konsepinProblems = [
  { title: "Tahap konsep paling berat", body: "Tiga dari empat narasumber kesulitan menggabungkan brief dengan referensi dan memilih satu konsep dari beberapa sketsa." },
  { title: "Referensi berserakan", body: "Tersimpan sebagai like di media sosial, tautan di spreadsheet, dokumen, atau tab browser, lalu sulit ditemukan lagi." },
  { title: "Feedback dosen tidak tercatat", body: "Masukan saat asistensi disampaikan lisan dan hanya diingat. Rekaman suara pun terlewat kalau lupa dinyalakan." },
  { title: "Portofolio tertinggal", body: "Karya tersimpan di folder, tapi jarang diolah jadi portofolio karena menyusunnya memakan waktu." },
];

export const konsepinHMW = [
  "Bagaimana kita dapat membantu mahasiswa DKV mengumpulkan referensi dari banyak platform ke satu tempat dengan cepat?",
  "Bagaimana kita dapat membantu mereka merakit referensi dan brief menjadi konsep, lalu memilih konsep terbaik?",
  "Bagaimana kita dapat membuat feedback dosen dan progres karya tercatat tanpa terasa ribet?",
];

export const konsepinAI = [
  { name: "Brief ke Keyword", body: "AI membaca brief, lalu memberi kata kunci untuk mencari referensi.", example: "minimalis · warm tone · kopi lokal · logogram" },
  { name: "Tag Otomatis Referensi", body: "Setiap referensi diberi label warna dominan, gaya, dan mood supaya bisa dicari lagi.", example: "warm tone · serif · earthy" },
  { name: "Pertanyaan Pemantik", body: "AI memberi pertanyaan, bukan jawaban, saat pengguna macet di tahap konsep.", example: "Apa yang ingin dirasakan orang waktu lihat logo ini?" },
  { name: "Transkrip Asistensi", body: "Rekaman asistensi diubah jadi checklist revisi yang bisa diedit sebelum disimpan.", example: "Sederhanakan logogram, kurangi garis kecil" },
];

export const konsepinFeatures = [
  { name: "Simpan Referensi Cepat", level: "Must" },
  { name: "Tag Otomatis Referensi (AI)", level: "Must" },
  { name: "Papan Konsep", level: "Must" },
  { name: "Brief ke Keyword (AI)", level: "Must" },
  { name: "Bandingkan Sketsa", level: "Must" },
  { name: "Pertanyaan Pemantik (AI)", level: "Should" },
  { name: "Minta Pendapat lewat WhatsApp", level: "Should" },
  { name: "Catatan Asistensi + Transkrip (AI)", level: "Should" },
  { name: "Riwayat Progres", level: "Should" },
  { name: "Portofolio Otomatis", level: "Could" },
  { name: "Pengingat Deadline", level: "Could" },
];

export const konsepinColors = [
  { name: "Primer · coral", hex: "#FF5A36", use: "Tombol utama, tab navigasi aktif", dark: true },
  { name: "Sekunder · indigo", hex: "#2E2A6B", use: "Kartu utama, tab aktif, tombol sekunder", dark: true },
  { name: "Aksen AI · ungu", hex: "#8B6CFF", use: "Hanya untuk elemen yang melibatkan AI", dark: true },
  { name: "Aksen · kuning", hex: "#FFD23F", use: "Badge deadline dekat, latar brief", dark: false },
  { name: "Sukses", hex: "#2BA36B", use: "Selesai atau terpilih", dark: true },
  { name: "Latar", hex: "#FAF7F2", use: "Latar layar", dark: false },
];

export const konsepinTesting = {
  intro:
    "Usability testing dilakukan pada prototype Figma oleh tiga mahasiswa DKV lewat ponsel masing-masing, dengan empat tugas yang diturunkan dari How Might We.",
  tasks: [
    "Simpan satu referensi dari Pinterest ke tugas “Redesign Logo Kopi Senja”.",
    "Buka Papan Konsep, lalu buka Pertanyaan Pemantik.",
    "Bandingkan dua sketsa, lalu pilih satu konsep.",
    "Rekam asistensi dan simpan checklist revisi hasil transkrip.",
  ],
  results: [
    { value: "100%", label: "Task success rate", note: "Ketiga partisipan menyelesaikan keempat tugas." },
    { value: "7,0", label: "SEQ (skala 1–7)", note: "Nilai tertinggi pada semua tugas." },
    { value: "66,7", label: "Skor SUS", note: "Sedikit di bawah batas 68." },
  ],
  caveat:
    "Skor SUS perlu dibaca hati-hati: dua partisipan memberi nilai 5 pada kesepuluh pernyataan, termasuk yang negatif, sehingga skornya jatuh ke 50 walau semua tugas berhasil. Skor dicatat apa adanya sebagai keterbatasan pengujian, dan kesimpulan kemudahan penggunaan terutama didasarkan pada task success rate dan SEQ.",
  iteration:
    "Tidak ada partisipan yang menemukan bagian membingungkan atau mengusulkan perubahan, sehingga desain tidak diubah. Pengujian berikutnya disarankan melibatkan lebih banyak partisipan.",
};

export const konsepinSteps = [
  { name: "Empathize", body: "User interview dengan empat mahasiswa DKV dan competitive analysis terhadap Pinterest, Milanote, Notion, dan Behance." },
  { name: "Define", body: "Affinity diagram tujuh tema, persona, POV statement, tiga How Might We, dan tiga research question." },
  { name: "Ideate", body: "Prioritas fitur MoSCoW, sitemap, user flow, dan wireframe lima layar kunci." },
  { name: "Prototype", body: "Design system, 22 layar mockup, dan prototype interaktif dari Splash sampai Buat Portofolio." },
  { name: "Test", body: "Usability testing tiga partisipan: task success rate, SEQ, SUS, dan masukan pengguna." },
];

/** Layar dari file Figma KONSEPIN (halaman "3 · UI Design"). */
export const konsepinGroups: ScreenGroup[] = [
  {
    id: "mulai",
    label: "Mulai",
    accent: "#2e2a6b",
    tint: "#e6e4f5",
    proto: KONSEPIN.proto,
    screens: [
      { title: "Splash", note: "Logo, maskot, dan tagline “Bikin konsep jadi gampang”.", image: "/konsepin/01-splash.jpg" },
      { title: "Onboarding 1", note: "Simpan referensi dari TikTok, Instagram, Pinterest, atau Google ke tugasnya.", image: "/konsepin/02a-onboarding-1.jpg" },
      { title: "Onboarding 2", note: "Rakit jadi konsep dibantu AI. AI hanya memberi keyword dan pertanyaan.", image: "/konsepin/02b-onboarding-2.jpg" },
      { title: "Onboarding 3", note: "Catat revisi, simpan tiap versi karya, lalu jadikan portofolio.", image: "/konsepin/02c-onboarding-3.jpg" },
      { title: "Login / Daftar", note: "Masuk dengan Google atau email, lalu isi nama, prodi, dan angkatan.", image: "/konsepin/03-login.jpg" },
      { title: "Beranda", note: "Sapaan, kartu deadline terdekat, dan daftar tugas beserta tahapnya.", image: "/konsepin/04-beranda.jpg" },
      { title: "Buat Tugas Baru", note: "Nama tugas, mata kuliah, deadline, brief, dan tombol AI untuk mencari keyword.", image: "/konsepin/05-buat-tugas.jpg" },
      { title: "Beranda (kosong)", note: "Tampilan saat belum ada tugas, dengan satu ajakan yang jelas.", image: "/konsepin/22a-kosong-beranda.jpg" },
    ],
  },
  {
    id: "referensi",
    label: "Referensi",
    accent: "#ff5a36",
    tint: "#ffe6df",
    proto: KONSEPIN.proto,
    screens: [
      { title: "Detail Tugas · Referensi", note: "Brief, tahap pengerjaan, kartu AI “Keyword dari brief”, dan grid referensi dengan filter tag.", image: "/konsepin/06-referensi.jpg" },
      { title: "Share Sheet", note: "Muncul di atas aplikasi lain: pilih tugas, lihat tag otomatis, lalu simpan.", image: "/konsepin/07-share-sheet.jpg" },
      { title: "Detail Referensi", note: "Sumber, tag AI (warna, gaya, mood), catatan pribadi, dan bagian yang diambil.", image: "/konsepin/08-detail-referensi.jpg" },
      { title: "Cari Referensi", note: "Cari referensi lintas tugas berdasarkan tag.", image: "/konsepin/09-cari-referensi.jpg" },
      { title: "Referensi (kosong)", note: "Tampilan saat tugas belum punya referensi.", image: "/konsepin/22b-kosong-referensi.jpg" },
    ],
  },
  {
    id: "konsep",
    label: "Konsep",
    accent: "#6a4de0",
    tint: "#efeaff",
    proto: KONSEPIN.proto,
    screens: [
      { title: "Papan Konsep", note: "Moodboard per tugas. Brief selalu tersemat di atas agar konsep tidak menyimpang.", image: "/konsepin/10-papan-konsep.jpg" },
      { title: "Pertanyaan Pemantik", note: "Tiga pertanyaan dari AI dengan kolom jawaban singkat. AI hanya bertanya.", image: "/konsepin/11-pertanyaan-pemantik.jpg" },
      { title: "Bandingkan Sketsa", note: "Dua sampai tiga sketsa disandingkan dengan catatan plus-minus dan vote teman.", image: "/konsepin/12-bandingkan-sketsa.jpg" },
      { title: "Minta Pendapat", note: "Pratinjau pesan WhatsApp berisi tautan vote.", image: "/konsepin/13-minta-pendapat.jpg" },
      { title: "Halaman Vote Teman", note: "Halaman web yang bisa dibuka tanpa login dan tanpa memasang aplikasi.", image: "/konsepin/14-vote-teman.jpg" },
    ],
  },
  {
    id: "revisi",
    label: "Revisi & final",
    accent: "#1d1a4a",
    tint: "#fff3c4",
    proto: KONSEPIN.proto,
    screens: [
      { title: "Detail Tugas · Revisi", note: "Tombol rekam asistensi dan daftar sesi sebelumnya.", image: "/konsepin/15-revisi.jpg" },
      { title: "Rekam Asistensi", note: "Status merekam, waktu, dan tombol berhenti.", image: "/konsepin/16-rekam-asistensi.jpg" },
      { title: "Hasil Transkrip", note: "Ringkasan dan checklist revisi dari AI yang bisa diedit sebelum disimpan.", image: "/konsepin/17-hasil-transkrip.jpg" },
      { title: "Detail Tugas · Final", note: "Riwayat versi karya (v1, v2, Final) tersusun otomatis.", image: "/konsepin/18-final.jpg" },
      { title: "Portofolio", note: "Karya yang sudah selesai, siap dijadikan halaman portofolio.", image: "/konsepin/19-portofolio.jpg" },
      { title: "Buat Portofolio", note: "Pilih template, pratinjau proses dari referensi sampai final, lalu bagikan.", image: "/konsepin/20-buat-portofolio.jpg" },
      { title: "Profil", note: "Pengingat deadline dan sakelar untuk tiap fitur AI.", image: "/konsepin/21-profil.jpg" },
    ],
  },
];
