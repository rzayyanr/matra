/**
 * Semua teks dan angka simulasi untuk video. Nama dibuat umum supaya terasa
 * universal untuk bisnis apa pun (spec bagian 2).
 */

export const CHAOS = {
  sheetNames: ["Rekap_Penjualan_FINAL_v3.xlsx", "Rekap_Penjualan_FINAL_v4.xlsx", "Rekap_Penjualan_FINAL_revisi.xlsx"],
  sheetRows: [
    ["Kode", "Produk", "Stok"],
    ["A-01", "Produk A", "420"],
    ["B-02", "Produk B", "36?"],
    ["C-03", "Produk C", "310"],
    ["D-04", "Produk D", "120"],
  ],
  chat: { from: "Tim Sales", text: "Barangnya masih ada? Pelanggan sudah nunggu." },
  email: {
    from: "Keuangan · 4 balasan",
    subject: "Re: Fwd: tagihan bulan ini (revisi)",
    preview: "Angkanya beda dengan file gudang, yang benar yang mana?",
  },
  sticky: "Pesanan #SO-1024 belum dicek gudang!",
  call: { title: "3 panggilan tak terjawab", from: "Gudang Utama" },
  note: "Total Rp 4.250.000",
  folder: "[BELUM LUNAS] Faktur",
  pdf: "INV-1024_final.pdf",
};

export const APP = {
  url: "app.matra.id",
  tenant: "Bisnis Anda",
  simulation: "Contoh data simulasi",
  nav: [
    { id: "dashboard", label: "Dashboard" },
    { id: "inventory", label: "Inventori" },
    { id: "sales", label: "Penjualan" },
    { id: "invoice", label: "Faktur & Keuangan" },
    { id: "approval", label: "Persetujuan" },
  ],
} as const;

export const DASHBOARD = {
  title: "Dashboard",
  subtitle: "Ringkasan hari ini · semua divisi",
  kpis: [
    { label: "Penjualan bulan ini", prefix: "Rp ", value: 248, suffix: " Jt", delta: "+12,4% dari bulan lalu" },
    { label: "Stok aktif", prefix: "", value: 1284, suffix: " SKU", delta: "3 gudang" },
    { label: "Kas masuk", prefix: "Rp ", value: 186, suffix: " Jt", delta: "+8,1% dari bulan lalu" },
  ],
  chartTitle: "Penjualan 6 bulan",
  months: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  bars: [0.52, 0.6, 0.57, 0.7, 0.78, 0.9],
  activityTitle: "Aktivitas terbaru",
  activity: [
    { text: "#SO-1024 dibuat", who: "Sales", tone: "blue" },
    { text: "Produk B menipis", who: "Gudang", tone: "amber" },
    { text: "INV-1023 lunas", who: "Keuangan", tone: "green" },
  ],
} as const;

export const INVENTORY = {
  title: "Inventori",
  subtitle: "Stok lintas gudang, diperbarui otomatis",
  filters: ["Semua gudang", "Gudang Utama", "Gudang Cabang"],
  columns: ["Produk", "Gudang", "Stok", "Status", "Pergerakan terakhir"],
  rows: [
    { name: "Produk A", wh: "Gudang Utama", stock: 420, tone: "green", status: "Aman", move: "+120 dari PO-0308" },
    { name: "Produk B", wh: "Gudang Utama", stock: 36, tone: "amber", status: "Menipis", move: "" },
    { name: "Produk C", wh: "Gudang Cabang", stock: 310, tone: "green", status: "Aman", move: "-18 untuk #SO-1019" },
    { name: "Produk D", wh: "Gudang Cabang", stock: 120, tone: "blue", status: "Dipesan", move: "Menunggu kiriman" },
    { name: "Produk E", wh: "Gudang Utama", stock: 264, tone: "green", status: "Aman", move: "-6 untuk #SO-1021" },
  ],
  focusMove: "-12 untuk #SO-1024",
  focusAfter: 24,
} as const;

export const SALES = {
  title: "Penjualan",
  subtitle: "Pipeline pesanan pelanggan",
  columns: ["Prospek", "Proposal", "Negosiasi", "Closing"],
  dots: ["#737373", "#2563EB", "#F59E0B", "#10B981"],
  cards: [
    { col: 0, who: "Pelanggan Baru", code: "#SO-1027", value: "Rp 18 Jt" },
    { col: 0, who: "Distributor Regional", code: "#SO-1029", value: "Rp 64 Jt" },
    { col: 1, who: "Pelanggan Ritel", code: "#SO-1025", value: "Rp 22 Jt" },
    { col: 2, who: "Pelanggan B2B", code: "#SO-1024", value: "Rp 48 Jt", focus: true },
    { col: 2, who: "Mitra Reseller", code: "#SO-1026", value: "Rp 31 Jt" },
    { col: 3, who: "Pelanggan Korporat", code: "#SO-1019", value: "Rp 96 Jt" },
  ],
} as const;

export const INVOICE = {
  title: "Faktur & Keuangan",
  subtitle: "Penagihan dan arus kas",
  code: "INV-1024",
  to: "Pelanggan B2B",
  order: "#SO-1024",
  items: [
    { name: "Produk A", qty: "20 unit", total: "Rp 30.000.000" },
    { name: "Produk B", qty: "12 unit", total: "Rp 18.000.000" },
  ],
  total: "Rp 48.000.000",
  cashTitle: "Kas masuk bulan ini",
  cashFrom: 186,
  cashTo: 234,
  months: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  bars: [0.48, 0.55, 0.5, 0.62, 0.66, 0.58],
  barTo: 0.82,
} as const;

export const APPROVAL = {
  title: "Persetujuan",
  subtitle: "Aturan: pembelian di atas Rp 25 Jt",
  code: "PR-0312",
  heading: "Permintaan pembelian",
  item: "Restock Produk B · 200 unit",
  amount: "Rp 32.000.000",
  from: "Diajukan oleh Gudang Utama",
  rule: "Nilai > Rp 25 Jt → perlu persetujuan Direktur",
  toast: "Disetujui · notifikasi terkirim ke Gudang Utama",
} as const;

export const LABELS = {
  dashboard: "Menyiapkan ringkasan…",
  inventory: "Stok diperbarui…",
  sales: "Pesanan dikonfirmasi…",
  invoiceA: "Faktur terkirim…",
  invoiceB: "Pembayaran diterima",
  approvalA: "Menunggu persetujuan…",
  approvalB: "Disetujui",
} as const;
