export interface StudioModule {
  id: string;
  name: string;
  shortDesc: string;
  category: string;
  estimate: string;
  scopeValue: "focused" | "custom";
  accessModel: string;
  ownership: string;
  deliverables: string[];
  briefNote: string;
}

export const STUDIO_MODULES: StudioModule[] = [
  {
    id: "ops-system",
    name: "Sistem Operasional Tim",
    shortDesc: "Dasbor harian, peran staff, dan alur persetujuan.",
    category: "Aplikasi Custom",
    estimate: "1 sampai 3 minggu",
    scopeValue: "custom",
    accessModel: "Multi-peran (Admin, Staff, Manajer)",
    ownership: "100% milik bisnis Anda",
    deliverables: [
      "Login & pembagian hak akses tim",
      "Antrean status pekerjaan real-time",
      "Riwayat catatan & rekap CSV/PDF",
    ],
    briefNote: "Butuh sistem operasional internal untuk pembagian tugas dan monitoring status tim.",
  },
  {
    id: "review-qr",
    name: "Portal Ulasan QR",
    shortDesc: "Filter rating pelanggan sebelum masuk Google Maps.",
    category: "Produk Siap Pakai",
    estimate: "1 sampai 2 hari",
    scopeValue: "focused",
    accessModel: "Tanpa login pelanggan (scan QR)",
    ownership: "Rp 149.000 sekali bayar",
    deliverables: [
      "Tautan khusus merek usaha Anda",
      "Rute otomatis 1-3 vs 4-5 bintang",
      "File cetak Stand A5 dengan logo",
    ],
    briefNote: "Tertarik memasang DitCraft Review untuk cabang usaha kami.",
  },
  {
    id: "booking-flow",
    name: "Booking & Jadwal Layanan",
    shortDesc: "Pemesanan slot waktu dengan pengingat WhatsApp.",
    category: "Aplikasi Terfokus",
    estimate: "4 sampai 7 hari",
    scopeValue: "focused",
    accessModel: "Kalender publik & panel admin",
    ownership: "100% milik bisnis Anda",
    deliverables: [
      "Pilihan layanan & jadwal tersedia",
      "Ringkasan booking otomatis ke WhatsApp",
      "Kontrol kuota jam & libur harian",
    ],
    briefNote: "Ingin halaman booking jadwal pelanggan terhubung ke WhatsApp admin.",
  },
  {
    id: "wa-pdf-automation",
    name: "Integrasi WA & PDF",
    shortDesc: "Ubah data form langsung jadi dokumen PDF & notif WA.",
    category: "Aplikasi Custom",
    estimate: "3 sampai 6 hari",
    scopeValue: "custom",
    accessModel: "Webhook & generator dokumen",
    ownership: "100% milik bisnis Anda",
    deliverables: [
      "Template invoice / laporan PDF otomatis",
      "Kirim rangkuman terstruktur ke WhatsApp",
      "Log pengiriman & ekspor spreadsheet",
    ],
    briefNote: "Perlu otomatisasi dokumen PDF dan rekap notifikasi ke WhatsApp tim.",
  },
  {
    id: "company-profile",
    name: "Situs Profil Perusahaan",
    shortDesc: "Web resmi cepat dengan struktur SEO & katalog layanan.",
    category: "Aplikasi Terfokus",
    estimate: "3 sampai 5 hari",
    scopeValue: "focused",
    accessModel: "Publik & domain perusahaan sendiri",
    ownership: "100% milik bisnis Anda",
    deliverables: [
      "Halaman layanan & profil bisnis jelas",
      "Formulir pertanyaan terarah ke PIC",
      "Struktur metadata & performa cepat",
    ],
    briefNote: "Ingin membangun atau merapikan website profil perusahaan utama.",
  },
];

export interface CapabilityPillar {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  cards: {
    tag: string;
    heading: string;
    body: string;
    points: string[];
  }[];
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "architecture",
    index: "01",
    label: "Antarmuka Tanpa Gesekan",
    title: "Dibangun mengikuti kebiasaan tim Anda, bukan template generik.",
    summary:
      "Kami memetakan alur kerja yang sudah berjalan terlebih dahulu, lalu merancang tampilan bersih agar karyawan baru langsung paham tanpa pelatihan panjang.",
    cards: [
      {
        tag: "Struktur",
        heading: "Satu layar, satu keputusan jelas",
        body: "Setiap halaman disusun berdasarkan tugas harian admin atau pelanggan agar proses input tidak berulang.",
        points: [
          "Navigasi ringan di ponsel maupun desktop",
          "Validasi input sebelum data dikirim",
          "Tampilan gelap & terang yang nyaman dibaca",
        ],
      },
      {
        tag: "Integrasi",
        heading: "Terhubung langsung ke WhatsApp",
        body: "Data formulir, pesanan, maupun keluhan langsung menjadi pesan terformat siap tindak lanjut tanpa salin tempel manual.",
        points: [
          "Routing nomor PIC sesuai kategori layanan",
          "Rangkuman pesan rapi dan terbaca cepat",
          "Siap disambungkan ke PDF atau spreadsheet",
        ],
      },
    ],
  },
  {
    id: "ownership",
    index: "02",
    label: "Kode & Akses Penuh",
    title: "Sekali bangun, berjalan mandiri di domain usaha Anda.",
    summary:
      "Tidak ada ketergantungan langganan SaaS berlapis. Sistem terpasang rapi pada domain Anda sendiri dengan dokumentasi struktur yang transparan.",
    cards: [
      {
        tag: "Transparansi",
        heading: "Biaya disepakati di awal",
        body: "Ruang lingkup fitur, jadwal serah terima, dan biaya final disusun tertulis sebelum pengembangan dimulai.",
        points: [
          "Revisi tampilan selama tahap uji coba",
          "Bebas biaya langganan fitur dasar",
          "Panduan pemakaian singkat untuk admin",
        ],
      },
      {
        tag: "Skalabilitas",
        heading: "Mulai kecil, tambah modul belakangan",
        body: "Anda bisa memulai dari satu aplikasi terfokus hari ini lalu menyambungkan modul operasional lain saat bisnis berkembang.",
        points: [
          "Arsitektur modular siap dikembangkan",
          "Kode TypeScript & React modern standar industri",
          "Cepat diakses meski dari jaringan seluler standar",
        ],
      },
    ],
  },
  {
    id: "delivery",
    index: "03",
    label: "Eksekusi Terukur",
    title: "Uji langsung di link staging sebelum rilis ke publik.",
    summary:
      "Setiap fitur dapat Anda coba langsung di tautan pratinjau pada perangkat ponsel maupun laptop sebelum serah terima akhir.",
    cards: [
      {
        tag: "Staging",
        heading: "Coba alur nyata sejak minggu pertama",
        body: "Alih-alih menunggu berminggu-minggu tanpa kabar, progres dikirim dalam bentuk tautan uji coba yang bisa diklik langsung.",
        points: [
          "Uji coba alur pengguna secara end-to-end",
          "Penyesuaian teks & logo lebih cepat",
          "Rilis tenang setelah semua rute diverifikasi",
        ],
      },
      {
        tag: "Kinerja",
        heading: "Ringan di desktop maupun HP",
        body: "Mengutamakan kecepatan muat aset, aksesibilitas kontras tinggi, serta tata letak responsif tanpa bergantung pustaka berat.",
        points: [
          "Komponen interaktif standar aksesibilitas",
          "Ukuran bundle minimal pada Cloudflare edge",
          "Dukungan penuh peramban modern",
        ],
      },
    ],
  },
];

export interface GridFeature {
  id: string;
  title: string;
  description: string;
  icon: "domain" | "whatsapp" | "speed" | "roles" | "document" | "support";
}

export const HAIRLINE_FEATURES: GridFeature[] = [
  {
    id: "domain",
    title: "Domain Bisnis Sendiri",
    description:
      "Tampil dengan alamat domain resmi perusahaan Anda sendiri beserta sertifikat SSL aktif sejak hari pertama.",
    icon: "domain",
  },
  {
    id: "whatsapp",
    title: "Koneksi Alur WhatsApp",
    description:
      "Kirim ringkasan booking, brief pelanggan, atau keluhan privat ke nomor pengelola secara instan dan terstruktur.",
    icon: "whatsapp",
  },
  {
    id: "speed",
    title: "Performa Edge Global",
    description:
      "Dihosting pada arsitektur statis dan edge worker modern agar halaman terbuka seketika di jaringan seluler.",
    icon: "speed",
  },
  {
    id: "roles",
    title: "Hak Akses Terkontrol",
    description:
      "Pisahkan tampilan publik, operator harian, dan ringkasan pimpinan pada sistem operasional berbasis web.",
    icon: "roles",
  },
  {
    id: "document",
    title: "Ekspor Cetak & PDF",
    description:
      "Hasilkan laporan, tanda terima, maupun materi cetak seperti stand meja QR dalam resolusi tajam siap pakai.",
    icon: "document",
  },
  {
    id: "support",
    title: "Pendampingan Rilis",
    description:
      "Dukungan penyesuaian teks, tautan, maupun penambahan fitur lanjutan tanpa perlu membangun ulang dari awal.",
    icon: "support",
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "faq-1",
    question: "Bidang usaha apa saja yang cocok menggunakan jasa DitCraft?",
    answer:
      "DitCraft membangun aplikasi web untuk beragam skala bisnis, mulai dari profil resmi perusahaan, firma konsultan, usaha jasa dan ritel, klinik atau layanan kesehatan, hingga portal operasional tim internal.",
  },
  {
    id: "faq-2",
    question: "Berapa lama estimasi pembuatan proyek dari brief hingga rilis?",
    answer:
      "Untuk produk siap pakai seperti DitCraft Review, aktivasi memakan waktu 1 sampai 2 hari kerja setelah detail usaha dikirim. Aplikasi web terfokus selesai dalam 3 sampai 7 hari, sedangkan sistem custom menyesuaikan kompleksitas alur dan integrasi.",
  },
  {
    id: "faq-3",
    question: "Apakah ada biaya langganan bulanan setelah web selesai?",
    answer:
      "Tidak untuk kode maupun fitur aplikasi dasar yang sudah disepakati. Anda hanya menanggung biaya perpanjangan domain tahunan atas nama Anda sendiri serta kebutuhan server atau API pihak ketiga jika sistem memerlukannya.",
  },
  {
    id: "faq-4",
    question: "Bagaimana sistem pembayaran di DitCraft?",
    answer:
      "Konsultasi dan penyusunan brief awal gratis tanpa ikatan kontrak. Pembayaran dilakukan setelah Anda mencoba pratinjau sistem di tautan uji coba dan menyepakati rincian ruang lingkup pengerjaan.",
  },
  {
    id: "faq-5",
    question: "Apa perbedaan DitCraft Review dengan layanan custom DitCraft?",
    answer:
      "DitCraft Review adalah produk siap pasang seharga Rp 149.000 sekali bayar untuk mengumpulkan umpan balik pelanggan lewat QR stand meja. Layanan custom ditujukan bagi usaha yang membutuhkan alur kerja web, formulir, laporan, atau portal tim khusus.",
  },
  {
    id: "faq-6",
    question: "Bagaimana jika di kemudian hari ada penambahan fitur?",
    answer:
      "Kode disusun modular menggunakan React, TypeScript, dan Tailwind CSS sehingga modul baru seperti ekspor PDF, pembagian hak akses, atau halaman cabang dapat ditambahkan bertahap tanpa membongkar sistem lama.",
  },
];
