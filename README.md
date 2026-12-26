<a id="top"></a>

<div align="center">

<img src=".github/assets/banner.webp" alt="HOVEST - Wear Your Narrative Streetwear Storefront" width="100%" />

<br /><br />

# **HOVEST™** - *Wear Your Narrative*

**Architectural Algerian streetwear storefront, interactive drop showcase, 69-wilaya COD checkout, and private operations studio - crafted in Oran 31000.**

<p>
  <a href="https://hovest.vercel.app/en"><img src="https://img.shields.io/badge/Live_Store-hovest.vercel.app-0A5649?style=for-the-badge&logo=vercel&logoColor=F4F2ED" alt="Live on Vercel" /></a>
  <img src="https://img.shields.io/badge/Next.js-16.5.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.3.1-0A5649?style=for-the-badge&logo=react&logoColor=F4F2ED" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-0E0F0E?style=for-the-badge&logo=tailwindcss&logoColor=C7B8EA" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/PWA-Standalone_%26_Offline-0A5649?style=for-the-badge&labelColor=111211" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Locales-EN_%C2%B7_FR_%C2%B7_AR-C7B8EA?style=for-the-badge&labelColor=0A5649" alt="Trilingual EN FR AR" />
  <img src="https://img.shields.io/badge/Origin-Oran_31000%2C_DZ-0A5649?style=for-the-badge" alt="Oran 31000 Algeria" />
</p>

<p>
  <a href="#overview">Overview</a> •
  <a href="#screens">Screens</a> •
  <a href="#core-features">Core Features</a> •
  <a href="#admin-operations-studio">Admin Studio</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#design-system">Design System</a> •
  <a href="#social-cards--seoaeo">SEO / AEO</a> •
  <a href="#project-structure">Structure</a>
</p>

</div>

---

<a id="overview"></a>

## Overview

**HOVEST™** is the flagship full-stack web platform and order-management studio for Algeria's architectural streetwear label based in **Oran (`35.6971° N, 0.6308° W`)**. Built with Next.js App Router, React 19, Motion, GSAP, and Tailwind CSS v4, the storefront delivers a tactile, editorial shopping experience tailored for mobile-first buyers and collectors across all **69 Algerian wilayas** with **Cash on Delivery (COD)**.

<div align="center">
  <img src=".github/assets/stats.webp" alt="HOVEST Platform Key Metrics" width="100%" />
</div>

### Key Architectural Highlights

- **Zero-Friction Algerian COD Flow:** Action-first Bag drawer with ready-to-dispatch quick picks, interactive size & quantity selection, visual Stop-Desk vs Home delivery switcher across all 69 wilayas, automatic multi-piece bundle savings (`-400 DZD`), and thermal-inspired **Atelier Ticket** receipts with PNG export & WhatsApp sharing.
- **Trilingual First-Class Experience:** Default **English (`/en`)**, **French (`/fr`)**, and native **RTL Arabic (`/ar`)** routes with paired geometric & Arabic display typography (`Alexandria`, `IBM Plex Sans Arabic`) and dedicated RTL marquee keyframes.
- **Verified COD Social Proof:** Curated 3-card initial delivery grid (`CommunityProofStrip`) with controlled `+3 Load More` expansion, customer fit telemetry (`height · weight · size`), clickable photo lightbox verification, and a filterable slide-over `ReviewsDrawer`.
- **Dynamic Product Categories & Adaptive Sizing:** Admin-managed EN/FR/AR categories (`apparel`, `one-size`, `dimensions`) sync live across `/drops`, `/archive`, `CommandSearch`, and product pages - automatically hiding boxy hoodie charts for caps, bags, and accessories.
- **Official ZR Express Network Data:** All **69 Algerian wilayas** synced against **80 official ZR Express hubs & pickup offices** (`src/data/zr-desks.ts`), with live Stop-Desk vs Home availability, office phones, and Google Maps links.
- **Isolated Private Operations Studio & Hardened APIs:** Dedicated Shopify-style admin shell (`/[locale]/admin`, `noindex`, zero storefront footer/bag/VIP box) with collapsible sidebar, cookie-authenticated HMAC-SHA256 sessions (fail-closed in production), timing-safe PIN verification, rate-limited endpoints, atomic persistence, and Telegram + Supabase integrations.

<div align="center">
  <img src=".github/assets/preview.webp" alt="HOVEST Storefront on Desktop Browser and Mobile Device" width="100%" />
</div>

---

<a id="screens"></a>

## Screens Showcase

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Active Drops & Product Detail</h3>
      <img src=".github/assets/screen-catalog.webp" alt="HOVEST Active Drops Catalog and Product Detail Page" width="100%" />
      <p>
        Live stock catalog (<code>/drops</code>) and interactive product detail view (<code>/product/urban-legacy</code>) with 15-colorway switching, boxy garment measurements, and inline ZR Express tariff estimation.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>69-Wilaya COD Checkout & Action Bag</h3>
      <img src=".github/assets/screen-checkout.webp" alt="HOVEST Slide-to-Confirm COD Checkout and Bag Drawer" width="100%" />
      <p>
        Distraction-free Cash on Delivery checkout with automatic Stop-Desk vs Home savings, promo validation, <code>SlideToConfirm</code> gesture, and an action-first Bag drawer with in-stock quick picks even when empty.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Verified COD Reviews & Arabic RTL</h3>
      <img src=".github/assets/screen-social-rtl.webp" alt="HOVEST Verified COD Reviews Drawer and Arabic RTL Mobile Storefront" width="100%" />
      <p>
        Filterable <code>ReviewsDrawer</code> (<em>All</em>, <em>With photos</em>, <em>By drop</em>, <em>Bundles</em>) backed by wilaya delivery speed & fit telemetry, paired with full RTL Arabic navigation and <code>Alexandria</code> quick pills.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Oran Lookbook & Atelier Standards</h3>
      <img src=".github/assets/screen-editorial.webp" alt="HOVEST Lookbook and Atelier Craftsmanship Pages" width="100%" />
      <p>
        Interactive Oran studio lookbook with community drop polling alongside transparent 340 GSM fleece care, 48-hour size exchange, and open-before-pay COD guarantees.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Order Tracking & Studio Archive</h3>
      <img src=".github/assets/screen-track-archive.webp" alt="HOVEST Order Tracking Receipt Lookup and Archive 2025-SS26 Gallery" width="100%" />
      <p>
        Phone & order-reference receipt lookup (<code>/track</code>) syncing live dispatch status and <strong>Atelier Ticket</strong> downloads, paired with the <code>2025–SS26</code> archive catalog & restock waitlist (<code>/archive</code>).
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Fit & ZR Concierge + Isolated Auth Gate</h3>
      <img src=".github/assets/screen-tools-admin.webp" alt="HOVEST Fit Concierge Drawer and Isolated Admin Auth Gate" width="100%" />
      <p>
        Step-by-step sizing & wilaya tariff calculator (<code>FitConciergeDrawer</code>) paired with the isolated PIN-gated <strong>HOVEST Studio Admin</strong> lock screen - zero storefront chrome, zero exposed hints, and fail-closed HMAC-SHA256 sessions.
      </p>
    </td>
  </tr>
</table>

---

<a id="core-features"></a>

## Core Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Storefront & Conversion UX</h3>
      <ul>
        <li><strong>Hero Narrative Deck:</strong> Full-viewport editorial photography with dual-layer directional contrast scrims, manual look switching, and a balanced 3-pill mobile quick bar.</li>
        <li><strong>Active Drop & Colorway Matrix:</strong> 15 structured swatches for <em>Urban Legacy</em>, <em>New Person</em> heavy fleece, and signature starter packs.</li>
        <li><strong>Fit Concierge & Size Guide:</strong> Interactive height/weight & boxy fit calculator paired with live wilaya Stop-Desk / Home pricing.</li>
        <li><strong>Slide-to-Confirm COD Checkout:</strong> 69-wilaya selector, promo code validation, multi-item bundle discount, and downloadable PNG Atelier Ticket receipts.</li>
        <li><strong>Action-First Bag Drawer:</strong> Undo-removal toast, live bundle progress bar, and curated in-stock quick picks when empty.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Motion, Social Proof & Accessibility</h3>
      <ul>
        <li><strong>Verified COD Social Proof:</strong> Curated 3-card initial grid with <code>+3 Load More</code>, clickable photo lightbox, and category/photo filters inside <code>ReviewsDrawer</code>.</li>
        <li><strong>Progressive Web App (PWA):</strong> Installable app shell (<code>manifest.webmanifest</code>, <code>sw.js</code>, offline fallback, safe-area iOS header coverage, and iOS Add-to-Home-Screen guide).</li>
        <li><strong>Circular Theme Reveal & Motion Physics:</strong> Smooth View Transitions API circular spread, scroll progress rail, magnetic pills, kinetic display typography, and Lenis smooth scrolling.</li>
        <li><strong>Dynamic Category Filters & Search:</strong> Live category chips across <code>/drops</code> and <code>/archive</code> synced from admin config, paired with category-aware Command Search (<code>⌘K</code> / <code>Ctrl+K</code>) filtering pieces, colorways, categories, and wilayas.</li>
        <li><strong>Hydration-Safe Trilingual RTL:</strong> Deterministic SSR across <code>en</code>, <code>fr</code>, and <code>ar</code>, RTL-specific marquee keyframes, and reduced-motion support.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Backend, Security & Persistence</h3>
      <ul>
        <li><strong>Cookie-Only Admin Sessions (Fail-Closed):</strong> Signed HMAC-SHA256 <code>HttpOnly</code> session cookies (<code>admin-auth.ts</code>, no header-PIN bypass) with timing-safe SHA-256 PIN verification, <code>Sec-Fetch-Site</code> + same-origin CSRF checks (including multi-value <code>x-forwarded-host</code>), <code>Cache-Control: no-store</code> on sensitive endpoints, and production fail-closed protection when <code>HOVEST_ADMIN_PIN</code> is unset.</li>
        <li><strong>Strict Config & Client-Privacy Guards:</strong> Category slug sanitization (blocking reserved/prototype-pollution IDs), in-use deletion guards, safe image URL checks (<code>/</code> or <code>https://</code> only), hex swatch validation, server-side order size snapping, and zero <code>localStorage</code> persistence for <code>orders</code>, <code>vipLeads</code>, and <code>promoCodes</code> (cleared on Lock or <code>401</code>).</li>
        <li><strong>API Rate Limiting:</strong> Sliding-window protection (<code>rate-limit.ts</code>) across checkout orders, concierge queries (<code>40/5m</code>), polls, VIP signups, and auth attempts (<code>5/15m</code>).</li>
        <li><strong>Server-Derived Pricing:</strong> Order totals, wilaya shipping fees, canonical <code>wilayaName</code>, and promo discounts verified server-side on <code>POST /api/orders</code>.</li>
        <li><strong>Atomic Storage + Cloud Ready:</strong> Local atomic persistence with optional Supabase sync and Telegram bot order alerts.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>SEO, AEO & Social Previews</h3>
      <ul>
        <li><strong>Dynamic Edge OG & Twitter Cards:</strong> Bespoke <code>1200×630</code> PNG cards generated per route, locale, and product slug via <code>next/og</code>.</li>
        <li><strong>Trilingual Hreflang Alternates:</strong> Canonical URLs & <code>en-DZ</code>, <code>fr-DZ</code>, <code>ar-DZ</code> alternate tags across every indexable route.</li>
        <li><strong>AI Engine Optimization (AEO):</strong> Structured <code>public/llms.txt</code> manifesto + JSON-LD <code>Organization</code>, <code>Product</code>, and <code>BreadcrumbList</code> schemas.</li>
        <li><strong>Zero-Leak Public UI:</strong> Admin routes are excluded from public storefront navigation, isolated from storefront chrome via <code>StorefrontChrome</code>, marked <code>noindex, nofollow</code>, and disallowed in <code>robots.ts</code> alongside <code>/*/checkout</code>, <code>/*/track</code>, and <code>/api/</code>.</li>
      </ul>
    </td>
  </tr>
</table>

---

<a id="admin-operations-studio"></a>

## Admin Operations Studio & API Surface

The private operations dashboard (`/[locale]/admin` → `OpsDashboard`) runs inside an **isolated app shell** (`StorefrontChrome` strips the public navbar, marketing footer, VIP signup form, Bag drawer, Fit Finder, Command Search, and scroll rail) with `noindex, nofollow` metadata. On desktop it uses a collapsible left sidebar (`240px` ↔ `72px` icon rail) and on mobile an RTL-aware slide-over navigation drawer, paired with a contextual sticky top bar and a Shopify-style **Sticky Unsaved Changes Bar** (`Discard` / `Save Changes`).

### Authentication & Security Model
1. **Isolated PIN Gate (`POST /api/admin/auth`):** Centered lock screen (no exposed PIN hints) validating the owner PIN via SHA-256 `timingSafeEqual` (`admin-auth.ts`), `Sec-Fetch-Site` + same-origin CSRF checks, rate limiting (`5` attempts per `15` minutes per IP), and failing closed with `503` in production if `HOVEST_ADMIN_PIN` is unset.
2. **Signed `HttpOnly` Cookie (`hovest_admin_session`):** Issues a 7-day HMAC-SHA256 signed session token (cookie-only, no `x-admin-pin` header fallback, `Cache-Control: no-store`). Raw PINs and privileged admin datasets (`orders`, `vipLeads`, `promoCodes`) are never persisted in browser storage and are cleared via `clearPrivateData()` on Lock or `401`.

<div align="center">
  <img src=".github/assets/screen-admin-studio.webp" alt="HOVEST Isolated Shopify-Style Admin Console Overview with Sample Orders" width="100%" />
</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/assets/screen-admin-catalog.webp" alt="HOVEST Admin Catalog, Dynamic Categories and 15 Colorways" width="100%" />
      <p align="center"><sub><strong>Catalog & Dynamic Categories</strong> - Inline pricing, category reassignment, 15+ color swatches, quick <code>+</code> color add & 2-step delete safety.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src=".github/assets/screen-admin-zr.webp" alt="HOVEST Admin ZR Express 80 Official Desks Directory" width="100%" />
      <p align="center"><sub><strong>ZR Express Network</strong> - 69-wilaya tariff editor & searchable directory of all 80 official hubs/pickup desks with phone & Google Maps links.</sub></p>
    </td>
  </tr>
</table>

### 8-Section Studio Workflow
| Section | Operational Capabilities |
| :--- | :--- |
| **1. Overview** | Actionable KPI cards (*Needs Confirmation*, *Confirmation Rate*, *Active COD Revenue*, *Sold-Out Colors*), quick-action shortcuts, **Urgent Call Queue** (1-tap phone call & WhatsApp confirmation), and **Top Wilayas** ranking. |
| **2. Orders** | Search by name/phone/wilaya/`HV-` code, 5-stage status transitions (`To Confirm` → `Confirmed` → `Packed` → `ZR Express` → `Delivered` / `Cancelled`), inline tracking code & note editing, manual Instagram/WhatsApp order entry, 1-click WhatsApp confirmation message, and **ZR Express CSV export** with formula-injection sanitization (`=`, `+`, `-`, `@`, tab, CR). |
| **3. Catalog** | Search & category filter, **New Piece** builder with 15 studio preset swatches + custom EN/FR/AR colorways (color picker, hex validation, image URL, default swatch, GSM & collection), inline price edits, `active` vs `archive` toggle, per-colorway stock toggle + quick `+` colorway add, and 2-step **Delete Piece** confirmation. |
| **4. Categories** | Full EN/FR/AR category CRUD (up to `40` categories) with per-category sizing mode (`apparel` `S-XL`, `one-size`, `dimensions`), live storefront sync, and in-use deletion guards. |
| **5. Promos** | Create fixed-amount (`DZD`) or percentage (`%`) promo codes and toggle active campaigns in real time. |
| **6. VIP & Poll** | Live community next-colorway poll vote breakdown + searchable VIP waitlist and sold-out restock alert contacts with 1-click clipboard export. |
| **7. ZR Express** | 4 official network KPIs (`80` desks, `5 kg` included / `30 kg` max, `150,000 DZD` COD cap, `08:00-20:00 7/7`), pill switcher (`Tariffs (69)` \| `Desks (80)`), batch-saved 69-wilaya tariff table with floating **Discard / Save Changes** bar, and searchable directory of all **80 official hubs & pickup offices** with phones and Google Maps links. |
| **8. Settings** | Studio WhatsApp confirmation contact, EN/FR/AR language pill switcher, light/dark appearance toggle, **Lock Console**, and server-enforced rules & security status summary. |

### API Endpoints

| Endpoint | Methods | Purpose |
| :--- | :--- | :--- |
| `/api/admin/auth` | `GET`, `POST`, `DELETE` | Check session status, unlock via PIN (cookie-only `HttpOnly` HMAC, `no-store`, fail-closed in prod), and lock/logout. |
| `/api/orders` | `GET`, `POST`, `PATCH` | Phone/code order lookup (public), server-priced COD order creation (`no-store`, canonical `wilayaName`, `ONE_SIZE` & valid-size snapping, Telegram alert), and admin pipeline updates (`0–5,000,000 DZD` bounds, `no-store`). |
| `/api/store-config` | `GET`, `PATCH` | Public `GET` returns live categories/catalog/wilayas and active promos only (`usageCount: 0`, `s-maxage=30`); authenticated `GET ?scope=admin` returns full config (`no-store`); hardened admin `PATCH` (slug, hex, image URL & orphan-category checks). |
| `/api/concierge` | `POST` | Same-origin, rate-limited (`40/5m`) server-side boxy hoodie sizing recommendation (`S`–`XL`) + wilaya ZR Express fee & ETA trace. |
| `/api/poll` | `GET`, `POST` | Community next-colorway vote tally and rate-limited vote switching. |
| `/api/vip` | `GET`, `POST` | VIP & restock contact capture (public, `no-store`) and authenticated admin lead retrieval. |

---

<a id="architecture"></a>

## Architecture

```mermaid
flowchart TB
    subgraph Client ["Storefront & Motion Layer (Next.js App Router)"]
        direction LR
        Pages["/[locale] • /drops • /archive<br/>/lookbook • /atelier • /product/[slug]"]
        Proof["CommunityProofStrip + ReviewsDrawer<br/>FitConcierge + Action BagDrawer"]
        Checkout["/checkout • /track • /admin<br/>SlideToConfirm + AtelierTicket + OpsDashboard"]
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
        LocalDB["hovest-db.ts<br/>Atomic JSON Storage"]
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

Grounded in architectural brutalism meets heavyweight cotton craft - concrete cream daylight alternating with deep studio dark mode, anchored by HOVEST emerald and frosted lilac mailer accents.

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
| **Arabic & RTL** | `Alexandria` • `IBM Plex Sans Arabic` | Native Arabic display headings, mobile quick pills, descriptions, and RTL UI |

---

<a id="social-cards--seoaeo"></a>

## Social Cards & SEO/AEO

Every shareable route generates its own `1200×630` PNG social card via `src/lib/og-helper.tsx` (`renderEditorialOgCard`) so links shared on WhatsApp, Instagram DMs, X/Twitter, Discord, and LinkedIn display live product photography and localized HOVEST branding:

| Route Pattern | Open Graph & Twitter Files | Card Focus |
| :--- | :--- | :--- |
| `/` & `/[locale]` | `src/app/opengraph-image.tsx` & `twitter-image.tsx` • `src/app/[locale]/opengraph-image.tsx` & `twitter-image.tsx` | Localized flagship banner (`URBAN LEGACY` + `NEW PERSON`) |
| `/[locale]/drops` | `src/app/[locale]/drops/opengraph-image.tsx` & `twitter-image.tsx` | Active FW26/27 Drops (`340 GSM` • `15 Colorways` • `69 Wilayas`) |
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
├── .github/assets/                 # README banner, stats, preview & multi-screen showcase assets
├── public/
│   ├── icons/                      # Standard (192/512) & maskable (512) PNG PWA launcher icons
│   ├── images/hovest/              # Brand marks (badge, logotypes) & editorial product media
│   ├── llms.txt                    # AI Engine Optimization (AEO) brand & catalog summary
│   ├── offline.html                # Self-contained EN/FR/AR (RTL) offline fallback shell
│   └── sw.js                       # Production service worker (Network-First pages + SWR media)
├── src/
│   ├── app/
│   │   ├── [locale]/               # Trilingual routes: en (default), fr, ar
│   │   │   ├── admin/              # Isolated, noindex PIN-gated Ops Studio (8 sections)
│   │   │   ├── archive/            # Sold-out & past editions showcase (+ OG/Twitter cards)
│   │   │   ├── atelier/            # Craftsmanship, sizing & COD details (+ OG/Twitter cards)
│   │   │   ├── checkout/           # Slide-to-confirm COD checkout & Atelier Ticket receipt
│   │   │   ├── drops/              # Active collection catalog (+ OG/Twitter cards)
│   │   │   ├── lookbook/           # Editorial lookbook & community colorway poll (+ OG/Twitter)
│   │   │   ├── product/[slug]/     # Dynamic PDP + fit concierge + dynamic product OG cards
│   │   │   └── track/              # Direct order receipt lookup & WhatsApp link
│   │   ├── api/                    # Orders, concierge, poll, store-config, vip, admin/auth
│   │   ├── globals.css             # Tailwind v4 tokens, RTL keyframes & View Transition reveal
│   │   ├── manifest.ts             # PWA web app manifest
│   │   ├── opengraph-image.tsx     # Root 1200x630 Open Graph card (+ twitter-image.tsx)
│   │   ├── robots.ts               # Search crawler directives
│   │   └── sitemap.ts              # Dynamic localized XML sitemap
│   ├── components/
│   │   ├── admin/                  # OpsDashboard & order fulfillment controls
│   │   ├── motion/                 # KineticText, MagneticPill, MarqueeTicker, SlideToConfirm, Lenis
│   │   ├── pwa/                    # PwaRuntime connectivity/update pills, iOS guide & install button
│   │   ├── seo/                    # JsonLd structured schema components
│   │   ├── storefront/             # StorefrontChrome, HeroFlagship, BagDrawer, CommunityProofStrip, ReviewsDrawer, CommandSearch
│   │   └── ui/                     # Accessible primitives (Button, Badge, portaled HovestSelect, QuantityStepper)
│   ├── data/
│   │   ├── catalog.ts              # Dynamic categories, sizing modes, products, 15 colorways & sizing tables
│   │   ├── reviews.ts              # Verified COD customer delivery reports & fit telemetry
│   │   ├── wilayas.ts              # All 69 Algerian wilayas (01-69) with Stop-Desk & Home COD tariffs
│   │   └── zr-desks.ts             # 80 official ZR Express hubs & pickup offices across 54 wilayas
│   └── lib/
│       ├── i18n/                   # Locale config (en, fr, ar) & complete trilingual dictionaries
│       ├── server/                 # admin-auth.ts, hovest-db.ts, rate-limit.ts
│       ├── store/                  # Zustand storefront cart & UI overlay state
│       ├── og-helper.tsx           # Shared 1200x630 Editorial OG ImageResponse builder
│       ├── receipt-png.ts          # Client-side thermal receipt PNG exporter
│       └── seo.ts                  # Canonical URL & hreflang builders
└── next.config.ts                  # Image, header & Next.js configuration
```

---

<div align="center">

<a href="https://hovest.vercel.app/en">
  <img src=".github/assets/footer.webp" alt="HOVEST™ - Oran 31000 Architectural Streetwear Studio - Live at hovest.vercel.app/en" width="100%" />
</a>

<br /><br />

<p>
  <a href="https://hovest.vercel.app/en"><img src="https://img.shields.io/badge/LIVE_STORE-hovest.vercel.app/en-0A5649?style=for-the-badge&logo=vercel&logoColor=F4F2ED" alt="Live Store" /></a>
  <a href="https://www.instagram.com/hovesst/"><img src="https://img.shields.io/badge/Instagram-@hovesst-111211?style=for-the-badge&logo=instagram&logoColor=C7B8EA" alt="Instagram" /></a>
  <a href="https://www.tiktok.com/@hovestt"><img src="https://img.shields.io/badge/TikTok-@hovestt-111211?style=for-the-badge&logo=tiktok&logoColor=F4F2ED" alt="TikTok" /></a>
  <a href="https://www.facebook.com/hoveestt/"><img src="https://img.shields.io/badge/Facebook-Hovest-111211?style=for-the-badge&logo=facebook&logoColor=F4F2ED" alt="Facebook" /></a>
  <a href="https://linktr.ee/hovest"><img src="https://img.shields.io/badge/Linktree-@hovest-0A5649?style=for-the-badge&logo=linktree&logoColor=C7B8EA" alt="Linktree" /></a>
</p>

<p>
  <sub>
    <strong>HOVEST™ Streetwear Studio</strong> • <code>35.6971° N, 0.6308° W</code> - Oran 31000, Algeria &nbsp;|&nbsp;
    340 GSM Combed Cotton &nbsp;|&nbsp; ZR Express 69-Wilaya COD &nbsp;|&nbsp;
    <a href="#top">Back to Top ↑</a>
  </sub>
</p>

</div>
