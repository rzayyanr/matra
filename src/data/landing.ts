import { siteConfig, type NeedOption } from "@/config/site";

export const heroData = {
  headline:
    "Ekosistem software untuk mendukung pertumbuhan bisnis dan lembaga di Indonesia.",
  subheadline:
    "Produk Matra seperti LMS, ERP, dan CRM saling terhubung dalam satu ekosistem, ditambah pengembangan aplikasi dan sistem custom sesuai kebutuhan Anda.",
  primaryCta: "Lihat produk",
  secondaryCta: "Konsultasi sistem custom",
  workspaceMeta: {
    urlLabel: "app.matra.id / workspace",
  },
};

export type ProductId = "lms" | "erp" | "crm";

export interface ProductItem {
  id: ProductId;
  name: string;
  status: string;
  audience: string;
  description: string;
  features: string[];
  cta: string;
  need: NeedOption;
}

export const productsData = {
  eyebrow: "Produk Matra",
  title: "Produk yang saling terhubung, dipakai sesuai kebutuhan.",
  description:
    "Mulai dari satu produk, lalu tambahkan yang lain tanpa memindahkan data. Semua produk Matra memakai satu akun dan satu sumber data.",
  products: [
    {
      id: "lms",
      name: "Matra LMS",
      status: "Segera hadir",
      audience: "Lembaga pendidikan",
      description:
        "Kelas, materi, tugas, dan ujian online yang tetap aman saat sinyal putus. Rekap nilai siap diekspor.",
      features: [
        "Kelas, materi & tugas",
        "Ujian online tahan sinyal putus",
        "Rekap nilai & ekspor",
      ],
      cta: "Daftar pilot",
      need: "Matra LMS",
    },
    {
      id: "erp",
      name: "Matra ERP",
      status: "Dalam pengembangan",
      audience: "Bisnis & operasional",
      description:
        "Pembelian, stok, dan keuangan dalam satu alur data, dari permintaan sampai laporan.",
      features: [
        "Pembelian & persediaan",
        "Faktur & arus kas",
        "Persetujuan berjenjang",
      ],
      cta: "Minta demo",
      need: "Matra ERP",
    },
    {
      id: "crm",
      name: "Matra CRM",
      status: "Dalam pengembangan",
      audience: "Penjualan & layanan",
      description:
        "Riwayat pelanggan, penawaran, dan tindak lanjut tim tercatat rapi di satu tempat.",
      features: [
        "Pipeline & penawaran",
        "Riwayat & kontak pelanggan",
        "Pengingat tindak lanjut",
      ],
      cta: "Minta demo",
      need: "Matra CRM",
    },
  ] as ProductItem[],
};

export const platformSectionData = {
  eyebrow: "Satu Ekosistem",
  title: "Satu akun, data yang saling terhubung.",
  description:
    "Produk Matra dan sistem custom yang kami bangun berbagi fondasi yang sama, sehingga data mengalir antar alur kerja tanpa salin-tempel antar spreadsheet atau chat yang tercecer.",
};

export interface CustomServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  defaultNeed: NeedOption;
}

export const customServicesData = {
  eyebrow: "Layanan & Pengembangan",
  title: "Dibangun sesuai kebutuhan, dari sistem inti hingga tampilan publik.",
  description:
    "Butuh yang tidak ada di produk kami? Tim engineer Matra merancang aplikasi web custom, integrasi lintas layanan, hingga website yang selaras dengan proses kerja Anda.",
  services: [
    {
      id: "custom-system",
      title: "Aplikasi Web & Sistem Custom",
      description:
        "Portal klien, LMS, sistem internal, ERP/CRM modular, hingga penghubung API ke payment gateway, ekspedisi, dan layanan pihak ketiga yang sudah Anda pakai.",
      deliverables: [
        "Arsitektur modular sesuai SOP internal",
        "Integrasi WhatsApp, payment gateway & API eksternal",
        "Hak akses multi-peran & log audit aktivitas",
      ],
      defaultNeed: "Aplikasi Web & Sistem Custom",
    },
    {
      id: "landing-page",
      title: "Website, Katalog & Landing Page",
      description:
        "Company profile, katalog produk atau layanan, portofolio, dan landing page berkecepatan tinggi dengan desain editorial bersih untuk meningkatkan kredibilitas dan konversi.",
      deliverables: [
        "Desain custom responsif di desktop & mobile",
        "Struktur SEO & performa Core Web Vitals",
        "Terhubung langsung ke sistem internal & WhatsApp",
      ],
      defaultNeed: "Website & Landing Page",
    },
    {
      id: "data-migration",
      title: "Migrasi, Integrasi & Pendampingan",
      description:
        "Transisi terukur dari pembukuan manual, aplikasi lama, atau puluhan file spreadsheet ke satu basis data terstruktur tanpa mengganggu aktivitas harian tim.",
      deliverables: [
        "Pembersihan & pemetaan master data",
        "Uji coba paralel sebelum go-live penuh",
        "Dokumentasi & sesi pelatihan per divisi",
      ],
      defaultNeed: "Integrasi & Migrasi Data",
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
        "Kami menghindari layar penuh tombol rumit. Setiap divisi, dari admin hingga pimpinan, bisa langsung bekerja tanpa kurva belajar yang rumit.",
    },
    {
      title: "Akses langsung ke tim engineer",
      detail:
        "Tanpa perantara berlapis. Anda berdiskusi langsung dengan engineer yang merancang dan membangun sistem Anda.",
    },
  ],
} as const;

export type AboutOutcomeId = "operasional" | "pengguna" | "laporan";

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
        value:
          "Produk Matra LMS, ERP, dan CRM, serta aplikasi web dan sistem custom",
      },
      {
        label: "Cara memulai",
        value: "Dari satu alur kerja yang paling mendesak",
      },
    ],
  },
  approach: {
    eyebrow: "Pendekatan Kami",
    title: "Sistem yang menyesuaikan cara bisnis bekerja, bukan sebaliknya.",
    description:
      "Alur kerja tim Anda kami petakan lebih dulu. Setelah itu sistem dibangun secara modular, memadukan komponen yang sudah teruji dengan fitur custom sesuai kebutuhan organisasi.",
    pillars: [
      {
        title: "Aplikasi web & sistem operasional",
        detail:
          "Sistem operasional bisnis (ERP, CRM, inventori, keuangan), portal pelanggan/mitra, LMS, dan dashboard monitoring yang saling terhubung sejak hari pertama.",
        items: [
          "Sistem operasional & ERP/CRM",
          "Portal, LMS & aplikasi internal",
          "Dashboard & laporan real-time",
        ],
        link: { label: "Lihat produk", href: "/#produk" },
      },
      {
        title: "Integrasi, migrasi & website bisnis",
        detail:
          "Penghubung API ke payment gateway, WhatsApp, dan layanan eksternal, migrasi data dari spreadsheet, hingga website company profile dan katalog produk.",
        items: [
          "Integrasi API & automasi",
          "Website & landing page bisnis",
          "Migrasi & pendampingan data",
        ],
        link: { label: "Lihat layanan", href: "/#layanan" },
      },
    ],
    stepsTitle: "Cara kami bekerja",
    steps: [
      {
        title: "Pemetaan alur",
        detail:
          "Kami mempelajari proses kerja, peran tim, dan alat yang dipakai hari ini, termasuk spreadsheet atau aplikasi lama yang perlu dirapikan.",
      },
      {
        title: "Mulai dari yang paling mendesak",
        detail:
          "Satu alur kerja diprioritaskan lebih dulu, misalnya aplikasi internal, portal pengguna, atau sistem operasional inti. Modul lain menyusul tanpa mengganti fondasi.",
      },
      {
        title: "Migrasi & go-live",
        detail:
          "Data awal dirapikan dan diuji paralel sebelum go-live penuh. Proyek inti atau website umumnya siap dalam 1 hingga 3 minggu sesuai ruang lingkup.",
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
    title:
      "Bisnis dan lembaga yang tumbuh tanpa kehilangan kendali atas proses kerjanya.",
    description:
      "Kami ingin pimpinan dan tim bisa memantau operasional, aktivitas pengguna, dan performa bisnis dari satu sistem yang sama, bukan dari rekap manual yang datang terlambat.",
    items: [
      {
        id: "operasional",
        title: "Alur Operasional",
        detail:
          "Proses harian, status pekerjaan, dan persetujuan lintas divisi berjalan dalam satu sistem yang tercatat rapi.",
      },
      {
        id: "pengguna",
        title: "Pelanggan & Mitra",
        detail:
          "Portal mandiri, riwayat interaksi, dan tindak lanjut tim tersusun jelas tanpa pesan yang tercecer.",
      },
      {
        id: "laporan",
        title: "Data & Laporan",
        detail:
          "Ringkasan kinerja, transaksi, dan indikator utama selalu mutakhir tanpa menunggu rekap manual.",
      },
    ] as { id: AboutOutcomeId; title: string; detail: string }[],
    links: [
      { label: "Lihat produk kami", href: "/#produk" },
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
    {
      id: "partner-2",
      slug: "mitra-2",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-3",
      slug: "mitra-3",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-4",
      slug: "mitra-4",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-5",
      slug: "mitra-5",
      name: "",
      role: "Education Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-6",
      slug: "mitra-6",
      name: "",
      role: "Education Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-7",
      slug: "mitra-7",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-8",
      slug: "mitra-8",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-9",
      slug: "mitra-9",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-10",
      slug: "mitra-10",
      name: "",
      role: "Education Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-11",
      slug: "mitra-11",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
    {
      id: "partner-12",
      slug: "mitra-12",
      name: "",
      role: "Digital Partner",
      about: "",
      built: "",
    },
  ] as PartnerItem[],
};

export const faqData = {
  eyebrow: "Pertanyaan Umum",
  title: "Hal yang sering ditanyakan sebelum memulai.",
  description:
    "Masih ada detail teknis atau kebutuhan spesifik yang belum tercantum? Tim kami siap menjawab langsung.",
  items: [
    {
      id: "products-status",
      question: "Apakah produk Matra sudah bisa dipakai?",
      answer:
        "Matra LMS sedang disiapkan untuk pilot bersama lembaga pendidikan, sedangkan Matra ERP dan CRM masih dalam pengembangan. Daftar pilot atau minta demo untuk ikut lebih awal. Pengembangan sistem custom sudah bisa dimulai sekarang.",
    },
    {
      id: "start-small",
      question: "Apakah harus langsung membangun sistem lengkap sejak awal?",
      answer:
        "Tidak. Anda bisa mulai dari satu kebutuhan paling mendesak, misalnya aplikasi internal, portal pengguna, sistem operasional (ERP/CRM), atau website bisnis terlebih dahulu, lalu mengembangkan modul lain secara bertahap tanpa mengganti sistem.",
    },
    {
      id: "timeline",
      question: "Berapa lama estimasi waktu hingga sistem siap dipakai?",
      answer:
        "Untuk website, landing page, atau aktivasi modul inti, umumnya memakan waktu 1 hingga 3 minggu termasuk penyiapan data awal. Untuk aplikasi web custom atau integrasi kompleks, timeline disepakati di awal setelah sesi pemetaan kebutuhan.",
    },
    {
      id: "integration",
      question:
        "Bisakah terhubung dengan spreadsheet, WhatsApp, atau layanan pihak ketiga?",
      answer:
        "Bisa. Sistem yang kami bangun mendukung impor dan ekspor data spreadsheet, notifikasi via WhatsApp atau email, serta integrasi API ke payment gateway, kurir pengiriman, maupun software lain yang sudah berjalan.",
    },
    {
      id: "data-ownership",
      question:
        "Bagaimana dengan keamanan dan kepemilikan data perusahaan kami?",
      answer:
        "Seluruh data operasional, daftar pelanggan, dan transaksi sepenuhnya milik perusahaan Anda. Sistem dilengkapi pemisahan hak akses per peran, pencatatan riwayat perubahan, serta opsi ekspor data penuh kapan pun dibutuhkan.",
    },
    {
      id: "training",
      question:
        "Apakah tim kami yang terbiasa memakai cara manual atau Excel akan didampingi?",
      answer:
        "Ya. Kami mendampingi proses perapihan data awal, menyusun panduan singkat berbahasa Indonesia, dan mengadakan sesi pelatihan bersama tim admin, operasional, maupun pimpinan hingga terbiasa memakai sistem baru.",
    },
  ],
};

export const closingCtaData = {
  title: "Siap membawa bisnis atau lembaga Anda ke satu ekosistem?",
  description:
    "Jadwalkan sesi demo & konsultasi 30 menit untuk membahas produk Matra yang cocok atau sistem custom sesuai alur kerja Anda.",
  primaryCta: "Jadwalkan Demo Gratis",
  secondaryCta: "Chat via WhatsApp",
};

export const marqueeModules: string[] = [
  "Aplikasi Web Custom",
  "Sistem Operasional & ERP",
  "CRM & Manajemen Klien",
  "Portal Mitra & Pelanggan",
  "LMS & Platform Edukasi",
  "Dashboard & Laporan Real-Time",
  "Persetujuan Berjenjang",
  "Notifikasi & Automasi WhatsApp",
  "Website & Katalog Bisnis",
  "Integrasi Payment Gateway",
  "Migrasi Spreadsheet & Data",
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
    entity: "Portal Klien Nusantara",
    event: "Pengajuan dokumen terverifikasi",
    meta: "Selesai",
  },
  {
    id: "sig-2",
    entity: "Kelas Batch 08",
    event: "Pendaftaran peserta baru masuk",
    meta: "+18 siswa",
  },
  {
    id: "sig-3",
    entity: "REQ-2026-114",
    event: "Disetujui Kepala Divisi",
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
    entity: "Gudang Bandung",
    event: "Pengingat stok menipis dikirim",
    meta: "85 dus",
  },
  {
    id: "sig-6",
    entity: "Kopi Rupa Roastery",
    event: "Notifikasi jadwal terkirim",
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
    "Setiap pengajuan, aktivitas pengguna, transaksi, hingga persetujuan lintas divisi mengalir ke satu pusat data secara real-time tanpa input berulang.",
  tabs: [
    {
      id: "sync",
      title: "Sinkronisasi Lintas Divisi",
      description:
        "Perubahan status di satu modul otomatis memperbarui data terkait di modul lain, dari portal pengguna hingga laporan operasional, tanpa rekonsiliasi manual.",
      caption: "Lintas modul tersinkron",
    },
    {
      id: "automation",
      title: "Otomasi & Deteksi Dini",
      description:
        "Sistem memantau tenggat waktu, batas ambang operasional, dan aturan persetujuan secara berkala lalu mengirim peringatan tepat waktu.",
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
