# Matra Landing Page | Design Specification

Date: 2026-12-09
Last updated: 2026-12-11 (synced with `main` at `915280e`, PR #6 and #7)
Status: Approved

## 1. Brand & Positioning
- **Name:** Matra
- **Stage & Identity:** Early-stage Indonesian digital transformation startup & software studio founded by two engineers, based in Jakarta.
- **Positioning:** Hybrid: ready-to-use core ERP & CRM platform paired with custom software engineering and landing page / website development.
- **Language & Voice:** Modern, professional Bahasa Indonesia. Direct, concrete, active voice. Uses familiar operational terms (ERP, CRM, Workflow) without buzzwords, emojis, or fabricated social proof (no fake client logos or inflated metrics). Demo data inside previews is labeled as simulation ("Contoh data simulasi Matra").
- **Copy rule:** The em-dash character is never used in UI copy, metadata, code comments, or docs. Use commas, colons, pipes (`|`), or hyphens instead.
- **Primary Conversion:** "Jadwalkan Demo" modal (collects contact + scope chips and formats a pre-filled WhatsApp summary link) alongside direct WhatsApp consultation links.

## 2. Visual System (Pure Monochrome on White - Attio × Mobbin)
- **Tokens:** Declared as CSS variables in `src/app/globals.css` (`:root`) and mapped into Tailwind via `@theme inline`.
- **Canvas:** `#FFFFFF` (dominant pure white, no dark-mode auto-override)
- **Secondary Surfaces:** `#FAFAFA`, `#F5F5F5`
- **Hairline Borders & Editorial Rails:** `#EAEAEA` (default), `#D4D4D4` (hover/emphasis)
- **Primary Ink & Button Fill:** `#0A0A0A` (hover `#262626`, active `scale-[0.98]`)
- **Body Text:** `#525252`
- **Muted / Meta Text:** `#737373`
- **Editorial Rail Layout:** Every section uses one shared container: `max-w-[1760px]`, `lg:w-[94%]`, with vertical hairline rails (`lg:border-x #EAEAEA`) and horizontal `border-b` dividers between sections.
- **Color Policy:**
  - No colored gradients, neon glows, or Tailwind `shadow-lg`/`shadow-xl`. Only soft custom shadows at <=6% black opacity on floating surfaces (workspace frame, nav dropdown, closing CTA agenda card).
  - Monochrome-only decoration is allowed: grayscale aurora ribbons and a 48px architectural grid in the hero, falling hairline beams in the closing CTA, and white edge fade masks (`mask-fade-x`, `mask-fade-y`).
  - Semantic color appears **only** inside the Workspace Preview (soft status pills, stage dots, emerald "online" dot) and for form error text (`#9F2F2D`) in the Demo modal.
- **Typography:** `Geist` (`--font-geist-sans`, `-0.035em` hero headline tracking, `-0.03em` section headings) and `Geist_Mono` (`--font-geist-mono`, `tabular-nums` for KPIs/Rupiah, step numbers `01`-`03`, SKU/invoice codes, eyebrows).
- **Brand Mark:** Single-path organic "M" mark (viewBox `104 × 65.395`). Its geometry lives in `src/components/brand/matraMark.ts` (`MATRA_MARK_PATH`, `MATRA_MARK_VIEWBOX`) and is the source for every component that renders the mark:
  - `MatraLogo` renders it as inline SVG with `fill="currentColor"`. `size` sets the height and the width follows the native ratio (`size={24}` renders 38.16 × 24). Optional `showWordmark` adds the `Matra` wordmark (`-0.03em` tracking).
  - `SignalsCanvas` draws it in white via `Path2D`, centered on a `#0A0A0A` rounded 30px tile at 75% of the tile width, as the core node of the Arsitektur animation.
  - The favicon (`src/app/icon.svg`) is a static file, so it embeds its own copy of the path: white mark on a `#0A0A0A` 32px tile (`rx=7`) at the same 75% width. Update it together with `matraMark.ts` when the mark changes.

## 3. Motion System
- **Library:** `motion` (`motion/react`). `MotionProvider` wraps the app with `MotionConfig reducedMotion="user"`.
- **Primitives (`MotionPrimitives.tsx`):** `EASE_OUT_EXPO`, `SPRING_SNAPPY`, `VIEWPORT_ONCE`, `Reveal` (fade + rise on first view), `StaggerContainer` / `StaggerItem`.
- **CSS keyframes (`globals.css`):** marquee, signal roller, dash flow, falling beams, hero ribbons. All are disabled under `prefers-reduced-motion: reduce`. Marquee and signal roller pause on hover.
- **Auto-advance pattern:** Workspace Preview, Arsitektur tabs, and the closing CTA agenda cycle on a timer, show a linear progress bar under the active item, and pause on hover and under reduced motion. Manual selection stops autoplay where noted below. The Platform Bento schematics cycle continuously (no hover pause).

## 4. Routes

| Route | File | Content |
|---|---|---|
| `/` | `src/app/page.tsx` | Landing page (Section 5) |
| `/tentang` | `src/app/tentang/page.tsx` | `AboutSection` (visi, pendekatan, hasil) + `ClosingCta` |
| `/prinsip-kerja` | `src/app/prinsip-kerja/page.tsx` | Engineering principles page |
| `/partner` | `src/app/partner/page.tsx` | `PartnersSection` grid |
| `/partner/[slug]` | `src/app/partner/[slug]/page.tsx` | Partner detail, statically generated |

All routes render `Navbar` + `Footer`. Standalone pages use an `h1` for their title; landing sections use `h2`. The root layout sets `lang="id"`, Open Graph `locale: id_ID`, and wraps children in `MotionProvider` > `DemoModalProvider`.

## 5. Landing Page Architecture (`/`, top to bottom)
1. **Sticky Navbar (`Navbar.tsx`)**
   - Logo left. On `/` the logo smooth-scrolls to top and clears the hash; on other routes it links to `/`.
   - Center menu from `navItems` (`src/config/navigation.ts`): `Platform` (`/#platform`), `Arsitektur` (`/#arsitektur`), `Layanan Custom` (`/#layanan`), `Why Us?` dropdown, `FAQ` (`/#faq`).
   - `Why Us?` dropdown: `Tentang Matra` (`/tentang`), `Prinsip Kerja` (`/prinsip-kerja`), `Partner Kami` (`/partner`), each with a one-line description. All open in the same tab. Opens on hover or click; closes on Escape, outside pointer, or focus leaving.
   - Right: `WhatsApp` link + `Jadwalkan Demo` button.
   - Mobile (`< md`): drawer menu followed by the two CTAs. `Why Us?` is a collapsible dropdown (chevron, `aria-expanded` / `aria-controls`, animated height) that mirrors the desktop items with descriptions. Toggling the drawer or choosing a link closes the submenu.
2. **Hero (`HeroSection.tsx`)**: full-viewport banner (`100svh` minus navbar height) with `HeroAuroraBackground` (18 grayscale ribbons) and the architectural grid. Centered headline, subheadline, dual CTA (`Jadwalkan Demo`, `Konsultasi via WhatsApp`).
   - **Story video (`HeroStorySection.tsx`, `#cerita`)**: Remotion-rendered loop (16:9 from `md`, 4:5 below) between the banner and the preview. Plays muted only while at least 25% visible, has a `Jeda` / `Putar` button, and does not autoplay under reduced motion. Details in `2026-12-11-hero-story-video-design.md`.
   - **Preview band (`WorkspacePreviewSection.tsx`, `#preview`)**: `WorkspacePreview` inside the editorial rail, with a small scroll-linked parallax.
3. **Interactive Workspace Preview (`WorkspacePreview.tsx`)**
   - Faux app window: window chrome, URL label `app.matra.id / workspace`, tenant `PT Sinar Niaga`, `Auto` / `Jeda` autoplay toggle.
   - Three modules auto-cycle every 6.5 s. Manual tab or sidebar selection stops autoplay. A desktop sidebar (`lg+`) mirrors the tabs.
     - `ErpView.tsx`: Inventory KPIs, warehouse filter pills (`Semua Gudang`, `Jakarta Barat`, `Surabaya`, `Bandung`), filtered SKU table.
     - `CrmView.tsx`: Pipeline KPIs + 4-column B2B deals Kanban (`Prospek`, `Proposal`, `Negosiasi`, `Closing`).
     - `FinanceView.tsx`: Cashflow KPIs, 6-month monochrome income/expense bar chart, recent invoices table.
4. **Module Marquee (`ModuleMarquee.tsx`)**: Infinite horizontal strip of `marqueeModules` capability chips with edge fade masks.
5. **Platform Bento (`PlatformBento.tsx`, `#platform`)**: 12-column grid of 4 hairline cards (spans 7/5, then 5/7), each with a live micro-schematic:
   - `ERP Terintegrasi`: 3-node flow (Purchase Order > Penerimaan Stok > Faktur & Jurnal) cycling every 2.4 s.
   - `CRM & Pipeline Klien`: vertical auto-scrolling activity feed from `crmSignalFeed`.
   - `Automasi & Persetujuan`: 3-step approval rule card cycling every 2.2 s; clicking a step stops autoplay.
   - `Dashboard & Laporan Real-Time`: 3 KPI tiles + SVG sparkline drawn on view.
6. **Data Signals / Architecture (`DataSignalsSection.tsx`, `#arsitektur`)**: Split panel. Left: 3 tabs from `signalsArchitectureData` (`sync`, `automation`, `control`), auto-advancing every 6 s. Right: `SignalsCanvas`, a Canvas 2D animation per mode (`sync`: particle lanes and ripples into the Matra core, `automation`: radar rings with a rotating sweep, `control`: tilted orbital ellipses with depth-sorted nodes). DPR is capped at 2, it resizes via `ResizeObserver`, and it skips drawing while off-screen (`IntersectionObserver`).
7. **Custom Services (`CustomServices.tsx`, `#layanan`)**: 3-column hairline-divided grid (`Sistem & Integrasi Custom`, `Landing Page & Website Bisnis`, `Migrasi & Pendampingan Data`). Each column has an animated monochrome visual (`ServiceVisuals.tsx`), a numbered title, deliverables, and a `Diskusikan kebutuhan ini` link that opens the Demo modal pre-filled with the service's `defaultNeed`.
8. **FAQ (`FaqSection.tsx`, `#faq`)**: Split layout. Left: intro + `Tanya langsung lewat WhatsApp` link. Right: single-open accordion with `#EAEAEA` bottom dividers and a `+` icon that rotates 45° when open. The first item is open by default.
9. **Closing CTA (`ClosingCta.tsx`)**: Framed `#FAFAFA` panel with a vertical hairline grid and falling beams. Left: copy, dual CTA, three assurances (`Sesi 30 menit`, `Gratis tanpa komitmen`, `Langsung dengan engineer`). Right: `Alur Sesi Demo` agenda card (3 steps, cycling every 3.2 s; click stops autoplay) and weekly slot chips that open the Demo modal.
10. **Footer (`Footer.tsx`)**: Brand blurb + location; `Solusi` links; `Navigasi` (every `navItems` link in navbar order, with dropdown groups flattened, so `Tentang Matra`, `Prinsip Kerja`, and `Partner Kami` appear between `Layanan Custom` and `FAQ`); `Kontak` (`siteConfig.email`, WhatsApp link, formatted `whatsappDisplay`).

The engineering principles panel is no longer on the landing page; it lives on `/prinsip-kerja`, and `/tentang` links to it.

## 6. Demo Modal (`DemoModalProvider.tsx`, `DemoModal.tsx`)
- `useDemoModal().openDemoModal(defaultNeed?)` is available everywhere under the provider. Each open remounts the modal (incrementing `key`), so state always starts fresh.
- Dialog semantics: `role="dialog"`, `aria-modal`, labelled title, autofocus on the first field, Escape to close, body scroll lock restored on close.
- Fields: Nama (required), Perusahaan / Bisnis (required), Kontak WhatsApp atau email (required), Kebutuhan chips (`ERP`, `CRM`, `Sistem Custom`, `Landing Page`, at least one, `aria-pressed`), Catatan (optional).
- On valid submit: confirmation summary + WhatsApp deep link built with `buildDemoWhatsAppMessage` and `buildWhatsAppUrl`. No data is sent to a server.

## 7. Secondary Pages
- **`/tentang` (`AboutSection.tsx`, copy in `aboutData`)**: Three sections, then `ClosingCta`.
  - **Visi (`#tentang`):** eyebrow `Visi Kami`, `h1` vision statement ("Setiap bisnis yang sedang bertumbuh layak punya sistem yang rapi, bukan hanya perusahaan besar."), supporting paragraph, and a 3-item fact row (`dl`: location from `siteConfig.location`, what we build, how to start).
  - **Pendekatan (`#pendekatan`):** `h2` "Sistem yang menyesuaikan cara bisnis bekerja, bukan sebaliknya." Two hairline-split pillars (Platform ERP & CRM, Pengembangan custom) with chips and links to `/#platform` and `/#layanan`, then `Cara kami bekerja`: 4 numbered steps (Pemetaan alur, Mulai dari yang paling mendesak, Migrasi & go-live, Pendampingan) whose facts come from the FAQ and service copy.
  - **Hasil (`#hasil`):** split layout. Left: `h2` "Bisnis yang tumbuh tanpa kehilangan kendali atas operasionalnya.", paragraph, and links to `/#preview`, `/prinsip-kerja`, `/partner`. Right: a window-framed panel (workspace chrome + URL label) listing Stok, Penjualan, Arus kas with the same icons as the Workspace Preview tabs. No metrics are shown, so demo numbers never read as real results.
  - Heading order: `h1` > `h2` > `h3` > `h4`.
- **`/prinsip-kerja`**: `h1` `Cara kami membangun dan merawat sistem.` + `EngineeringPrinciplesPanel` (3 principles, icons `Blocks`, `LayoutGrid`, `Terminal`).
- **`/partner` (`PartnersSection.tsx`)**:
  - 2-column (mobile) / 4-column grid showing the first `partnersData.visibleCount` (7) partners plus an `N+` tile that opens a dialog with the rest (Escape / backdrop click closes).
  - Partners with a `logo` render `PartnerLogoTile`: emblem + wordmark painted through CSS masks (`PartnerLogo.tsx`) so the logo follows `currentColor`. On hover/focus the tile inverts (black background, white logo) and the logo follows the pointer with a spring-damped magnetic offset (max 5px, disabled under reduced motion).
  - Partners without a logo render a text tile (name if present, role, `Lihat` on hover).
- **`/partner/[slug]`**: `generateStaticParams` from `partnersData.partners`; unknown slugs call `notFound()`. Header: `Semua partner` back link, logo (if any), role, name, `about`, location and external website link. Body: `Yang kami bangun untuk mereka` with `built` text and a deliverables checklist. Empty fields fall back to placeholder copy.

## 8. Configuration & Content
- **`src/config/site.ts`**: Single source of truth for brand and contact data: `name`, `tagline`, `description`, `email` (`halo@matra.id`), `location`, `defaultWhatsAppMessage`, plus `buildWhatsAppUrl` and `buildDemoWhatsAppMessage`.
  - WhatsApp number comes from `NEXT_PUBLIC_WHATSAPP_NUMBER` (documented in `.env.example`). Non-digits are stripped; fewer than 9 digits falls back to `62811878525`. `whatsappDisplay` groups `62` numbers with a 9 to 11 digit local part (the fallback renders as `+62 811-878-525`); other prefixes render as `+<digits>`.
  - The value is inlined at build time: changing it requires a rebuild/redeploy.
- **`src/config/navigation.ts`**: `navItems: NavItem[]`, a union of direct links (`NavLinkItem`) and dropdown groups (`NavGroupItem`). Array order is menu order. Used by Navbar and Footer.
- **`src/data/landing.ts`**: Centralized copy and demo datasets: `heroData`, `workspaceTabs`, `erpPreviewData`, `crmPreviewData`, `financePreviewData`, `platformSectionData`, `customServicesData`, `principlesData`, `aboutData`, `partnersData`, `faqData`, `closingCtaData`, `marqueeModules`, `crmSignalFeed`, `signalsArchitectureData`.
- **Partners (`partnersData.partners: PartnerItem[]`)**: Required `id`, `slug`, `name`, `role`, `about`, `built`; optional `logo` (`emblemSrc`, `wordmarkSrc`), `location`, `website`, `deliverables`. Logo assets live in `public/partners/<slug>/` as transparent PNGs; only their alpha channel is used (mask).

## 9. Open Content Gaps
- Only `mash-studio` is a real partner. Entries `mitra-2` to `mitra-12` are placeholders with empty `name`, `about`, and `built`, and their detail pages show fallback copy.

## 10. Verification Checklist
- `npm run lint` passes with zero errors/warnings.
- `npm run build` succeeds cleanly, including static generation of every `/partner/[slug]`.
- Live browser audit at desktop (`1440×900`) and mobile (`375×812`): zero horizontal overflow, zero console/network errors.
- Interactive checks: Workspace tabs, autoplay toggle and warehouse filters; Platform Bento rule stepper; Arsitektur tabs + canvas (new mark centered in the core tile); FAQ accordion; closing CTA agenda; Navbar dropdown (hover, click, Escape, outside click); mobile drawer and its `Why Us?` dropdown (opens, closes, resets when the drawer toggles); partner grid `N+` dialog and logo hover; partner detail pages and 404 for unknown slugs; Demo modal validation, `defaultNeed` pre-fill, and WhatsApp URL generation.
- Reduced motion (`prefers-reduced-motion: reduce`): marquee, beams and ribbons stop; Workspace Preview, Arsitektur and agenda timers stop; the story video shows its poster until `Putar` is pressed; `SignalsCanvas` draws one static frame; content stays fully readable.
