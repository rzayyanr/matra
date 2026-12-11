# Video Cerita Matra (Remotion) | Design Spec

Tanggal: 2026-12-11
Status: Draft, menunggu review

## 1. Tujuan

Membuat video motion grafis berdurasi ±20 detik yang berputar berulang, dengan gaya hero video Ramp (ramp.com). Video menceritakan transformasi sebuah bisnis: dari operasional yang berantakan menjadi terkelola dengan Matra, lalu menampilkan halaman-halaman ERP Matra beserta fiturnya. Video ditampilkan sebagai section tersendiri di landing page, tepat di bawah banner hero.

Versi pertama (v1) adalah render video untuk direview. Integrasi ke situs dikerjakan setelah v1 disetujui (lihat bagian 8).

## 2. Keputusan brainstorming

| Topik | Keputusan |
|---|---|
| Cara pembuatan | Remotion (React → video), bukan komponen web yang dianimasikan langsung di halaman |
| Konsep | Cerita 3 babak: berantakan → Matra hadir → semua terkelola. Porsi terbesar untuk alur produk seperti hero Ramp |
| Nada data | Universal: nama umum (Pelanggan B2B, Produk A, #SO-1024), bukan nama perusahaan atau barang tertentu |
| Halaman di babak 3 | Dashboard, Inventori, Penjualan (CRM), Faktur & Keuangan, Persetujuan |
| Warna | Palet Matra (putih, abu, hitam `#0A0A0A`) ditambah warna status yang sudah dipakai Workspace Preview. Tidak ada warna aksen brand baru |
| Bahasa visual | Mengikuti Ramp: grid titik, kartu putih berbayangan lembut, satu elemen hitam sebagai pusat perhatian, label melayang dengan titik di keempat sudut |
| Letak | Section terpisah di bawah banner hero. Aurora hero tetap dipertahankan |

## 3. Pendekatan

1. **Komponen khusus video di proyek Remotion (dipilih).** Semua adegan dibangun ulang sebagai komponen Remotion yang digerakkan nomor frame (`useCurrentFrame`, `spring`, `interpolate`). Hasilnya deterministik, bisa dicek frame demi frame di Remotion Studio, dan tampilan UI bisa dibuat lebih sinematik daripada UI asli.
2. **Memakai ulang komponen preview situs (`ErpView`, `CrmView`, `FinanceView`) di dalam Remotion.** Ditolak: komponen itu bergantung pada timer, `motion/react`, dan state interaktif, sehingga tidak deterministik per frame dan render bisa berbeda-beda.
3. **Tangkapan layar situs yang dianimasikan sebagai gambar.** Ditolak: teks buram saat di-zoom, UI tidak bisa digerakkan per elemen, dan hasilnya kaku.

## 4. Storyboard (versi desktop, 30 fps, 600 frame)

Ritme: babak 1 cepat dan "ribut", babak 2 melambat dan tenang, babak 3 stabil dengan satu momen gerak per halaman.

### Babak 1: Berantakan (0:00-0:04)
- Panggung kosong berlatar `#FAFAFA` dengan grid titik. Artefak muncul satu per satu dengan pegas (sedikit overshoot), posisi miring dan tumpang tindih:
  - Spreadsheet `Rekap_Penjualan_FINAL_v3.xlsx` yang berlipat menjadi `v4` dan `FINAL_revisi`.
  - Chat: "Barangnya masih ada? Pelanggan sudah nunggu." dengan badge belum dibaca yang naik dari 12 ke 99+.
  - Email: "Re: Fwd: tagihan bulan ini (revisi)".
  - Nota kertas, folder `[BELUM LUNAS] Faktur`, catatan tempel "Pesanan #SO-1024 belum dicek gudang".
- Garis putus-putus menghubungkan artefak dan terus mengalir.
- Kamera mendorong perlahan (skala 1,00 → 1,06) untuk membangun ketegangan.

### Babak 2: Matra hadir (0:04-0:07)
- Semua artefak tertarik ke tengah dengan pegas, mengecil dan blur, berurutan cepat.
- Tile hitam logo Matra muncul di tengah dengan overshoot, berhenti sebentar, lalu membesar dan berubah bentuk menjadi jendela aplikasi Matra (perpindahan elemen yang sama, bukan potongan adegan).
- Gerak melambat. Latar dan grid tetap.

### Babak 3: Semua terkelola (0:07-0:20)
Jendela aplikasi: bilah atas (titik jendela, `app.matra.id`, nama tenant "Bisnis Anda"), sidebar berisi 5 menu, dan label kecil "Contoh data simulasi" di pojok bawah. Kamera bergeser dan memperbesar ke area yang sedang aktif, sementara menu aktif di sidebar ikut berpindah.

| Waktu | Halaman | Momen gerak | Label melayang |
|---|---|---|---|
| 0:07-0:09.5 | **Dashboard** | Tiga kartu KPI (Penjualan bulan ini, Stok aktif, Kas masuk) angkanya bergulir naik; grafik mini tergambar | `MENYIAPKAN RINGKASAN…` |
| 0:09.5-0:12 | **Inventori** | Kursor menyorot baris "Produk B" berstatus **Menipis** (kuning); stok berkurang karena dipesan #SO-1024 | `STOK DIPERBARUI…` |
| 0:12-0:14.5 | **Penjualan** | Kartu "Pelanggan B2B · #SO-1024" diseret kursor dari kolom Negosiasi ke Closing; titik berubah hijau | `PESANAN DIKONFIRMASI…` |
| 0:14.5-0:17 | **Faktur & Keuangan** | Faktur `INV-1024` terbit, status **Menunggu** → **Lunas** (hijau); batang arus kas bulan berjalan naik | `FAKTUR TERKIRIM…` |
| 0:17-0:19 | **Persetujuan** | Kartu permintaan pembelian; kursor mengklik "Setujui"; toast "Disetujui · notifikasi terkirim" | `MENUNGGU PERSETUJUAN…` → `DISETUJUI` |
| 0:19-0:20 | Penutup | Kamera mundur memperlihatkan seluruh jendela, tahan, lalu memudar ke panggung kosong (frame pertama) sehingga loop tidak terasa patah | - |

Semua angka adalah data simulasi di dalam UI produk, sesuai aturan situs bahwa data demo hanya muncul di dalam tampilan produk dan diberi label simulasi.

## 5. Sistem visual

### Warna
| Peran | Nilai |
|---|---|
| Latar panggung | `#FAFAFA`, grid titik `#EAEAEA` |
| Kartu dan jendela | `#FFFFFF`, garis `#EAEAEA`, bayangan lembut berlapis |
| Teks | `#0A0A0A` (utama), `#525252` (isi), `#737373` (meta) |
| Elemen utama | `#0A0A0A`: tile logo, kursor, label melayang, tombol utama |
| Status hijau (Lunas, Aman, Closing) | latar `#EDF3EC`, teks `#346538`, titik `#10B981` |
| Status kuning (Menunggu, Menipis, Negosiasi) | latar `#FBF3DB`, teks `#956400`, titik `#F59E0B` |
| Status biru (Dipesan, Proposal) | latar `#E1F3FE`, teks `#1F6C9F`, titik `#2563EB` |
| Status merah (Jatuh Tempo) | latar `#FDEBEC`, teks `#9F2F2D` |

### Tipografi
Geist dan Geist Mono, sama seperti situs. Angka memakai `tabular-nums`.

### Prinsip gerak
- Pegas (`spring`) untuk semua kemunculan dan perpindahan. Overshoot ringan hanya untuk momen penting (logo, kartu yang dipindah); sisanya tanpa overshoot.
- Stagger 3-5 frame antarelemen yang muncul bersamaan; gerakan saling tumpang tindih, tidak menunggu satu selesai.
- Kamera: transform skala dan posisi pada satu kontainer, dengan easing in-out.
- Kursor bergerak dengan lintasan melengkung dan sedikit melambat sebelum mengklik; klik ditandai riak kecil.
- Kedalaman: elemen yang diangkat (kartu yang diseret) bayangannya membesar.
- Label melayang: kotak dengan garis tipis, titik persegi di keempat sudut, teks kapital kecil `Geist Mono`, muncul dengan pegas dan teks mengetik.

### Logo
Path mark diambil dari `src/components/brand/matraMark.ts` (impor relatif dari proyek Remotion) supaya tetap satu sumber.

## 6. Format dan output

| | Desktop | Mobile |
|---|---|---|
| Ukuran | 1920×1080 (16:9) | 1080×1350 (4:5) |
| Komposisi | Artefak tersebar lebar; jendela aplikasi dengan sidebar | Artefak lebih sedikit (4); dunia 1920×1080 yang sama dengan kamera lebih dekat sehingga sidebar di luar bingkai; chip nama halaman di atas menggantikan sidebar |
| Durasi | 20 detik, 30 fps (600 frame) | Sama |
| Format | MP4 (H.264) | Sama |
| Target ukuran file | ≤ 3 MB | ≤ 2 MB |
| Poster | WebP dari frame 0:19 (kondisi terkelola) | Sama |

Lokasi file render: `public/videos/hero-story/` (`desktop.mp4`, `mobile.mp4`, `poster-desktop.webp`, `poster-mobile.webp`).

WebM (VP9) sempat dirender tetapi dibuang: di Chrome dan Edge pada mesin Windows uji, file VP9 (termasuk yang dienkode langsung dengan ffmpeg) gagal dengan `PIPELINE_ERROR_DECODE`, dan decode error tidak membuat browser jatuh ke `<source>` MP4. H.264 terdukung dan dipercepat hardware di semua browser target.

## 7. Struktur proyek Remotion

```
motion/                       # proyek terpisah, tidak ikut bundle Next.js
├── package.json              # remotion, @remotion/cli, @remotion/google-fonts, react
├── remotion.config.ts
└── src/
    ├── Root.tsx              # mendaftarkan HeroStoryDesktop dan HeroStoryMobile
    ├── HeroStory.tsx         # merangkai 3 babak via <Series>, menerima prop layout
    ├── theme.ts              # warna, font, konfigurasi pegas
    ├── data.ts               # semua teks dan angka simulasi
    ├── scenes/               # Chaos, Transition, Tour (+ satu file per halaman babak 3)
    └── components/           # Artifact*, AppWindow, Sidebar, Cursor, SelectionLabel, StatusPill, Camera
```

- Script: `npm run studio`, `npm run render:desktop`, `npm run render:mobile`, `npm run render:all` (dijalankan dari folder `motion/`).
- Remotion Agent Skills dipasang di `motion/` lewat `npx remotion skills add`.
- Aplikasi Next mengecualikan `motion/` dari `tsconfig.json` dan konfigurasi ESLint.
- Lisensi: Remotion gratis untuk perusahaan dengan maksimal 3 orang, termasuk penggunaan komersial. Bila tim Matra lebih dari 3 orang, perlu lisensi Company.

## 8. Integrasi ke situs (fase 2)

- **Urutan halaman**: banner hero (dengan aurora) → **section video** → Module Marquee → dan seterusnya. Workspace Preview interaktif yang semula ada setelah video dihapus (PR #10): isinya mengulang cerita jendela aplikasi yang sama dan memakai data simulasi berbeda (nama klien dan angka), sehingga membingungkan. Link "Lihat contoh workspace" di `/tentang` diganti "Lihat cara kerjanya" ke `/#cerita`.
- **Komponen** `HeroStorySection` (`#cerita`): eyebrow, judul "Dari berantakan, menjadi terkelola.", satu kalimat pengantar, lalu video dalam bingkai membulat berlatar `#FAFAFA`.
- **Perilaku video**:
  - `muted loop playsInline`, `preload="none"`, tanpa atribut `autoPlay`: pemutaran dimulai lewat `play()` dari IntersectionObserver, supaya video yang tersembunyi tidak ikut terunduh.
  - Dua elemen `<video>` (desktop dan mobile) yang ditampilkan bergantian lewat CSS breakpoint `md`. Pemutaran dikendalikan IntersectionObserver, sehingga hanya video yang terlihat yang diunduh dan diputar.
  - Berhenti saat kurang dari 25% terlihat, lanjut saat terlihat kembali.
  - Tombol Jeda/Putar di pojok bingkai (WCAG 2.2.2).
  - `prefers-reduced-motion`: tidak autoplay; tampil poster dengan tombol Putar.
- **Aksesibilitas**: `aria-label` pada video dan ringkasan cerita dalam teks tersembunyi visual untuk pembaca layar.
- **Data**: teks section disimpan di `src/data/landing.ts`, mengikuti pola yang sudah ada.

## 9. Di luar cakupan

- Warna aksen brand baru.
- Perubahan pada section Arsitektur dan aurora hero.
- Suara atau musik.
- Pemakaian video di halaman lain.

## 10. Verifikasi

**v1 (video):**
- Render desktop dan mobile berhasil; durasi 20 detik dan 600 frame.
- Frame kunci tiap babak diekspor sebagai gambar untuk direview; teks terbaca pada lebar tampil 1440px (desktop) dan 375px (mobile).
- Ukuran file sesuai target bagian 6.
- Awal dan akhir loop menyambung tanpa lompatan.

**Fase 2 (situs):**
- `npm run lint`, `npx tsc --noEmit`, dan `npm run build` lolos.
- Browser desktop 1440×900 dan mobile 375×812: video yang benar diputar, tidak ada scroll horizontal, tidak ada error console.
- Jeda/Putar, berhenti saat tidak terlihat, dan reduced motion diuji langsung.

## 11. Risiko

- **Kualitas render pertama**: v1 hampir pasti perlu beberapa putaran penyetelan timing dan komposisi sebelum terasa selevel Ramp.
- **Ukuran file**: video UI dengan banyak teks halus bisa besar; diatasi dengan bitrate terkontrol dan latar polos.
- **Teks tertanam di video**: perubahan copy atau angka berarti render ulang.
- **Lisensi Remotion**: perlu dicek ulang bila jumlah tim bertambah di atas 3 orang.
