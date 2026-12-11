import { siteConfig, type NeedOption } from "@/config/site";

export const heroData = {
  headline: "Sistem operasional terpadu, dibangun sesuai cara bisnis Anda bekerja.",
  subheadline:
    "Matra membantu bisnis berkembang beralih dari spreadsheet yang terpecah ke platform ERP, CRM, hingga aplikasi dan landing page custom yang rapi, cepat, dan siap bertumbuh.",
  primaryCta: "Jadwalkan Demo",
  secondaryCta: "Konsultasi via WhatsApp",
  workspaceMeta: {
    urlLabel: "app.matra.id / workspace",
  },
};

export const heroStoryData = {
  eyebrow: "Dari pesanan sampai kas masuk",
  title: "Dari berantakan, menjadi terkelola.",
  description:
    "Spreadsheet berlapis revisi, chat yang tercecer, dan tagihan yang terselip pindah ke satu sistem. Penjualan, stok, faktur, dan persetujuan lalu bergerak bersama.",
  videoLabel: "Animasi: operasional yang berantakan dirapikan oleh Matra",
  summary:
    "Ringkasan video: file spreadsheet dengan banyak versi, pesan chat, email tagihan, catatan tempel, dan panggilan tak terjawab ditarik masuk ke Matra. Setelah itu tampil lima halaman aplikasi: Dashboard, Inventori, Penjualan, Faktur & Keuangan, dan Persetujuan. Semua angka adalah contoh data simulasi.",
  // Hanya MP4 (H.264): decoder VP9 sebagian perangkat Windows gagal di tengah
  // pemutaran, dan decode error tidak jatuh ke <source> berikutnya.
  videos: {
    desktop: {
      src: "/videos/hero-story/desktop.mp4",
      poster: "/videos/hero-story/poster-desktop.webp",
    },
    mobile: {
      src: "/videos/hero-story/mobile.mp4",
      poster: "/videos/hero-story/poster-mobile.webp",
    },
  },
};

export const platformSectionData = {
  eyebrow: "Platform Matra",
  title: "Satu sumber data untuk seluruh divisi.",
  description:
    "Setiap modul di Matra saling terhubung secara bawaan. Tidak perlu lagi menyalin data antar file Excel atau menanyakan status pesanan lewat chat yang tenggelam.",
};

export interface CustomServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  defaultNeed: NeedOption;
}

export const customServicesData = {
  eyebrow: "Layanan Custom & Web",
  title: "Butuh lebih dari sistem standar? Kami bangun sesuai alur Anda.",
  description:
    "Selain platform ERP dan CRM inti, tim engineer Matra merancang sistem khusus, integrasi pihak ketiga, hingga website bisnis yang selaras dengan kebutuhan operasional Anda.",
  services: [
    {
      id: "custom-system",
      title: "Sistem & Integrasi Custom",
      description:
        "Aplikasi internal, portal vendor atau distributor, hingga penghubung API ke payment gateway, ekspedisi, dan software akuntansi yang sudah Anda pakai.",
      deliverables: [
        "Arsitektur modular sesuai SOP perusahaan",
        "Integrasi WhatsApp, payment gateway & kurir",
        "Hak akses tim & log audit aktivitas",
      ],
      defaultNeed: "Sistem Custom",
    },
    {
      id: "landing-page",
      title: "Landing Page & Website Bisnis",
      description:
        "Company profile, katalog produk B2B, dan landing page berkecepatan tinggi dengan desain editorial bersih untuk meningkatkan kredibilitas dan konversi.",
      deliverables: [
        "Desain custom responsif di desktop & mobile",
        "Struktur SEO & performa Core Web Vitals",
        "Terhubung langsung ke CRM & WhatsApp bisnis",
      ],
      defaultNeed: "Landing Page",
    },
    {
      id: "data-migration",
      title: "Migrasi & Pendampingan Data",
      description:
        "Transisi terukur dari pembukuan manual atau puluhan file spreadsheet ke satu basis data yang rapi tanpa mengganggu operasional harian tim.",
      deliverables: [
        "Pembersihan & pemetaan master data SKU/klien",
        "Uji coba paralel sebelum go-live penuh",
        "Dokumentasi & sesi pelatihan per divisi",
      ],
      defaultNeed: "ERP",
    },
  ] as CustomServiceItem[],
};

export const principlesData = {
  items: [
    {
      title: "Arsitektur yang siap bertumbuh",
      detail:
        "Dibangun dengan kode bersih dan skema data terstruktur agar mudah ditambah modul baru seiring ekspansi bisnis.",
    },
    {
      title: "Antarmuka tenang, cepat dipelajari tim",
      detail:
        "Kami menghindari layar penuh tombol rumit. Tim gudang, sales, dan keuangan bisa langsung bekerja tanpa kebingungan.",
    },
    {
      title: "Akses langsung ke tim engineer",
      detail:
        "Tanpa perantara berlapis. Anda berdiskusi langsung dengan engineer yang merancang dan membangun sistem Anda.",
    },
  ],
} as const;

export type AboutOutcomeId = "stok" | "penjualan" | "arus-kas";

export const aboutData = {
  vision: {
    eyebrow: "Visi Kami",
    title:
      "Setiap bisnis yang sedang bertumbuh layak punya sistem yang rapi, bukan hanya perusahaan besar.",
    description:
      "Kami ingin bisnis di Indonesia bisa meninggalkan spreadsheet yang terpecah dan bekerja dari satu sistem yang dipahami seluruh timnya, tanpa harus memulai dari nol.",
    facts: [
      { label: "Berbasis di", value: siteConfig.location },
      {
        label: "Yang kami bangun",
        value: "Platform ERP & CRM, sistem custom, website bisnis",
      },
      { label: "Cara memulai", value: "Dari satu modul yang paling mendesak" },
    ],
  },
  approach: {
    eyebrow: "Pendekatan Kami",
    title: "Sistem yang menyesuaikan cara bisnis bekerja, bukan sebaliknya.",
    description:
      "Alur kerja tim Anda kami petakan lebih dulu. Setelah itu sistem disusun dari modul siap pakai, dan bagian yang belum tersedia kami bangun khusus.",
    pillars: [
      {
        title: "Platform ERP & CRM siap pakai",
        detail:
          "Inventori multi-gudang, CRM & pipeline B2B, serta keuangan dan laporan yang saling terhubung sejak hari pertama.",
        items: ["Inventori & gudang", "CRM & penjualan", "Keuangan & laporan"],
        link: { label: "Lihat platform", href: "/#platform" },
      },
      {
        title: "Pengembangan custom",
        detail:
          "Sistem internal, integrasi ke payment gateway, kurir, dan software akuntansi, hingga website bisnis dan migrasi data dari spreadsheet.",
        items: [
          "Sistem & integrasi custom",
          "Landing page & website bisnis",
          "Migrasi & pendampingan data",
        ],
        link: { label: "Lihat layanan custom", href: "/#layanan" },
      },
    ],
    stepsTitle: "Cara kami bekerja",
    steps: [
      {
        title: "Pemetaan alur",
        detail:
          "Kami mempelajari alur gudang, penjualan, dan keuangan Anda, termasuk spreadsheet yang dipakai hari ini.",
      },
      {
        title: "Mulai dari yang paling mendesak",
        detail:
          "Satu kebutuhan diaktifkan lebih dulu, misalnya stok dan invoice atau CRM tim sales. Modul lain menyusul tanpa mengganti sistem.",
      },
      {
        title: "Migrasi & go-live",
        detail:
          "Master data dibersihkan dan diuji paralel sebelum go-live penuh. Modul inti umumnya siap dalam 1 hingga 3 minggu.",
      },
      {
        title: "Pendampingan",
        detail:
          "Panduan berbahasa Indonesia dan sesi pelatihan per divisi sampai tim terbiasa.",
      },
    ],
  },
  outcome: {
    eyebrow: "Hasil untuk Anda",
    title: "Bisnis yang tumbuh tanpa kehilangan kendali atas operasionalnya.",
    description:
      "Kami ingin pemilik bisnis bisa melihat stok, penjualan, dan arus kas dalam satu layar, lalu mengambil keputusan dari data yang sama dengan timnya, bukan dari rekap yang datang terlambat.",
    items: [
      {
        id: "stok",
        title: "Stok",
        detail:
          "Posisi barang di setiap gudang, batas aman persediaan, dan barang yang perlu dipesan ulang.",
      },
      {
        id: "penjualan",
        title: "Penjualan",
        detail:
          "Pipeline prospek, riwayat penawaran, dan jadwal follow-up tim sales.",
      },
      {
        id: "arus-kas",
        title: "Arus kas",
        detail:
          "Faktur, status pembayaran, dan tagihan jatuh tempo yang terhubung dengan stok.",
      },
    ] as { id: AboutOutcomeId; title: string; detail: string }[],
    links: [
      { label: "Lihat cara kerjanya", href: "/#cerita" },
      { label: "Prinsip kerja kami", href: "/prinsip-kerja" },
      { label: "Partner kami", href: "/partner" },
    ],
  },
};

export interface PartnerLogoAsset {
  emblemSrc: string;
  wordmarkSrc: string;
}

export interface PartnerItem {
  id: string;
  slug: string;
  name: string;
  role: string;
  about: string;
  built: string;
  logo?: PartnerLogoAsset;
  location?: string;
  website?: {
    label: string;
    href: string;
  };
  deliverables?: string[];
}

export const partnersData = {
  eyebrow: "Klien & Partner",
  title: "Yang membangun bersama kami.",
  description:
    "Bisnis, sekolah, dan komunitas yang memakai sistem Matra atau berkolaborasi dalam program bersama.",
  visibleCount: 7,
  partners: [
    {
      id: "mash-studio",
      slug: "mash-studio",
      name: "Mash Studio",
      role: "Digital Partner",
      logo: {
        emblemSrc: "/partners/mash-studio/mash-mark.png",
        wordmarkSrc: "/partners/mash-studio/mash-wordmark.png",
      },
      location: "Depok, Indonesia",
      website: {
        label: "@mashstudio.co",
        href: "https://www.instagram.com/mashstudio.co/",
      },
      about:
        "Mash Studio adalah praktik desain interior dan furnitur berbasis di Depok yang didirikan oleh Muhammad Farhan Sodik. Berangkat dari riset ergonomi, eksplorasi material lokal seperti rotan, bambu, dan kayu mahoni, serta narasi budaya Nusantara, Mash Studio merancang furnitur dan ruang interior yang adaptif dan fungsional.",
      built:
        "Website portofolio dan katalog karya digital berdesain editorial untuk memamerkan proyek furnitur dan ruang interior Mash Studio (Kwasa, Wuuluu, Go'ib, Banana Paper, dan Nityam). Dilengkapi filter kategori interaktif, modal detail proyek dengan galeri konstruksi serta daftar material, interaksi visual khusus, dan jalur kontak langsung ke WhatsApp serta Instagram studio.",
      deliverables: [
        "Website portofolio responsif dengan desain editorial",
        "Katalog karya terstruktur dengan filter kategori (Seating, Table, Built-In)",
        "Modal detail proyek lengkap dengan galeri 3D, maket fisik, dan daftar material",
        "Interaksi visual khusus dan integrasi kontak langsung WhatsApp & Instagram",
      ],
    },
    { id: "partner-2", slug: "mitra-2", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-3", slug: "mitra-3", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-4", slug: "mitra-4", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-5", slug: "mitra-5", name: "", role: "Education Partner", about: "", built: "" },
    { id: "partner-6", slug: "mitra-6", name: "", role: "Education Partner", about: "", built: "" },
    { id: "partner-7", slug: "mitra-7", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-8", slug: "mitra-8", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-9", slug: "mitra-9", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-10", slug: "mitra-10", name: "", role: "Education Partner", about: "", built: "" },
    { id: "partner-11", slug: "mitra-11", name: "", role: "Digital Partner", about: "", built: "" },
    { id: "partner-12", slug: "mitra-12", name: "", role: "Digital Partner", about: "", built: "" },
  ] as PartnerItem[],
};

export const faqData = {
  eyebrow: "Pertanyaan Umum",
  title: "Hal yang sering ditanyakan sebelum memulai.",
  description:
    "Masih ada detail teknis atau kebutuhan spesifik yang belum tercantum? Tim kami siap menjawab langsung.",
  items: [
    {
      id: "start-small",
      question: "Apakah harus langsung mengambil semua modul ERP dan CRM sekaligus?",
      answer:
        "Tidak. Anda bisa mulai dari satu kebutuhan paling mendesak, misalnya pengelolaan stok dan invoice atau CRM tim sales terlebih dahulu, lalu mengaktifkan modul lain secara bertahap tanpa mengganti sistem.",
    },
    {
      id: "timeline",
      question: "Berapa lama estimasi waktu hingga sistem siap dipakai?",
      answer:
        "Untuk aktivasi modul inti Matra atau landing page bisnis, umumnya memakan waktu 1 hingga 3 minggu termasuk migrasi data awal. Untuk sistem dengan alur custom atau integrasi khusus, timeline disepakati di awal setelah sesi pemetaan proses.",
    },
    {
      id: "integration",
      question: "Bisakah terhubung dengan spreadsheet, WhatsApp, atau payment gateway?",
      answer:
        "Bisa. Matra mendukung impor dan ekspor data spreadsheet, notifikasi atau tindak lanjut via WhatsApp, serta integrasi API ke payment gateway, kurir pengiriman, maupun sistem akuntansi yang sudah berjalan.",
    },
    {
      id: "data-ownership",
      question: "Bagaimana dengan keamanan dan kepemilikan data perusahaan kami?",
      answer:
        "Seluruh data operasional, daftar pelanggan, dan transaksi sepenuhnya milik perusahaan Anda. Sistem dilengkapi pemisahan hak akses per peran, pencatatan riwayat perubahan, serta opsi ekspor data penuh kapan pun dibutuhkan.",
    },
    {
      id: "training",
      question: "Apakah tim kami yang terbiasa memakai Excel akan didampingi saat transisi?",
      answer:
        "Ya. Kami mendampingi proses pembersihan data awal, menyusun panduan singkat berbahasa Indonesia, dan mengadakan sesi pelatihan langsung bersama admin, tim gudang, sales, maupun keuangan hingga terbiasa.",
    },
  ],
};

export const closingCtaData = {
  title: "Siap merapikan operasional bisnis Anda?",
  description:
    "Jadwalkan sesi demo 30 menit untuk melihat bagaimana Matra menyesuaikan sistem ERP, CRM, atau pengembangan custom dengan alur kerja perusahaan Anda.",
  primaryCta: "Jadwalkan Demo Gratis",
  secondaryCta: "Chat via WhatsApp",
};

export const marqueeModules: string[] = [
  "Inventori Multi-Gudang",
  "CRM & Pipeline B2B",
  "Faktur & Buku Besar",
  "Purchase Order Otomatis",
  "Persetujuan Berjenjang",
  "Notifikasi WhatsApp",
  "Portal Distributor",
  "Dashboard Arus Kas",
  "Migrasi Spreadsheet",
  "Landing Page Bisnis",
  "Integrasi Payment Gateway",
  "Hak Akses & Audit Log",
];

export interface CrmSignalItem {
  id: string;
  entity: string;
  event: string;
  meta: string;
}

export const crmSignalFeed: CrmSignalItem[] = [
  {
    id: "sig-1",
    entity: "PT Nusantara Logistik",
    event: "Masuk tahap Negosiasi",
    meta: "Rp 175 Jt",
  },
  {
    id: "sig-2",
    entity: "Gudang Bandung",
    event: "Stok Kemasan Pouch menipis",
    meta: "85 dus",
  },
  {
    id: "sig-3",
    entity: "PO-2026-114",
    event: "Disetujui Direktur Operasional",
    meta: "Otomatis",
  },
  {
    id: "sig-4",
    entity: "INV-2026-0894",
    event: "Pembayaran faktur lunas",
    meta: "Rp 64,5 Jt",
  },
  {
    id: "sig-5",
    entity: "CV Karya Mandiri Jaya",
    event: "Proposal multi-gudang dikirim",
    meta: "Follow-up",
  },
  {
    id: "sig-6",
    entity: "Kopi Rupa Roastery",
    event: "Pengingat jatuh tempo terkirim",
    meta: "WhatsApp",
  },
];

export type SignalMode = "sync" | "automation" | "control";

export interface SignalArchitectureTab {
  id: SignalMode;
  title: string;
  description: string;
  caption: string;
}

export const signalsArchitectureData = {
  eyebrow: "Arsitektur Data Terpadu",
  title: "Semua sinyal operasional, menyatu di satu inti sistem.",
  description:
    "Setiap pergerakan stok, aktivitas tim penjualan, hingga persetujuan keuangan mengalir ke satu pusat data secara real-time tanpa input berulang.",
  tabs: [
    {
      id: "sync",
      title: "Sinkronisasi Lintas Divisi",
      description:
        "Pesanan penjualan otomatis memotong stok gudang yang tepat dan menyiapkan draf faktur di modul keuangan tanpa rekonsiliasi manual.",
      caption: "3 divisi tersinkron",
    },
    {
      id: "automation",
      title: "Otomasi & Deteksi Dini",
      description:
        "Sistem memantau batas aman persediaan, tagihan jatuh tempo, dan aturan persetujuan secara berkala lalu mengirim peringatan tepat waktu.",
      caption: "Pemantauan aturan aktif",
    },
    {
      id: "control",
      title: "Kontrol & Skalabilitas",
      description:
        "Setiap perubahan data tercatat dalam log audit lengkap dengan pembatasan hak akses per peran, siap mengiringi penambahan cabang dan tim.",
      caption: "Skema modular & audit log",
    },
  ] as SignalArchitectureTab[],
};
