# Matra Landing

Website marketing untuk **Matra**, studio transformasi digital asal Indonesia. Matra menawarkan platform ERP & CRM siap pakai serta pengembangan sistem custom dan landing page. Seluruh copy situs berbahasa Indonesia. Konversi utama ada di modal "Jadwalkan Demo" yang menyusun pesan WhatsApp otomatis.

Spesifikasi desain lengkap (visual system, motion, arsitektur section, checklist verifikasi): [`docs/superpowers/specs/2026-12-09-matra-landing-page-design.md`](docs/superpowers/specs/2026-12-09-matra-landing-page-design.md).

## Stack

- Next.js 16.5 (App Router, `cacheComponents`, `partialPrefetching`) + React 19.3
- Tailwind CSS 4.3 via loader `@tailwindcss/turbopack`
- `motion` untuk animasi, `lucide-react` untuk ikon
- Font Geist dan Geist Mono (`next/font/google`)

Next.js 16 memiliki API dan konvensi yang berbeda dari versi lama. Sebelum menulis kode, baca dokumentasi versi terpasang di `node_modules/next/dist/docs/` (lihat `AGENTS.md`).

## Menjalankan

```bash
npm install
cp .env.example .env   # opsional, lihat bagian Environment
npm run dev            # http://localhost:3000
```

| Script | Fungsi |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Build produksi, termasuk static generation halaman partner |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | ESLint (`eslint-config-next`) |

Proyek ini belum memiliki test otomatis. Verifikasi dilakukan dengan lint, build, dan audit browser sesuai checklist di spec.

## Environment

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp bisnis, format internasional tanpa `+` atau spasi (contoh `6281234567890`). Bila kosong atau kurang dari 9 digit, dipakai fallback `62811878525`. |

Nilai ini di-inline ke bundle saat build, sehingga perubahan butuh build/deploy ulang. File `.env*` di-ignore git, kecuali `.env.example`.

## Halaman

| Route | Isi |
|---|---|
| `/` | Landing: Hero, Video Cerita Matra (`#cerita`), Workspace Preview interaktif (ERP, CRM, Keuangan), Module Marquee, Platform (`#platform`), Arsitektur Data (`#arsitektur`), Layanan Custom (`#layanan`), FAQ (`#faq`), Closing CTA |
| `/tentang` | Visi, pendekatan & cara kerja, hasil untuk bisnis, lalu CTA demo |
| `/prinsip-kerja` | Tiga prinsip engineering |
| `/partner` | Grid klien & partner |
| `/partner/[slug]` | Detail partner, di-generate statis dari data |

## Struktur

```
src/
  app/                 Route (layout, landing, tentang, prinsip-kerja, partner)
  config/
    site.ts            Brand, kontak, nomor WhatsApp, builder URL/pesan WhatsApp
    navigation.ts      Menu navbar (link langsung + dropdown "Why Us?")
  data/
    landing.ts         Semua copy dan data demo (hero, preview, layanan, partner, FAQ, dst.)
  components/
    brand/             MatraLogo, matraMark.ts (geometri mark, satu sumber untuk SVG & canvas)
    layout/            Navbar, Footer
    modal/             DemoModalProvider (useDemoModal), DemoModal
    motion/            MotionProvider, Reveal, Stagger, konstanta easing
    preview/           WorkspacePreview, ErpView, CrmView, FinanceView
    sections/          Section landing, halaman partner, dan visual pendukung
public/partners/<slug>/  Aset logo partner (emblem + wordmark)
public/videos/hero-story/  Hasil render video cerita (MP4 + poster WebP)
motion/                 Proyek video Remotion terpisah, lihat motion/README.md
docs/superpowers/specs/  Spesifikasi desain
```

## Mengubah konten

- **Copy dan data demo**: edit `src/data/landing.ts`. Komponen hanya membaca data dari file ini.
- **Kontak (email, lokasi, pesan default WhatsApp)**: edit `src/config/site.ts`. Nomor WhatsApp diatur lewat environment.
- **Menu navbar**: edit `navItems` di `src/config/navigation.ts`. Urutan array = urutan menu. Kolom "Navigasi" di footer otomatis memakai semua link yang sama, termasuk isi dropdown "Why Us?", dengan urutan yang sama.
- **Menambah partner**: isi entri di `partnersData.partners` (`id`, `slug`, `name`, `role`, `about`, `built`, opsional `logo`, `location`, `website`, `deliverables`). Simpan logo sebagai PNG transparan di `public/partners/<slug>/`. Logo dirender lewat CSS mask, jadi hanya bentuk (alpha) yang dipakai dan warnanya mengikuti tema monokrom. Halaman `/partner/<slug>` terbentuk otomatis saat build. Saat ini baru `mash-studio` yang terisi; `mitra-2` sampai `mitra-12` masih placeholder.

## Aturan penulisan

Jangan memakai karakter em-dash di copy UI, metadata, komentar kode, maupun dokumentasi. Gunakan koma, titik dua, `|`, atau tanda hubung biasa.
