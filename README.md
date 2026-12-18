<div align="center">

<img src=".github/assets/banner.webp" alt="HOVEST — Wear Your Narrative Streetwear Storefront" width="100%" />

<br /><br />

# **HOVEST™** — *Wear Your Narrative*

**Architectural Algerian streetwear storefront, interactive drop showcase, 58-wilaya COD checkout, and private operations studio — crafted in Oran 31000.**

<p>
  <img src="https://img.shields.io/badge/Next.js-16.5.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.3.1-0A5649?style=for-the-badge&logo=react&logoColor=F4F2ED" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-0E0F0E?style=for-the-badge&logo=tailwindcss&logoColor=C7B8EA" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/TypeScript-5-111211?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Locales-EN_%C2%B7_FR_%C2%B7_AR-C7B8EA?style=for-the-badge&labelColor=0A5649" alt="Trilingual EN FR AR" />
  <img src="https://img.shields.io/badge/Origin-Oran_31000%2C_DZ-0A5649?style=for-the-badge" alt="Oran 31000 Algeria" />
</p>

<p>
  <a href="#overview">Overview</a> •
  <a href="#core-features">Core Features</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#design-system">Design System</a> •
  <a href="#social-cards--seoaeo">Social Cards & SEO/AEO</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#getting-started">Getting Started</a>
</p>

</div>

---

<a id="overview"></a>

## Overview

**HOVEST™** is the flagship full-stack web platform and order-management studio for Algeria's architectural streetwear label based in **Oran (`35.6971° N, 0.6308° W`)**. Built with Next.js App Router, React 19, Motion, GSAP, and Tailwind CSS v4, the storefront delivers a tactile, editorial shopping experience tailored for non-technical buyers and collectors across all **58 Algerian wilayas** with **Cash on Delivery (COD)**.

<div align="center">
  <img src=".github/assets/stats.webp" alt="HOVEST Platform Key Metrics" width="100%" />
</div>

### Key Architectural Goals

- **Zero-Friction Algerian COD Flow:** Direct 1-click order drawer, interactive size & quantity selection, visual Stop-Desk vs Home delivery switcher across all 58 wilayas, automatic bundle savings (`-400 DZD` multi-piece promo), and instant thermal-inspired **Atelier Ticket** receipts with downloadable PNG export & WhatsApp sharing.
- **Trilingual First-Class Experience:** Default **English (`/en`)**, **French (`/fr`)**, and native **RTL Arabic (`/ar`)** routes with paired geometric & Arabic display typography (`Alexandria`, `IBM Plex Sans Arabic`).
- **Focused Product Taxonomy:** Dedicated `/drops` (active stock), `/archive` (past editions `2025–SS26`), `/lookbook` (studio editorials & community colorway poll), `/atelier` (340 GSM craftsmanship & ZR Express COD transparency), and `/track` (direct receipt & WhatsApp lookup).
- **Hardened Server APIs & Operations Console:** Cookie-authenticated HMAC-SHA256 admin workspace (`/[locale]/admin`), constant-time PIN verification, rate-limited endpoints, atomic JSON file storage (`.hovest-data/`), and optional Supabase + Telegram instant order notifications.

<div align="center">
  <img src=".github/assets/preview.webp" alt="HOVEST Storefront on Desktop Browser and Mobile Device" width="100%" />
</div>

---

<a id="core-features"></a>

## Core Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Storefront & Checkout Flow</h3>
      <ul>
        <li><strong>Hero Narrative Deck:</strong> Viewport-framed flagship showcase with live fabric telemetry ticker and quick drop navigation.</li>
        <li><strong>Active Drop & Colorway Matrix:</strong> 15 structured swatches for <em>Urban Legacy</em>, <em>New Person</em> heavy fleece, and signature starter packs.</li>
        <li><strong>Fit Concierge & Size Guide:</strong> Interactive height/weight & fit recommendation helper accessible directly on product cards and PDPs.</li>
        <li><strong>Slide-to-Confirm COD Checkout:</strong> 58-wilaya selector with live Stop-Desk / Home rates, promo code validation, and multi-item quantity controls.</li>
        <li><strong>Downloadable Atelier Ticket:</strong> Receipt card generated client-side (<code>receipt-png.ts</code>) with PNG export and WhatsApp handoff.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Motion, UI Craft & Accessibility</h3>
      <ul>
        <li><strong>Circular Theme Reveal:</strong> Smooth View Transitions API circular spread originating from the theme toggle button.</li>
        <li><strong>Motion & Scroll Physics:</strong> Scroll progress rail, subtle magnetic pills, spotlight hover cards, kinetic display typography, and Lenis smooth scrolling.</li>
        <li><strong>Command Search (⌘K / Ctrl+K):</strong> Instant keyboard-accessible overlay filtering drops, colorways, archives, and pages with tactile badges.</li>
        <li><strong>Hydration-Safe SSR:</strong> Deterministic locale rendering, strict <code>ltr</code>/<code>rtl</code> logical spacing, and reduced-motion support.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Backend, Security & Persistence</h3>
      <ul>
        <li><strong>Signed Admin Sessions:</strong> HMAC-SHA256 <code>HttpOnly</code> session cookies (<code>admin-auth.ts</code>) with timing-safe SHA-256 PIN comparison.</li>
        <li><strong>API Rate Limiting:</strong> Sliding-window protection (<code>rate-limit.ts</code>) across checkout orders, concierge queries, polls, VIP signups, and auth attempts.</li>
        <li><strong>Server-Derived Pricing:</strong> Order totals, wilaya shipping fees, and promo discounts verified server-side on <code>POST /api/orders</code>.</li>
        <li><strong>Atomic Storage + Cloud Ready:</strong> Zero-dependency local persistence in <code>.hovest-data/</code> with optional Supabase and Telegram bot hooks.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>SEO, AEO & Social Previews</h3>
      <ul>
        <li><strong>Dynamic Edge OG & Twitter Cards:</strong> Bespoke <code>1200×630</code> PNG cards generated per route, locale, and product slug via <code>next/og</code>.</li>
        <li><strong>Trilingual Hreflang Alternates:</strong> Canonical URLs & <code>en-DZ</code>, <code>fr-DZ</code>, <code>ar-DZ</code> alternate tags across every indexable route.</li>
        <li><strong>AI Engine Optimization (AEO):</strong> Structured <code>public/llms.txt</code> manifesto + JSON-LD <code>Organization</code>, <code>Product</code>, and <code>BreadcrumbList</code> schemas.</li>
        <li><strong>Admin Ops Console:</strong> Manage incoming orders, statuses, store promo config, and live analytics without exposing admin links in storefront UI.</li>
      </ul>
    </td>
  </tr>
</table>

---

<a id="architecture"></a>

## Architecture

```mermaid
flowchart TB
    subgraph Client ["Storefront & Motion Layer (Next.js App Router)"]
        direction LR
        Pages["/[locale] • /drops • /archive<br/>/lookbook • /atelier • /product/[slug]"]
        Checkout["/checkout • /track<br/>SlideToConfirm + AtelierTicket"]
        State["Zustand Store + Lenis<br/>Command Search • Theme Reveal"]
    end

    subgraph API ["Hardened API & Auth Layer (/api/*)"]
        direction LR
        OrdersAPI["POST /api/orders<br/>Server Price & Promo Check"]
        OpsAPI["/api/store-config • /api/vip<br/>/api/poll • /api/concierge"]
        AuthAPI["POST /api/admin/auth<br/>HMAC-SHA256 + Rate Limit"]
    end

    subgraph Data ["Persistence & Notifications"]
        direction LR
        LocalDB["hovest-db.ts<br/>Atomic .hovest-data JSON"]
        Cloud["Optional Supabase<br/>& Telegram Bot Alerts"]
    end

    subgraph Discovery ["SEO / AEO / Social Layer"]
        direction LR
        OG["1200x630 opengraph-image.tsx<br/>& twitter-image.tsx Fleet"]
        Meta["sitemap.ts • robots.ts<br/>manifest.ts • llms.txt • JSON-LD"]
    end

    Client --> API
    API --> Data
    Client -.-> Discovery
```

---

<a id="design-system"></a>

## Design System

Grounded in architectural brutalism meets heavyweight cotton craft — concrete cream daylight alternating with deep studio dark mode, anchored by HOVEST emerald and frosted lilac mailer accents.

### Color Palette Tokens (`src/app/globals.css`)

| Role | CSS Variable | Light / Primary | Dark Mode | Swatch |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--bg-canvas` | `#F4F2ED` | `#0E0F0E` | <img src="https://img.shields.io/badge/%23F4F2ED-F4F2ED?style=flat-square&labelColor=0E0F0E" alt="Canvas" /> |
| **Surface** | `--bg-surface` | `#E4E2DD` | `#171918` | <img src="https://img.shields.io/badge/%23E4E2DD-E4E2DD?style=flat-square&labelColor=171918" alt="Surface" /> |
| **Primary Ink** | `--ink-primary` | `#111211` | `#F4F2ED` | <img src="https://img.shields.io/badge/%23111211-111211?style=flat-square" alt="Ink" /> |
| **HOVEST Emerald** | `--brand-emerald` | `#0A5649` | `#0D6B5B` | <img src="https://img.shields.io/badge/%230A5649-0A5649?style=flat-square&labelColor=0D6B5B" alt="Emerald" /> |
| **Frosted Lilac** | `--accent-lilac` | `#C7B8EA` | `#B5A3E3` | <img src="https://img.shields.io/badge/%23C7B8EA-C7B8EA?style=flat-square&labelColor=B5A3E3" alt="Lilac" /> |
| **Signal Orange** | `--accent-signal` | `#D9421B` | `#E04F26` | <img src="https://img.shields.io/badge/%23D9421B-D9421B?style=flat-square&labelColor=E04F26" alt="Signal" /> |

### Typography Stack

| Channel | Typefaces | Usage |
| :--- | :--- | :--- |
| **Display & Logo** | `Syncopate` • `Michroma` | Hero titles, drop numbers, architectural wordmarks |
| **Body & UI** | `Plus Jakarta Sans` | Clean Latin copy, navigation, forms, and checkout labels |
| **Technical Mono** | `IBM Plex Mono` | 340 GSM specs, DZD pricing, wilaya codes, thermal tickets |
| **Arabic & RTL** | `Alexandria` • `IBM Plex Sans Arabic` | Native Arabic display headings, descriptions, and RTL UI |

---

<a id="social-cards--seoaeo"></a>

## Social Cards & SEO/AEO

Every shareable route generates its own `1200×630` PNG social card via `src/lib/og-helper.tsx` (`renderEditorialOgCard`) so links shared on WhatsApp, Instagram DMs, X/Twitter, Discord, and LinkedIn display live product photography and localized HOVEST branding:

| Route Pattern | Open Graph & Twitter Files | Card Focus |
| :--- | :--- | :--- |
| `/` & `/[locale]` | `src/app/opengraph-image.tsx` • `src/app/[locale]/opengraph-image.tsx` | Localized flagship banner (`URBAN LEGACY` + `NEW PERSON`) |
| `/[locale]/drops` | `src/app/[locale]/drops/opengraph-image.tsx` & `twitter-image.tsx` | Active FW26/27 Drops (`340 GSM` • `15 Colorways` • `58 Wilayas`) |
| `/[locale]/archive` | `src/app/[locale]/archive/opengraph-image.tsx` & `twitter-image.tsx` | Studio Editions `2025–SS26` gallery card |
| `/[locale]/lookbook` | `src/app/[locale]/lookbook/opengraph-image.tsx` & `twitter-image.tsx` | Oran Studio Lookbook editorial spread |
| `/[locale]/atelier` | `src/app/[locale]/atelier/opengraph-image.tsx` & `twitter-image.tsx` | 340 GSM Craftsmanship, Lilac Mailers & COD Delivery |
| `/[locale]/product/[slug]` | `src/app/[locale]/product/[slug]/opengraph-image.tsx` & `twitter-image.tsx` | Dynamic product photo, live stock/archive status, and DZD price |

- **Machine-Readable Endpoints:** `/robots.txt` (`robots.ts`), `/sitemap.xml` (`sitemap.ts`), `/manifest.webmanifest` (`manifest.ts`), and `/llms.txt` (`public/llms.txt`).

---

<a id="project-structure"></a>

## Project Structure

```text
.
├── .github/assets/                 # README banner, desktop/mobile preview & metrics cards
├── public/
│   ├── images/hovest/              # Brand marks (badge, logotypes) & editorial product media
│   └── llms.txt                    # AI Engine Optimization (AEO) brand & catalog summary
├── src/
│   ├── app/
│   │   ├── [locale]/               # Trilingual routes: en (default), fr, ar
│   │   │   ├── admin/              # PIN-gated Ops Dashboard
│   │   │   ├── archive/            # Sold-out & past editions showcase (+ OG/Twitter cards)
│   │   │   ├── atelier/            # Craftsmanship, sizing & COD details (+ OG/Twitter cards)
│   │   │   ├── checkout/           # Slide-to-confirm COD checkout & Atelier Ticket receipt
│   │   │   ├── drops/              # Active collection catalog (+ OG/Twitter cards)
│   │   │   ├── lookbook/           # Editorial lookbook & community colorway poll (+ OG/Twitter)
│   │   │   ├── product/[slug]/     # Dynamic PDP + fit concierge + dynamic product OG cards
│   │   │   └── track/              # Direct order receipt lookup & WhatsApp link
│   │   ├── api/                    # Orders, concierge, poll, store-config, vip, admin/auth
│   │   ├── globals.css             # Tailwind v4 design tokens & View Transition theme reveal
│   │   ├── manifest.ts             # PWA web app manifest
│   │   ├── opengraph-image.tsx     # Root 1200x630 Open Graph card (+ twitter-image.tsx)
│   │   ├── robots.ts               # Search crawler directives
│   │   └── sitemap.ts              # Dynamic localized XML sitemap
│   ├── components/
│   │   ├── admin/                  # OpsDashboard & order fulfillment controls
│   │   ├── motion/                 # KineticText, MagneticPill, MarqueeTicker, SlideToConfirm, Lenis
│   │   ├── seo/                    # JsonLd structured schema components
│   │   ├── storefront/             # HeroFlagship, ActiveDropShowcase, BagDrawer, AtelierTicket, CommandSearch
│   │   └── ui/                     # Accessible primitives (Button, Badge, HovestSelect, QuantityStepper)
│   ├── data/
│   │   ├── catalog.ts              # Product definitions, 15 colorways, specs & sizing tables
│   │   └── wilayas.ts              # All 58 Algerian wilayas with Stop-Desk & Home COD tariffs
│   └── lib/
│       ├── i18n/                   # Locale config (en, fr, ar) & complete trilingual dictionaries
│       ├── server/                 # admin-auth.ts, hovest-db.ts, rate-limit.ts
│       ├── store/                  # Zustand storefront cart & UI overlay state
│       ├── og-helper.tsx           # Shared 1200x630 Editorial OG ImageResponse builder
│       ├── receipt-png.ts          # Client-side thermal receipt PNG exporter
│       └── seo.ts                  # Canonical URL & hreflang builders
├── .env.example                    # Optional Supabase & Telegram notification keys
├── AGENTS.md                       # Next.js 16 project conventions
├── next.config.ts                  # Image, header & Next.js configuration
└── package.json                    # Dependencies & scripts (pnpm)
```

---

<a id="getting-started"></a>

## Getting Started

### Prerequisites

- **Node.js 20+** and **pnpm 10+** (`pnpm@10.30.1`)

### Installation & Local Development

```bash
# 1. Install dependencies
pnpm install

# 2. Configure optional environment variables
cp .env.example .env.local

# 3. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the storefront (`/en` default, plus `/fr` and `/ar`).

### Environment Variables

The storefront works out-of-the-box without external credentials using atomic server storage in `.hovest-data/`. Configure `.env.local` for production customization and integrations:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `HOVEST_ADMIN_PIN` | Optional | Admin Ops Console PIN (defaults to `31000` in development) |
| `HOVEST_SESSION_SECRET` | Recommended | Explicit secret used to sign HMAC-SHA256 admin session cookies |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical base URL for SEO/OG metadata (defaults to `https://hovest.dz`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL if enabling cloud database sync |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Supabase service role key for server-side order sync |
| `TELEGRAM_BOT_TOKEN` | Optional | Telegram Bot token for instant owner order notifications |
| `TELEGRAM_CHAT_ID` | Optional | Target Telegram chat ID for incoming order alerts |

### Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Runs Next.js development server with Turbopack |
| `pnpm build` | Builds optimized production bundle & static/dynamic OG cards |
| `pnpm start` | Serves the production Next.js application |
| `pnpm lint` | Runs ESLint across the repository |

---

<div align="center">

**HOVEST™ Streetwear Studio** — Oran 31000, Algeria

Instagram [`@hovesst`](https://instagram.com/hovesst) • TikTok [`@hovestt`](https://tiktok.com/@hovestt) • Web [`hovest.dz`](https://hovest.dz)

</div>
