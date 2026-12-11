# Matra Motion (Remotion)

Proyek video untuk "Video Cerita Matra": loop 20 detik (berantakan → Matra hadir → tur 5 halaman ERP). Desain lengkap: [`docs/superpowers/specs/2026-12-11-hero-story-video-design.md`](../docs/superpowers/specs/2026-12-11-hero-story-video-design.md).

Proyek ini terpisah dari aplikasi Next.js (punya `package.json`, ESLint, dan TypeScript sendiri) dan tidak ikut bundle situs. Hasil render disimpan di `../public/videos/hero-story/`.

## Menjalankan

```bash
cd motion
npm install
npx remotion skills add   # opsional: pasang Remotion Agent Skills untuk agen AI
npm run studio            # Remotion Studio untuk preview frame demi frame
```

| Script | Fungsi |
|---|---|
| `npm run studio` | Preview di Remotion Studio |
| `npm run render:desktop` | Render `desktop.mp4`, `desktop.webm`, `poster-desktop.webp` (1920×1080) |
| `npm run render:mobile` | Render `mobile.mp4`, `mobile.webm`, `poster-mobile.webp` (1080×1350) |
| `npm run render:all` | Keduanya |
| `npm run lint` | ESLint + TypeScript |

Render memakai lisensi gratis Remotion (`--license-key=free-license`), yang berlaku untuk tim maksimal 3 orang.

## Struktur

```
src/
  Root.tsx          Komposisi HeroStoryDesktop dan HeroStoryMobile (600 frame, 30 fps)
  HeroStory.tsx     Merangkai adegan + keyframe kamera per layout
  theme.ts          Warna, font, geometri dunia 1920×1080, timeline per frame
  data.ts           Semua teks dan angka simulasi
  anim.ts           Helper interpolasi, pegas, teks diketik
  components/ui.tsx Logo, status pill, label melayang, kursor, kartu
  scenes/           Chaos (babak 1), Transition (babak 2), AppWindow + pages/ (babak 3), Overlays
```

- Ubah teks atau angka di `src/data.ts`; ubah waktu di `T` pada `src/theme.ts`; ubah gerak kamera di `CAMERA` pada `src/HeroStory.tsx`.
- Logo diambil dari `../src/components/brand/matraMark.ts`, sumber yang sama dengan situs.
- Setelah mengubah apa pun, render ulang lalu cek ukuran file: target ≤ 3 MB (desktop) dan ≤ 2 MB (mobile) per format.
