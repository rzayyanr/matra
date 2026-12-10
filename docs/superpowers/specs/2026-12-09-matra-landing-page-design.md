# Matra Landing Page — Design Specification

Date: 2026-12-09
Status: Approved

## 1. Brand & Positioning
- **Name:** Matra
- **Stage & Identity:** Early-stage Indonesian digital transformation startup & software studio founded by two engineers.
- **Positioning:** Hybrid — ready-to-use core ERP & CRM platform paired with custom software engineering and landing page / website development.
- **Language & Voice:** Modern, professional Bahasa Indonesia. Direct, concrete, active voice. Uses familiar operational terms (ERP, CRM, Workflow) without buzzwords, emojis, or fabricated social proof (no fake client logos or inflated metrics).
- **Primary Conversion:** "Jadwalkan Demo" modal (collects contact + scope chips and formats a pre-filled WhatsApp summary link) alongside direct WhatsApp consultation links.

## 2. Visual System (Pure Monochrome on White — Attio × Mobbin)
- **Canvas:** `#FFFFFF` (dominant pure white, no dark-mode auto-override)
- **Secondary Surfaces:** `#FAFAFA`, `#F5F5F5`
- **Hairline Borders & Editorial Rails:** `#EAEAEA` (default), `#D4D4D4` (hover/emphasis)
- **Primary Ink & Button Fill:** `#0A0A0A` (hover `#262626`, active `scale-[0.98]`)
- **Body Text:** `#525252`
- **Muted / Meta Text:** `#737373`
- **Micro-Color Policy:** No gradients, neon glows, or heavy drop shadows (`shadow-lg`/`shadow-xl` prohibited). Subtle semantic status colors (soft pastel pills / small status indicators) appear **only** inside the Hero Interactive Workspace Preview to keep focus on the product UI.
- **Typography:** `Geist` (`--font-geist-sans`, `-0.035em` headline tracking) and `Geist_Mono` (`--font-geist-mono`, `tabular-nums` for KPIs/Rupiah, sequential step numbers `01`–`04`, SKU/invoice codes).
- **Brand Mark:** Minimal 3-plane geometric architectural "M" SVG mark (`MatraLogo`), paired with `Matra` wordmark (`-0.03em` tracking).

## 3. Page & Component Architecture
1. **Sticky Navbar (`Navbar.tsx`)**: Logo left, 4 anchor links center (`Platform`, `Layanan Custom`, `Cara Kerja`, `FAQ`), `WhatsApp` + `Jadwalkan Demo` right, mobile drawer menu.
2. **Hero + Interactive Workspace Preview (`HeroSection.tsx`, `WorkspacePreview.tsx`)**:
   - Centered headline, concise subheadline, dual CTA.
   - Interactive faux-app window (`max-w-[1160px]` editorial rail) with 3 switchable modules:
     - `ErpView.tsx`: Inventory KPIs, live warehouse filter pills (`Semua Gudang`, `Jakarta Barat`, `Surabaya`, `Bandung`), SKU table.
     - `CrmView.tsx`: Pipeline summary KPIs + 4-column B2B deals Kanban (`Prospek`, `Proposal`, `Negosiasi`, `Closing`).
     - `FinanceView.tsx`: Cashflow KPIs, 6-month monochrome bar chart, recent invoices table.
3. **Platform Bento Grid (`PlatformBento.tsx`)**: Asymmetrical 12-column grid of 4 hairline-bordered cards with embedded micro-schematics (ERP node flow, CRM activity timeline, approval rule card, real-time KPI sparkline).
4. **Custom Services & Engineering Principles (`CustomServices.tsx`)**: 3-column hairline-divided grid (Sistem & Integrasi Custom, Landing Page & Website Bisnis, Migrasi & Pendampingan Data) with modal pre-fill triggers, plus 3 engineering principles.
5. **Process (`ProcessSection.tsx`)**: 4 sequential steps (`01`–`04`) in a hairline grid.
6. **FAQ (`FaqSection.tsx`)**: Split layout with borderless accordion separated by `1px solid #EAEAEA` bottom dividers and `+` / `−` toggles.
7. **Closing CTA & Footer (`ClosingCta.tsx`, `Footer.tsx`)**: Framed `#FAFAFA` closing panel + minimal footer.
8. **Demo Modal (`DemoModalProvider.tsx`, `DemoModal.tsx`)**: Accessible dialog with validation, scope chip selection, confirmation summary, and pre-filled WhatsApp deep link.

## 4. Configuration & Maintainability
- `src/config/site.ts`: Single source of truth for brand contact details (`whatsappNumber`, `email`, `location`), nav links, and WhatsApp URL builders.
- `src/data/landing.ts`: Centralized copywriting, Indonesian B2B demo datasets, services, process steps, and FAQs.

## 5. Verification Checklist
- `npm run lint` passes with zero errors/warnings.
- `npm run build` succeeds cleanly.
- Live browser audit at desktop (`1440×900`) and mobile (`375×812`): zero horizontal overflow, zero console/network errors, interactive verification of Workspace tabs + warehouse filters, FAQ accordion, and Demo modal validation + WhatsApp URL generation.
