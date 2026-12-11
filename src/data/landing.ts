import { siteConfig, type NeedOption } from "@/config/site";

export type WorkspaceTabId = "erp" | "crm" | "finance";

export type WarehouseFilter =
  | "Semua Gudang"
  | "Jakarta Barat"
  | "Surabaya"
  | "Bandung";

export interface ErpInventoryRow {
  sku: string;
  name: string;
  category: string;
  warehouse: Exclude<WarehouseFilter, "Semua Gudang">;
  stock: number;
  unit: string;
  minStock: number;
  status: "Aman" | "Menipis" | "Dipesan";
}

export interface CrmDealItem {
  id: string;
  company: string;
  contact: string;
  valueLabel: string;
  nextAction: string;
}

export interface CrmStageColumn {
  stage: "Prospek" | "Proposal" | "Negosiasi" | "Closing";
  count: number;
  totalLabel: string;
  deals: CrmDealItem[];
}

export interface FinanceCashflowMonth {
  month: string;
  incomeRatio: number; // 0-100 percentage of chart height
  expenseRatio: number; // 0-100 percentage of chart height
  incomeLabel: string;
  expenseLabel: string;
}

export interface FinanceInvoiceRow {
  id: string;
  client: string;
  issuedDate: string;
  amount: string;
  status: "Lunas" | "Menunggu" | "Jatuh Tempo";
}

export const heroData = {
  headline: "Sistem operasional terpadu, dibangun sesuai cara bisnis Anda bekerja.",
  subheadline:
    "Matra membantu bisnis berkembang beralih dari spreadsheet yang terpecah ke platform ERP, CRM, hingga aplikasi dan landing page custom yang rapi, cepat, dan siap bertumbuh.",
  primaryCta: "Jadwalkan Demo",
  secondaryCta: "Konsultasi via WhatsApp",
  workspaceMeta: {
    urlLabel: "app.matra.id / workspace",
    tenantName: "PT Sinar Niaga",
    tenantRole: "Operasional & Keuangan",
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

export const workspaceTabs: {
  id: WorkspaceTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "erp",
    label: "ERP & Inventori",
    shortLabel: "ERP",
    description: "Pantau stok lintas gudang, reorder point, dan pergerakan barang real-time.",
  },
  {
    id: "crm",
    label: "CRM & Penjualan",
    shortLabel: "CRM",
    description: "Kelola prospek B2B, histori penawaran, dan target closing dalam satu papan.",
  },
  {
    id: "finance",
    label: "Keuangan & Laporan",
    shortLabel: "Keuangan",
    description: "Arus kas bulanan dan status penagihan faktur yang terhubung dengan stok.",
  },
];

export const erpPreviewData = {
  kpis: [
    { label: "Total SKU Aktif", value: "1.284", delta: "+24 bulan ini" },
    { label: "Nilai Persediaan", value: "Rp 2,48 M", delta: "3 gudang aktif" },
    { label: "Pesanan Hari Ini", value: "46", delta: "12 siap kirim" },
    { label: "Perlu Restock", value: "3 SKU", delta: "Di bawah batas aman" },
  ],
  warehouses: [
    "Semua Gudang",
    "Jakarta Barat",
    "Surabaya",
    "Bandung",
  ] as WarehouseFilter[],
  rows: [
    {
      sku: "SKU-1042",
      name: "Biji Kopi Arabika Gayo 1 kg",
      category: "Bahan Baku",
      warehouse: "Jakarta Barat",
      stock: 420,
      unit: "pack",
      minStock: 120,
      status: "Aman",
    },
    {
      sku: "SKU-1088",
      name: "Kemasan Pouch Valve 500 g",
      category: "Kemasan",
      warehouse: "Bandung",
      stock: 85,
      unit: "dus",
      minStock: 100,
      status: "Menipis",
    },
    {
      sku: "SKU-2015",
      name: "Kertas Thermal 80mm Roll",
      category: "Operasional",
      warehouse: "Surabaya",
      stock: 310,
      unit: "box",
      minStock: 80,
      status: "Aman",
    },
    {
      sku: "SKU-2041",
      name: "Karton Box Pengiriman M",
      category: "Kemasan",
      warehouse: "Jakarta Barat",
      stock: 48,
      unit: "ikat",
      minStock: 75,
      status: "Dipesan",
    },
    {
      sku: "SKU-3012",
      name: "Segel Keamanan Botol 30mm",
      category: "Aksesoris",
      warehouse: "Surabaya",
      stock: 190,
      unit: "pack",
      minStock: 100,
      status: "Aman",
    },
    {
      sku: "SKU-3049",
      name: "Sirup Gula Aren Cair 5 L",
      category: "Bahan Baku",
      warehouse: "Bandung",
      stock: 32,
      unit: "jerigen",
      minStock: 45,
      status: "Menipis",
    },
  ] as ErpInventoryRow[],
};

export const crmPreviewData = {
  kpis: [
    { label: "Total Pipeline Aktif", value: "Rp 645 Jt", delta: "Kuartal berjalan" },
    { label: "Prospek Terbuka", value: "18", delta: "6 prioritas minggu ini" },
    { label: "Rasio Closing", value: "34%", delta: "+4,2% vs bulan lalu" },
  ],
  columns: [
    {
      stage: "Prospek",
      count: 2,
      totalLabel: "Rp 135 Jt",
      deals: [
        {
          id: "DL-201",
          company: "PT Graha Tekstil Prima",
          contact: "Hendra Wijaya",
          valueLabel: "Rp 85 Jt",
          nextAction: "Discovery call besok",
        },
        {
          id: "DL-204",
          company: "Kopi Rupa Roastery",
          contact: "Nadia Putri",
          valueLabel: "Rp 50 Jt",
          nextAction: "Kirim ringkasan modul",
        },
      ],
    },
    {
      stage: "Proposal",
      count: 2,
      totalLabel: "Rp 195 Jt",
      deals: [
        {
          id: "DL-196",
          company: "CV Karya Mandiri Jaya",
          contact: "Budi Santoso",
          valueLabel: "Rp 115 Jt",
          nextAction: "Review skema multi-gudang",
        },
        {
          id: "DL-199",
          company: "CV Bintang Distribusi",
          contact: "Rina Kartika",
          valueLabel: "Rp 80 Jt",
          nextAction: "Follow-up penawaran",
        },
      ],
    },
    {
      stage: "Negosiasi",
      count: 1,
      totalLabel: "Rp 175 Jt",
      deals: [
        {
          id: "DL-189",
          company: "PT Nusantara Logistik",
          contact: "Dimas Pratama",
          valueLabel: "Rp 175 Jt",
          nextAction: "Finalisasi timeline migrasi",
        },
      ],
    },
    {
      stage: "Closing",
      count: 1,
      totalLabel: "Rp 140 Jt",
      deals: [
        {
          id: "DL-182",
          company: "PT Sinar Pangan Abadi",
          contact: "Siti Rahmawati",
          valueLabel: "Rp 140 Jt",
          nextAction: "Kick-off implementasi",
        },
      ],
    },
  ] as CrmStageColumn[],
};

export const financePreviewData = {
  kpis: [
    { label: "Pendapatan Bulan Ini", value: "Rp 412,8 Jt", delta: "+11,4% MoM" },
    { label: "Pengeluaran Operasional", value: "Rp 268,4 Jt", delta: "Terkendali" },
    { label: "Arus Kas Bersih", value: "+Rp 144,4 Jt", delta: "Margin sehat 35%" },
  ],
  cashflow: [
    { month: "Jul", incomeRatio: 64, expenseRatio: 46, incomeLabel: "Rp 310 Jt", expenseLabel: "Rp 222 Jt" },
    { month: "Agu", incomeRatio: 71, expenseRatio: 49, incomeLabel: "Rp 342 Jt", expenseLabel: "Rp 238 Jt" },
    { month: "Sep", incomeRatio: 68, expenseRatio: 44, incomeLabel: "Rp 328 Jt", expenseLabel: "Rp 214 Jt" },
    { month: "Okt", incomeRatio: 79, expenseRatio: 52, incomeLabel: "Rp 381 Jt", expenseLabel: "Rp 251 Jt" },
    { month: "Nov", incomeRatio: 82, expenseRatio: 54, incomeLabel: "Rp 395 Jt", expenseLabel: "Rp 260 Jt" },
    { month: "Des", incomeRatio: 88, expenseRatio: 56, incomeLabel: "Rp 412,8 Jt", expenseLabel: "Rp 268,4 Jt" },
  ] as FinanceCashflowMonth[],
  invoices: [
    {
      id: "INV-2026-0894",
      client: "PT Sinar Pangan Abadi",
      issuedDate: "08 Des 2026",
      amount: "Rp 64.500.000",
      status: "Lunas",
    },
    {
      id: "INV-2026-0893",
      client: "CV Karya Mandiri Jaya",
      issuedDate: "06 Des 2026",
      amount: "Rp 42.750.000",
      status: "Menunggu",
    },
    {
      id: "INV-2026-0892",
      client: "PT Nusantara Logistik",
      issuedDate: "02 Des 2026",
      amount: "Rp 88.200.000",
      status: "Lunas",
    },
    {
      id: "INV-2026-0891",
      client: "Kopi Rupa Roastery",
      issuedDate: "24 Nov 2026",
      amount: "Rp 19.400.000",
      status: "Jatuh Tempo",
    },
  ] as FinanceInvoiceRow[],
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
      { label: "Lihat contoh workspace", href: "/#preview" },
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
