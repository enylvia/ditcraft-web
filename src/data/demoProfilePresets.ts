export type DemoProfileStyle = "industrial" | "clinical" | "editorial";
export type DemoProfileNiche = "hvac" | "apar" | "pest" | "gigi" | "kecantikan" | "umum";

export interface DemoCatalogItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  unitNote: string;
  highlights: string[];
}

export interface DemoWorkflowStep {
  code: string;
  title: string;
  detail: string;
}

export interface DemoNichePreset {
  key: DemoProfileNiche;
  label: string;
  defaultStyle: DemoProfileStyle;
  sectorTag: string;
  defaultTagline: string;
  heroSummary: string;
  primaryCta: string;
  secondaryCta: string;
  specLabel: string;
  specRows: Array<{ label: string; value: string }>;
  catalogHeading: string;
  catalogSub: string;
  catalog: DemoCatalogItem[];
  workflowHeading: string;
  workflow: DemoWorkflowStep[];
  strengthsHeading: string;
  strengths: Array<{ title: string; detail: string }>;
  bookingSlots: string[];
}

export interface DecodedDemoProfile {
  name: string;
  style: DemoProfileStyle;
  niche: DemoProfileNiche;
  city: string;
  address: string;
  whatsapp: string;
  tagline: string;
  rating: number;
  reviews: number;
}

export const DEMO_NICHE_PRESETS: Record<DemoProfileNiche, DemoNichePreset> = {
  hvac: {
    key: "hvac",
    label: "Kontraktor HVAC & Service AC",
    defaultStyle: "industrial",
    sectorTag: "Kontraktor HVAC & Tata Udara",
    defaultTagline: "Instalasi, perawatan berkala, dan perbaikan sistem pendingin gedung maupun komersial.",
    heroSummary:
      "Menangani pengadaan unit, instalasi ducting, hingga kontrak perawatan berkala AC split, cassette, dan VRV untuk kantor, ruko, klinik, serta fasilitas industri dengan dokumentasi pengerjaan yang rapi.",
    primaryCta: "Minta Penawaran via WA",
    secondaryCta: "Lihat Katalog Layanan",
    specLabel: "Ringkasan Kesiapan Vendor",
    specRows: [
      { label: "Lingkup Pekerjaan", value: "Pengadaan, Instalasi, & Preventive Maintenance" },
      { label: "Tipe Unit", value: "AC Split, Cassette, Standing Floor, VRV / Chiller" },
      { label: "Dokumentasi Kerja", value: "Berita Acara Serah Terima & Foto Sebelum-Sesudah" },
      { label: "Skema Kerja Sama", value: "Per Panggilan atau Kontrak Berkala Triwulan" },
    ],
    catalogHeading: "Katalog Layanan & Paket Pekerjaan",
    catalogSub: "Pilih satu atau beberapa layanan untuk langsung membuat draf permintaan penawaran ke WhatsApp tim kami.",
    catalog: [
      {
        id: "hvac-maint",
        category: "Perawatan Berkala",
        title: "Kontrak Cuci & Maintenance AC Kantor / Gedung",
        summary: "Pembersihan evaporator, kondensor, cek tekanan freon, serta laporan kondisi tiap unit per kunjungan.",
        unitNote: "Skema Kontrak / Per Unit",
        highlights: ["Jadwal rutin bulanan atau 3 bulanan", "Laporan kondisi tiap unit AC", "Prioritas penanganan kendala"],
      },
      {
        id: "hvac-install",
        category: "Instalasi & Proyek",
        title: "Pengadaan & Instalasi AC Split, Cassette, & VRV",
        summary: "Survei kebutuhan PK ruangan, pemasangan pipa refrigerant standar proyek, vakum sistem, hingga uji fungsi.",
        unitNote: "Berdasarkan Survei Lokasi",
        highlights: ["Hitung kapasitas pendinginan ruangan", "Material pipa tembaga standar proyek", "Uji performa & berita acara"],
      },
      {
        id: "hvac-trouble",
        category: "Perbaikan",
        title: "Troubleshooting, Penggantian Kompresor & Isi Freon",
        summary: "Pengecekan kebocoran pipa, perbaikan modul PCB, hingga penggantian komponen utama unit pendingin.",
        unitNote: "Estimasi Setelah Pengecekan",
        highlights: ["Analisa kerusakan transparan di awal", "Pengecekan kebocoran sebelum isi freon", "Garansi pengerjaan jasa"],
      },
      {
        id: "hvac-audit",
        category: "Perawatan Berkala",
        title: "Overhaul & Bongkar Pasang Relokasi Unit",
        summary: "Pembersihan menyeluruh untuk unit berkerak berat atau pemindahan titik AC saat renovasi kantor.",
        unitNote: "Per Unit / Paket Ruangan",
        highlights: ["Flushing jalur drainase & pipa", "Pemasangan rapi tanpa merusak dinding", "Dokumentasi hasil pengerjaan"],
      },
    ],
    workflowHeading: "Alur Pengerjaan & Pengadaan",
    workflow: [
      { code: "01", title: "Survei & Cek Kebutuhan", detail: "Tim mengecek jumlah unit, kondisi ruangan, dan spesifikasi teknis di lokasi." },
      { code: "02", title: "Penawaran Resmi (RAB)", detail: "Rincian pekerjaan, material, dan estimasi jadwal dikirim jelas sebelum eksekusi." },
      { code: "03", title: "Eksekusi Teknisi", detail: "Pengerjaan sesuai SOP keselamatan kerja dengan dokumentasi foto lapangan." },
      { code: "04", title: "Serah Terima & Garansi", detail: "Uji dingin bersama PIC gedung disertai berita acara serah terima pekerjaan." },
    ],
    strengthsHeading: "Standar Kerja untuk Klien Gedung & Korporat",
    strengths: [
      { title: "Penawaran & RAB Transparan", detail: "Spesifikasi material dan ruang lingkup pekerjaan ditulis jelas untuk kebutuhan administrasi kantor." },
      { title: "Dokumentasi Sebelum & Sesudah", detail: "Memudahkan bagian umum atau building management saat verifikasi tagihan dan audit perawatan." },
      { title: "Penjadwalan Kontrak Rutin", detail: "Jadwal cuci berkala tercatat rapi sehingga efisiensi listrik dan umur kompresor tetap terjaga." },
      { title: "Komunikasi Cepat via WhatsApp", detail: "Koordinasi jadwal kunjungan, laporan teknisi, dan penawaran langsung dengan PIC operasional." },
    ],
    bookingSlots: ["Pagi (09:00 - 11:30)", "Siang (13:00 - 15:30)", "Sore (16:00 - 18:00)"],
  },

  apar: {
    key: "apar",
    label: "Pengadaan & Refill APAR / Fire Safety",
    defaultStyle: "industrial",
    sectorTag: "Fire Safety & Pengisian Ulang APAR",
    defaultTagline: "Pengadaan tabung APAR berstandar SNI, jasa refill berkala, serta inspeksi sistem proteksi kebakaran.",
    heroSummary:
      "Membantu gedung perkantoran, pabrik, rumah sakit, hotel, dan area komersial menjaga kesiapan alat pemadam kebakaran agar selalu layak pakai dan siap menghadapi audit K3.",
    primaryCta: "Minta Penawaran Refill via WA",
    secondaryCta: "Lihat Katalog Tabung & Jasa",
    specLabel: "Kesiapan Pengadaan & K3",
    specRows: [
      { label: "Jenis Media APAR", value: "Dry Chemical Powder, CO2, Foam AFFF, Clean Agent" },
      { label: "Layanan Lapangan", value: "Antar-Jemput Tabung & Pinjam Tabung Backup" },
      { label: "Dokumentasi Audit", value: "Berita Acara Refill & Stiker Masa Berlaku" },
      { label: "Target Klien", value: "Kantor, Gedung, Gudang, Klinik, Hotel, & Proyek" },
    ],
    catalogHeading: "Katalog Produk & Layanan Fire Safety",
    catalogSub: "Centang item yang dibutuhkan untuk mengirim daftar permintaan penawaran langsung ke WhatsApp admin.",
    catalog: [
      {
        id: "apar-refill",
        category: "Isi Ulang (Refill)",
        title: "Jasa Isi Ulang APAR Powder, CO2, & Foam (1 kg - 50 kg)",
        summary: "Pengurasan media lama, pembersihan valve & selang, pengisian media baru, hingga uji tekanan manometer.",
        unitNote: "Harga per Kilogram / Tabung",
        highlights: ["Tersedia layanan jemput-antar tabung", "Opsi tabung pinjaman selama proses refill", "Dilengkapi label tanggal kedaluwarsa baru"],
      },
      {
        id: "apar-new",
        category: "Pengadaan Baru",
        title: "Pengadaan Tabung APAR & APAB Baru Berstandar",
        summary: "Penyediaan unit tabung pemadam baru lengkap dengan bracket dinding, selang, segel pin, dan kartu cek.",
        unitNote: "Satuan maupun Paket Gedung",
        highlights: ["Beragam ukuran mulai 3 kg hingga troli 25-50 kg", "Cocok untuk pemenuhan standar K3 & asuransi", "Penawaran resmi untuk kebutuhan tender/korporat"],
      },
      {
        id: "apar-hydrant",
        category: "Sistem Proteksi",
        title: "Perlengkapan Fire Hydrant, Selang, & Fire Alarm",
        summary: "Pengadaan box hydrant, nozzle, fire hose, serta pengecekan berkala komponen proteksi kebakaran gedung.",
        unitNote: "Berdasarkan Daftar Kebutuhan",
        highlights: ["Inspeksi fisik & uji tekanan berkala", "Penggantian aksesori yang aus atau bocor", "Laporan tertulis hasil pemeriksaan"],
      },
      {
        id: "apar-hydro",
        category: "Inspeksi & Uji",
        title: "Hydrostatic Test & Pelatihan Dasar Penggunaan APAR",
        summary: "Uji ketahanan tekanan tabung untuk memastikan kelayakan fisik tabung sekaligus edukasi staf gedung.",
        unitNote: "Per Tabung / Paket Sesi",
        highlights: ["Mendeteksi korosi atau kebocoran tabung", "Bantu tim gedung siap tanggap kondisi darurat", "Berita acara inspeksi siap arsip K3"],
      },
    ],
    workflowHeading: "Prosedur Pengisian & Pengadaan",
    workflow: [
      { code: "01", title: "Data Jumlah & Jenis Tabung", detail: "Kirim daftar ukuran & jenis media APAR yang expired atau butuh pengadaan baru." },
      { code: "02", title: "Penawaran Harga Resmi", detail: "Estimasi biaya refill/pengadaan dikirim transparan sesuai jumlah tabung." },
      { code: "03", title: "Penjemputan & Pengisian", detail: "Proses refill, pengecekan valve, pengisian tekanan, dan pemasangan segel baru." },
      { code: "04", title: "Pengiriman & Berita Acara", detail: "Tabung diantar kembali lengkap dengan label tanggal berlaku & berita acara." },
    ],
    strengthsHeading: "Keunggulan untuk Administrasi & Audit K3",
    strengths: [
      { title: "Siap Kebutuhan Audit & Asuransi", detail: "Setiap pengerjaan disertai catatan tanggal kedaluwarsa dan berita acara serah terima yang rapi." },
      { title: "Layanan Jemput-Antar Praktis", detail: "Tim kantor tidak perlu repot mengangkut tabung berat; pengambilan dan pengantaran dijadwalkan jelas." },
      { title: "Penawaran Cepat untuk Pengadaan", detail: "Format penawaran disusun rapi sehingga mudah diajukan ke bagian finance maupun procurement." },
      { title: "Pengingat Masa Berlaku Tabung", detail: "Membantu pengelola gedung memantau jadwal isi ulang tahunan agar tidak terlewat." },
    ],
    bookingSlots: ["Pagi (09:00 - 11:30)", "Siang (13:00 - 15:30)", "Sore (16:00 - 17:30)"],
  },

  pest: {
    key: "pest",
    label: "Jasa Pest Control & Anti Rayap",
    defaultStyle: "industrial",
    sectorTag: "Pest Control & Termite Management",
    defaultTagline: "Pengendalian hama terpadu dan anti rayap untuk rumah tinggal, restoran, gudang, dan gedung komersial.",
    heroSummary:
      "Penanganan hama rayap, tikus, kecoa, nyamuk, dan lalat secara preventif maupun kuratif menggunakan metode terukur dengan jadwal kunjungan serta laporan evaluasi rutin.",
    primaryCta: "Jadwalkan Survei via WA",
    secondaryCta: "Lihat Paket Layanan",
    specLabel: "Standar Layanan Pengendalian Hama",
    specRows: [
      { label: "Target Hama", value: "Rayap, Tikus, Kecoa, Nyamuk, Lalat, & Semut" },
      { label: "Segmen Area", value: "Restoran, Hotel, Gudang, Kantor, Klinik, & Hunian" },
      { label: "Metode Penanganan", value: "Spraying, Fogging, Baiting, & Injeksi Anti Rayap" },
      { label: "Laporan Kunjungan", value: "Checklist Area & Rekomendasi Sanitasi" },
    ],
    catalogHeading: "Layanan Pengendalian Hama & Anti Rayap",
    catalogSub: "Pilih jenis penanganan yang dibutuhkan untuk mendapatkan estimasi biaya dan jadwal survei lokasi.",
    catalog: [
      {
        id: "pest-termite",
        category: "Anti Rayap",
        title: "Treatment Anti Rayap Pra & Pasca Konstruksi",
        summary: "Perlindungan fondasi bangunan baru maupun penyuntikan/umpan koloni untuk bangunan yang sudah terinfestasi.",
        unitNote: "Dihitung per m2 Bangunan",
        highlights: ["Survei titik serangan rayap di lapangan", "Metode injeksi tanah atau sistem umpan", "Sertifikat garansi perlindungan"],
      },
      {
        id: "pest-general",
        category: "Pest Control Rutin",
        title: "Kontrak General Pest Control (Resto, Kantor, Gudang)",
        summary: "Kunjungan rutin pengendalian kecoa, tikus, lalat, dan semut untuk menjaga standar higienitas usaha.",
        unitNote: "Kontrak Bulanan / Kunjungan",
        highlights: ["Pemasangan umpan & monitoring titik rawan", "Jadwal pengerjaan fleksibel di luar jam ramai", "Laporan checklist area setiap kunjungan"],
      },
      {
        id: "pest-fogging",
        category: "Fogging & Mist",
        title: "Fogging Nyamuk & Cold Fogging Area Lingkungan",
        summary: "Pengendalian nyamuk dewasa untuk area perumahan, sekolah, perkantoran, maupun proyek konstruksi.",
        unitNote: "Per Luas Area / Paket Lokasi",
        highlights: ["Peralatan thermal & ULV cold fogger", "Takaran bahan sesuai standar keselamatan", "Penjadwalan cepat untuk pencegahan DBD"],
      },
      {
        id: "pest-rodent",
        category: "Pest Control Rutin",
        title: "Rodent Control Khusus Gudang & Dapur Komersial",
        summary: "Pemetaan jalur masuk tikus, pemasangan stasiun umpan tertutup yang aman, dan evaluasi populasi berkala.",
        unitNote: "Berdasarkan Jumlah Titik",
        highlights: ["Mengurangi risiko kerusakan kabel & stok", "Stasiun umpan terkunci rapi & aman", "Rekomendasi penutupan akses masuk hama"],
      },
    ],
    workflowHeading: "Tahapan Penanganan di Lokasi",
    workflow: [
      { code: "01", title: "Inspeksi & Identifikasi Hama", detail: "Menentukan jenis hama, sumber sarang, serta tingkat penyebaran di area." },
      { code: "02", title: "Rencana Metode & Penawaran", detail: "Pemilihan metode aman sesuai fungsi ruangan disertai rincian biaya jelas." },
      { code: "03", title: "Eksekusi Terjadwal", detail: "Pengerjaan oleh teknisi terlatih tanpa mengganggu operasional utama klien." },
      { code: "04", title: "Monitoring & Laporan", detail: "Evaluasi hasil pengerjaan serta laporan checklist untuk arsip higienitas." },
    ],
    strengthsHeading: "Kenapa Penting bagi Operasional Usaha",
    strengths: [
      { title: "Jadwal Fleksibel Non-Mengganggu", detail: "Pengerjaan di restoran, klinik, atau kantor dapat dijadwalkan sebelum buka atau setelah jam tutup." },
      { title: "Fokus Pencegahan Jangka Panjang", detail: "Tidak sekadar menyemprot sesaat, tapi disertai rekomendasi sanitasi dan titik masuk hama." },
      { title: "Laporan Siap Audit Higienitas", detail: "Cocok untuk usaha F&B, gudang pangan, dan fasilitas layanan yang butuh catatan kunjungan rutin." },
      { title: "Konsultasi Langsung via WA", detail: "Kirim foto kendala hama di lokasi untuk mendapat saran penanganan awal lebih cepat." },
    ],
    bookingSlots: ["Pagi (08:30 - 11:00)", "Siang (13:00 - 15:30)", "Malam (Tutup Operasional)"],
  },

  gigi: {
    key: "gigi",
    label: "Klinik Gigi & Dental Care",
    defaultStyle: "clinical",
    sectorTag: "Klinik Perawatan & Estetika Gigi",
    defaultTagline: "Perawatan gigi menyeluruh dengan penjelasan transparan, alat steril, dan jadwal reservasi tanpa antre panjang.",
    heroSummary:
      "Melayani pemeriksaan rutin, pembersihan karang gigi, tambal estetik, perawatan saluran akar, hingga ortodonti dalam suasana ruang praktek yang tenang dan nyaman.",
    primaryCta: "Reservasi Jadwal via WA",
    secondaryCta: "Lihat Daftar Layanan",
    specLabel: "Informasi Layanan Klinik",
    specRows: [
      { label: "Sistem Kunjungan", value: "Reservasi Jadwal via WhatsApp (Minim Antre)" },
      { label: "Layanan Utama", value: "Scaling, Tambal Estetik, Veneer, Behel, Cabut" },
      { label: "Konsultasi Awal", value: "Penjelasan Kondisi & Estimasi Sebelum Tindakan" },
      { label: "Kebersihan Alat", value: "Prosedur Sterilisasi Berkala Setiap Pasien" },
    ],
    catalogHeading: "Daftar Layanan Perawatan Gigi",
    catalogSub: "Pilih jenis perawatan yang ingin ditanyakan atau langsung atur jadwal konsultasi dokter melalui WhatsApp.",
    catalog: [
      {
        id: "gigi-scaling",
        category: "Perawatan Rutin",
        title: "Scaling & Pembersihan Karang Gigi Menyeluruh",
        summary: "Membersihkan plak dan karang gigi untuk menjaga kesehatan gusi, mencegah bau mulut, dan membuat gigi terasa segar.",
        unitNote: "Durasi ±30-45 Menit",
        highlights: ["Ultrasonic scaler yang nyaman", "Termasuk polishing ringan permukaan gigi", "Edukasi cara perawatan di rumah"],
      },
      {
        id: "gigi-tambal",
        category: "Konservasi",
        title: "Penambalan Gigi Estetik (Komposit Warna Gigi)",
        summary: "Mengatasi gigi berlubang atau patah ringan menggunakan bahan tambal sewarna gigi asli agar tampak natural.",
        unitNote: "Per Gigi · Sesuai Kedalaman",
        highlights: ["Warna disesuaikan dengan gigi asli", "Bentuk anatomi gigi dirapikan kembali", "Penjelasan kondisi sebelum tindakan"],
      },
      {
        id: "gigi-ortho",
        category: "Estetika & Behel",
        title: "Perawatan Ortodonti (Behel) & Bleaching Gigi",
        summary: "Merapikan susunan gigi secara bertahap dengan kontrol berkala atau mencerahkan warna gigi secara aman.",
        unitNote: "Diawali Konsultasi Dokter",
        highlights: ["Rencana perawatan terukur per kontrol", "Pilihan jenis bracket sesuai kebutuhan", "Pengingat jadwal kontrol bulanan"],
      },
      {
        id: "gigi-anak",
        category: "Perawatan Rutin",
        title: "Pemeriksaan Gigi Anak & Pencabutan Ringan",
        summary: "Pendekatan ramah anak agar si kecil nyaman memeriksakan gigi sejak dini tanpa rasa takut.",
        unitNote: "Reservasi Jadwal Khusus",
        highlights: ["Suasana ruang tunggu bersih & tenang", "Komunikasi dokter sabar dan edukatif", "Cek tumbuh kembang gigi berkala"],
      },
    ],
    workflowHeading: "Alur Kunjungan Pasien",
    workflow: [
      { code: "01", title: "Pilih Layanan & Jam", detail: "Pilih jenis keluhan atau perawatan lalu kirim rencana jadwal melalui WhatsApp." },
      { code: "02", title: "Konfirmasi Admin", detail: "Admin memastikan slot dokter tersedia agar waktu tunggu di klinik tetap singkat." },
      { code: "03", title: "Konsultasi & Tindakan", detail: "Dokter menjelaskan kondisi gigi dan opsi tindakan sebelum perawatan dimulai." },
      { code: "04", title: "Kontrol & Perawatan Lanjut", detail: "Panduan perawatan pasca tindakan serta jadwal kontrol bila diperlukan." },
    ],
    strengthsHeading: "Kenapa Pasien Nyaman Berobat di Sini",
    strengths: [
      { title: "Penjelasan Jelas Sebelum Tindakan", detail: "Pasien mengetahui kondisi gigi dan estimasi biaya terlebih dahulu sebelum memutuskan perawatan." },
      { title: "Reservasi Praktis Tanpa Antre Lama", detail: "Atur jam kedatangan langsung lewat WhatsApp agar jadwal harian Anda tidak terganggu." },
      { title: "Ruang Praktek Bersih & Nyaman", detail: "Menjaga standar kebersihan ruang tindakan dan sterilisasi instrumen untuk setiap pasien." },
      { title: "Tindak Lanjut Ramah", detail: "Tim admin siap membantu pertanyaan pasca perawatan maupun penjadwalan ulang kontrol." },
    ],
    bookingSlots: ["Pagi (09:00 - 12:00)", "Siang (13:00 - 16:00)", "Sore (16:30 - 20:00)"],
  },

  kecantikan: {
    key: "kecantikan",
    label: "Klinik Kecantikan & Skincare",
    defaultStyle: "editorial",
    sectorTag: "Aesthetic & Skin Care Clinic",
    defaultTagline: "Perawatan kulit terarah yang disesuaikan dengan kondisi wajah Anda, ditangani dengan tenang dan personal.",
    heroSummary:
      "Menghadirkan rangkaian facial medis, penanganan jerawat dan flek, peremajaan kulit, hingga konsultasi skincare harian agar hasil perawatan terasa nyata dan tetap aman bagi skin barrier.",
    primaryCta: "Booking Treatment via WA",
    secondaryCta: "Jelajahi Menu Treatment",
    specLabel: "Informasi Reservasi Klinik",
    specRows: [
      { label: "Tahap Awal", value: "Analisa Kondisi Kulit & Konsultasi Personal" },
      { label: "Fokus Perawatan", value: "Acne Care, Brightening, Skin Barrier, Rejuvenation" },
      { label: "Reservasi", value: "Booking Slot via WhatsApp Tanpa Antre" },
      { label: "Ruang Treatment", value: "Privat, Tenang, & Higienis" },
    ],
    catalogHeading: "Menu Treatment Pilihan",
    catalogSub: "Pilih perawatan yang ingin Anda coba atau konsultasikan terlebih dahulu keluhan kulit Anda bersama admin.",
    catalog: [
      {
        id: "skin-facial",
        category: "Facial & Deep Cleansing",
        title: "Signature Glow & Deep Pore Facial",
        summary: "Pembersihan komedo lembut, eksfoliasi ringan, dan infusi serum hidrasi agar kulit tampak bersih serta segar.",
        unitNote: "Durasi ±60 Menit",
        highlights: ["Cocok untuk perawatan rutin bulanan", "Minim kemerahan setelah tindakan", "Termasuk masker penenang kulit"],
      },
      {
        id: "skin-acne",
        category: "Acne & Calming",
        title: "Acne Calming & Pore Care Treatment",
        summary: "Membantu meredakan jerawat aktif, mengontrol minyak berlebih, dan menenangkan kemerahan tanpa membuat kulit kering.",
        unitNote: "Diawali Analisa Kulit",
        highlights: ["Disesuaikan untuk kulit sensitif berjerawat", "Mengurangi potensi bekas jerawat", "Rekomendasi rutinitas skincare rumah"],
      },
      {
        id: "skin-bright",
        category: "Brightening & Rejuvenation",
        title: "Peeling Glow & Skin Rejuvenation",
        summary: "Membantu meratakan warna kulit kusam, menyamarkan noda bekas jerawat, dan memperbaiki tekstur permukaan kulit.",
        unitNote: "Konsultasi Dokter",
        highlights: ["Formula lembut sesuai jenis kulit", "Membantu kulit tampak lebih cerah merata", "Panduan perawatan pasca treatment"],
      },
      {
        id: "skin-consult",
        category: "Konsultasi",
        title: "Konsultasi Kondisi Kulit & Rencana Skincare",
        summary: "Sesi analisa kebutuhan kulit sebelum memilih rangkaian treatment maupun produk perawatan harian yang paling tepat.",
        unitNote: "Reservasi Jadwal",
        highlights: ["Tidak memaksa beli paket berlebihan", "Fokus pada keluhan utama kulit Anda", "Pantauan progres secara bertahap"],
      },
    ],
    workflowHeading: "Pengalaman Perawatan di Klinik",
    workflow: [
      { code: "01", title: "Pilih Jadwal Kunjungan", detail: "Tentukan waktu luang dan jenis perawatan melalui tombol reservasi WhatsApp." },
      { code: "02", title: "Analisa Kondisi Kulit", detail: "Evaluasi jenis kulit dan keluhan utama agar treatment benar-benar sesuai." },
      { code: "03", title: "Sesi Treatment Nyaman", detail: "Pengerjaan telaten di ruangan tenang dengan perlengkapan higienis." },
      { code: "04", title: "Panduan After-Care", detail: "Arahan perawatan rumah sederhana agar hasil glowing bertahan lebih lama." },
    ],
    strengthsHeading: "Komitmen Perawatan Kulit Kami",
    strengths: [
      { title: "Disesuaikan Kondisi Kulit, Bukan Asal Paket", detail: "Setiap rekomendasi treatment mempertimbangkan sensitivitas dan target kulit masing-masing pasien." },
      { title: "Suasana Tenang & Terjaga Privasinya", detail: "Ruangan bersih, wangi, dan nyaman agar waktu perawatan benar-benar menjadi momen relaksasi." },
      { title: "Booking Mudah Lewat WhatsApp", detail: "Cek slot kosong dan tanya kisaran biaya treatment langsung ke admin sebelum datang." },
      { title: "Terapis & Tim Ramah", detail: "Setiap langkah pengerjaan dijelaskan dengan lembut supaya pasien merasa aman sepanjang sesi." },
    ],
    bookingSlots: ["Pagi (10:00 - 12:30)", "Siang (13:00 - 16:00)", "Sore (16:30 - 19:00)"],
  },

  umum: {
    key: "umum",
    label: "Usaha & Jasa Profesional Umum",
    defaultStyle: "industrial",
    sectorTag: "Profil Usaha & Katalog Layanan",
    defaultTagline: "Layanan profesional dengan informasi jelas, katalog terstruktur, dan pemesanan cepat melalui WhatsApp.",
    heroSummary:
      "Halaman profil usaha resmi yang memudahkan calon klien mengenal bidang layanan, meninjau daftar penawaran, serta menghubungi tim kami secara langsung tanpa proses berbelit.",
    primaryCta: "Hubungi via WhatsApp",
    secondaryCta: "Lihat Katalog Layanan",
    specLabel: "Ringkasan Profil Usaha",
    specRows: [
      { label: "Layanan Utama", value: "Konsultasi, Pengerjaan Proyek, & Dukungan Berkala" },
      { label: "Transparansi Biaya", value: "Estimasi Jelas Sebelum Pengerjaan Dimulai" },
      { label: "Saluran Pemesanan", value: "WhatsApp Resmi & Konfirmasi Langsung" },
      { label: "Area Layanan", value: "Lokal & Sekitarnya" },
    ],
    catalogHeading: "Katalog Layanan Utama",
    catalogSub: "Pilih layanan di bawah ini untuk langsung berkonsultasi atau meminta penawaran harga lewat WhatsApp.",
    catalog: [
      {
        id: "umum-paket-1",
        category: "Layanan Utama",
        title: "Paket Layanan Reguler / Harian",
        summary: "Solusi cepat untuk kebutuhan standar pelanggan perorangan maupun usaha dengan standar hasil rapi.",
        unitNote: "Tanya Estimasi via WA",
        highlights: ["Pengerjaan tepat waktu", "Komunikasi transparan", "Mudah dijadwalkan"],
      },
      {
        id: "umum-paket-2",
        category: "Proyek & Korporat",
        title: "Paket Kerja Sama Bisnis / Berulang",
        summary: "Penanganan khusus untuk kebutuhan kantor, toko, maupun mitra rutin dengan penawaran resmi.",
        unitNote: "Berdasarkan Ruang Lingkup",
        highlights: ["Penawaran tertulis rapi", "Jadwal prioritas", "PIC khusus untuk koordinasi"],
      },
      {
        id: "umum-paket-3",
        category: "Konsultasi",
        title: "Konsultasi Kebutuhan & Survei Awal",
        summary: "Diskusikan kebutuhan spesifik Anda agar kami dapat menyusun rekomendasi solusi yang paling efisien.",
        unitNote: "Gratis Konsultasi Awal",
        highlights: ["Tanpa kewajiban order di awal", "Rekomendasi realistis sesuai anggaran", "Respon cepat via WhatsApp"],
      },
    ],
    workflowHeading: "Cara Pemesanan & Kerja Sama",
    workflow: [
      { code: "01", title: "Kirim Kebutuhan", detail: "Pilih layanan yang diminati dan kirim detail singkat lewat WhatsApp." },
      { code: "02", title: "Estimasi & Jadwal", detail: "Tim menyampaikan rincian biaya serta jadwal pengerjaan secara transparan." },
      { code: "03", title: "Eksekusi Layanan", detail: "Pengerjaan dilakukan sesuai kesepakatan dengan pembaruan progres berkala." },
      { code: "04", title: "Serah Terima", detail: "Pengecekan hasil bersama agar benar-benar sesuai harapan klien." },
    ],
    strengthsHeading: "Nilai Kerja yang Kami Pegang",
    strengths: [
      { title: "Informasi Jelas di Awal", detail: "Calon klien dapat langsung melihat layanan dan cara pemesanan dalam satu halaman rapi." },
      { title: "Komunikasi Langsung ke Tim", detail: "Setiap pertanyaan ditangani langsung via WhatsApp resmi tanpa menunggu lama." },
      { title: "Kualitas Terjaga", detail: "Pengerjaan mengikuti tahapan kerja yang konsisten dan mudah dievaluasi." },
      { title: "Mudah Diakses dari HP", detail: "Tampilan ringan dan cepat dibuka saat klien mengecek profil usaha sebelum bekerja sama." },
    ],
    bookingSlots: ["Pagi (09:00 - 11:30)", "Siang (13:00 - 15:30)", "Sore (16:00 - 18:00)"],
  },
};

export function normalizeDemoProfilePayload(
  parsed: Record<string, unknown>,
  search = ""
): DecodedDemoProfile {
  const params = new URLSearchParams(search);
  const styleOverride = params.get("s");
  const catOverride = params.get("cat");

  const rawNiche = String(catOverride || parsed.cat || "hvac").toLowerCase().trim();
  const niche: DemoProfileNiche =
    rawNiche in DEMO_NICHE_PRESETS ? (rawNiche as DemoProfileNiche) : "hvac";
  const preset = DEMO_NICHE_PRESETS[niche];

  const rawStyle = String(styleOverride || parsed.s || preset.defaultStyle)
    .toLowerCase()
    .trim();
  const style: DemoProfileStyle =
    rawStyle === "clinical" || rawStyle === "editorial" || rawStyle === "industrial"
      ? rawStyle
      : preset.defaultStyle;

  const fallbackName: Record<DemoProfileNiche, string> = {
    hvac: "CV. Celebes Tata Udara",
    apar: "CV. Jaya Safety Proteksi",
    pest: "PT. Prima Pest Management",
    gigi: "Ratri Dental Care",
    kecantikan: "Flower Beauty Clinic",
    umum: "Nusantara Karya Mandiri",
  };

  const name = String(parsed.n || params.get("n") || fallbackName[niche]).trim();
  const city = String(parsed.city || params.get("city") || "Makassar").trim();
  const address = String(parsed.a || "").trim();
  const whatsapp = String(parsed.w || "6285248055585").replace(/\D/g, "") || "6285248055585";
  const tagline = String(parsed.tag || "").trim() || preset.defaultTagline;
  const ratingNum = Number(parsed.r || 0);
  const reviewsNum = Number(parsed.rev || 0);

  return {
    name,
    style,
    niche,
    city,
    address,
    whatsapp,
    tagline,
    rating: Number.isFinite(ratingNum) && ratingNum > 0 && ratingNum <= 5 ? ratingNum : 0,
    reviews: Number.isFinite(reviewsNum) && reviewsNum > 0 ? Math.round(reviewsNum) : 0,
  };
}

export function decodeDemoProfileFromSearch(search: string): DecodedDemoProfile {
  const params = new URLSearchParams(search);
  const rawD = params.get("d");

  let parsed: Record<string, unknown> = {};
  if (rawD) {
    try {
      const clean = rawD.trim().replace(/-/g, "+").replace(/_/g, "/");
      const pad = "=".repeat((4 - (clean.length % 4)) % 4);
      const bin = atob(clean + pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const decoded = JSON.parse(new TextDecoder("utf-8").decode(bytes));
      if (decoded && typeof decoded === "object") {
        parsed = decoded as Record<string, unknown>;
      }
    } catch {
      parsed = {};
    }
  }

  return normalizeDemoProfilePayload(parsed, search);
}

export interface DemoNicheMedia {
  heroSrc: string;
  heroAlt: string;
  heroTone: "dark" | "light";
  detailSrc: string;
  detailAlt: string;
  galleryImages: string[];
}

export const DEMO_NICHE_MEDIA: Record<DemoProfileNiche, DemoNicheMedia> = {
  hvac: {
    heroSrc: "/demo-assets/hero-hvac.webp",
    heroAlt: "Instalasi sistem tata udara komersial dan jalur ducting bangunan modern",
    heroTone: "dark",
    detailSrc: "/demo-assets/detail-industrial.webp",
    detailAlt: "Instrumen presisi dan katup instalasi teknis berstandar komersial",
    galleryImages: [
      "/demo-assets/hero-hvac.webp",
      "/demo-assets/detail-industrial.webp",
      "/demo-assets/hero-umum.webp",
      "/demo-assets/gallery-clinic-consult.webp",
    ],
  },
  apar: {
    heroSrc: "/demo-assets/hero-apar.webp",
    heroAlt: "Unit tabung APAR komersial dan instalasi hydrant di koridor gedung",
    heroTone: "dark",
    detailSrc: "/demo-assets/detail-industrial.webp",
    detailAlt: "Alat ukur tekanan dan perangkat pengujian sistem proteksi kebakaran",
    galleryImages: [
      "/demo-assets/hero-apar.webp",
      "/demo-assets/detail-industrial.webp",
      "/demo-assets/hero-umum.webp",
      "/demo-assets/hero-hvac.webp",
    ],
  },
  pest: {
    heroSrc: "/demo-assets/hero-pest.webp",
    heroAlt: "Dapur komersial dan ruang operasional higienis berstandar audit",
    heroTone: "dark",
    detailSrc: "/demo-assets/detail-industrial.webp",
    detailAlt: "Perlengkapan inspeksi dan kontrol mutu sanitasi gedung",
    galleryImages: [
      "/demo-assets/hero-pest.webp",
      "/demo-assets/detail-industrial.webp",
      "/demo-assets/hero-umum.webp",
      "/demo-assets/gallery-clinic-consult.webp",
    ],
  },
  gigi: {
    heroSrc: "/demo-assets/hero-gigi.webp",
    heroAlt: "Ruang perawatan klinik gigi modern bernuansa hangat dan tenang",
    heroTone: "light",
    detailSrc: "/demo-assets/detail-clinical.webp",
    detailAlt: "Area tunggu klinik modern dengan pencahayaan alami yang nyaman",
    galleryImages: [
      "/demo-assets/hero-gigi.webp",
      "/demo-assets/gallery-clinic-care.webp",
      "/demo-assets/gallery-clinic-consult.webp",
      "/demo-assets/detail-clinical.webp",
    ],
  },
  kecantikan: {
    heroSrc: "/demo-assets/hero-kecantikan.webp",
    heroAlt: "Sudut perawatan kulit estetik dengan pencahayaan hangat dan material natural",
    heroTone: "light",
    detailSrc: "/demo-assets/detail-editorial.webp",
    detailAlt: "Ruang perawatan pribadi klinik kecantikan bernuansa tenang dan bersih",
    galleryImages: [
      "/demo-assets/hero-kecantikan.webp",
      "/demo-assets/detail-editorial.webp",
      "/demo-assets/gallery-clinic-care.webp",
      "/demo-assets/gallery-clinic-consult.webp",
    ],
  },
  umum: {
    heroSrc: "/demo-assets/hero-umum.webp",
    heroAlt: "Arsitektur gedung perkantoran dan ruang operasional profesional",
    heroTone: "dark",
    detailSrc: "/demo-assets/detail-industrial.webp",
    detailAlt: "Detail perlengkapan standar kerja profesional",
    galleryImages: [
      "/demo-assets/hero-umum.webp",
      "/demo-assets/detail-industrial.webp",
      "/demo-assets/gallery-clinic-consult.webp",
      "/demo-assets/hero-hvac.webp",
    ],
  },
};

export function buildWhatsAppHref(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, "") || "6285248055585";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
