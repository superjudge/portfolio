# Architecture Investigation: Static Hugo vs. Dynamic Multi-Tenant Portfolio Service

- **Date**: 2026-12-12
- **Status**: Archived Investigation — Deferred
- **Decision**: Stay with the static Hugo portfolio for now, focus on publishing personal photography and journal content, and fix minor rough edges. Revisit this document if pursuing a multi-tenant service later.

---

## 1. Context & Goals

Evaluate staying with the current static Hugo architecture versus moving to a dynamic web stack (e.g. Vue.js + Tailwind or an alternative) with the long-term possibility of turning the project into a multi-tenant hosted service for other photographers.

### Target Product & Constraints

- **Product shape**: A calm, minimalist portfolio host speaking to photographers who share a Nordic editorial aesthetic — modest scale, intended to help fund the author's photography hobby rather than chase a bloated SaaS feature race.
- **Core values**: Simplicity, minimalism, strong typography, fast page loads, zero layout shift (`CLS = 0`), and minimal client-side JavaScript.
- **Resource efficiency**: Important both philosophically and financially — keeping compute, storage, and bandwidth costs low enough that a small number of paying photographers easily covers infrastructure and maintenance.
- **Key limitation of static Hugo**: Build-time image processing (e.g., 4+ minutes for 191 full-resolution JPEGs) and Git-based content authoring do not translate to photographers uploading and managing galleries in a browser.

---

## 2. Core Architectural Realities

1. **Two distinct application surfaces**:
   - **Public portfolio storefront** (`photographer.com/...`): Requires fast first paint (LCP), SEO, clean Open Graph / social link previews (`og:image`), `CLS = 0`, and minimal JS. Server-rendered or edge-cached HTML is ideal.
   - **Authenticated photographer studio / control plane**: Needs login, multi-tenant authorization, drag-and-drop sequence curation, browser uploads, EXIF inspection/editing, and billing (Stripe). Here, a reactive UI or structured dynamic app shines.
2. **A plain client-side Vue SPA is a poor fit for public photography pages**:
   - Downloading JS, booting, fetching JSON, and only then discovering photo URLs hurts LCP, adds avoidable JS payload to quiet portfolio pages, and complicates server-rendered `og:image` link previews unless SSR is added.
3. **CSS strategy is independent of framework choice**:
   - The existing custom Nordic CSS design tokens (`assets/css/tokens.css`, `assets/css/components.css`) remain lean and zero-build for public portfolio pages.
   - Tailwind v4 (CSS-first) is well suited for building an admin/studio dashboard quickly without dictating the styling of public portfolios.
4. **Image pipeline and egress dominate cost (~90% of SaaS complexity)**:
   - Serving HTML and API requests is inexpensive; storing high-resolution originals, decoding/orienting/resizing 25–50 MP images (`libvips` + EXIF `AutoOrient`), and serving image bandwidth at scale drive real infrastructure cost and platform constraints.

---

## 3. Evaluated Approaches

### Approach 0 (Baseline): Current Static Hugo (Git-Authored)

- **How it works**: Hugo generates 100% static HTML and responsive WebP/JPEG variants at build time (~4.7 KB JS `gallery.js` lightbox). Hosted on static CDN platforms ($0/mo).
- **Strengths**: Zero runtime ops, $0 hosting, fast global delivery, already built and audited.
- **Limitations**: No authentication, multi-tenancy, live browser uploads, or payment integration; build-time resizing becomes slow as full-res photo count grows.
- **Fit**: Ideal for the personal portfolio today; not viable as a self-serve multi-tenant SaaS.

### Approach 1: Go + HTML Templates + HTMX + SQLite/Postgres + Caddy + Cloudflare R2 *(Recommended for Peak Efficiency & Hugo DNA)*

- **How it works**: A single compiled Go binary serves both public portfolios (pure server-rendered HTML porting the existing Hugo templates, Nordic CSS, and ~4.7 KB lightbox nearly 1:1) and the photographer studio (HTMX + minimal vanilla JS/Alpine for upload progress and sorting).
- **Image pipeline**: On upload, `libvips` (via `govips` or an `imgproxy` sidecar) extracts EXIF, runs `AutoOrient`, and writes WebP/JPEG derivatives once to **Cloudflare R2** ($0 egress).
- **Deployment**: A single €5–10/mo VPS (e.g., Hetzner) running the Go binary + **Caddy** for automatic on-demand TLS on photographer custom domains.
- **Pros**:
  - Highest resource efficiency (hundreds of minimalist portfolios in <100 MB RAM, predictable flat monthly cost, no serverless timeouts or cold starts).
  - Very low dependency churn — easy to leave untouched for months as a solo side project.
  - Keeps public portfolio pages faithful to the static-first, zero-framework philosophy.
- **Cons**:
  - Less out-of-the-box SaaS boilerplate than TypeScript ecosystems.
  - Rich studio interactions (e.g., drag-and-drop gallery reordering, focal-point cropping) require more manual wiring than a component framework.

### Approach 2: Astro (SSR/Hybrid) + Vue Islands + Tailwind v4 *(Recommended for Vue Dashboard Ergonomics + Zero-JS Public Pages)*

- **How it works**: Astro renders zero-JS HTML by default for public portfolio pages, while mounting **Vue components ("Islands")** strictly inside the authenticated photographer studio (bulk uploads, drag-and-drop sorting, EXIF editor, billing UI).
- **Image pipeline & data**: Postgres (Neon/Supabase) or SQLite/Turso + **Cloudflare R2** + an image transform service (Cloudflare Images, Bunny Optimizer, or a small `imgproxy` worker).
- **Deployment**: Single VPS (Node/Bun adapter + Caddy) or **Cloudflare Workers** + Cloudflare for SaaS.
- **Pros**:
  - Leverages Vue + Tailwind inside the dashboard without shipping framework runtime/hydration cost to public portfolio visitors.
  - Strong TypeScript SaaS ecosystem (Better Auth, Drizzle ORM, Stripe SDKs).
- **Cons**:
  - Higher JS/TS dependency maintenance churn over time compared to Go.
  - Edge runtimes (e.g., Cloudflare Workers) have CPU/memory caps that prevent running heavy `libvips` transforms on 25–50 MP files directly inside the Worker.

### Approach 3: Full-Stack Unified App — SvelteKit or Nuxt (Vue) + Tailwind v4

- **How it works**: One unified full-stack TypeScript framework handling both public SSR routes (with HTTP/CDN caching) and the studio dashboard.
- **Notes**: SvelteKit compiles away more framework runtime overhead than Nuxt and supports progressive-enhancement form actions cleanly; Nuxt is preferable mainly if staying strictly inside the Vue ecosystem.
- **Pros**: Single mental model and codebase; natural fit if rich interactive features later expand onto public pages (e.g., client proofing, print store carts, password-protected client galleries).
- **Cons**: Heavier public-route runtime than Approaches 1 or 2 unless hydration is carefully managed/disabled on public pages.

---

## 4. Deployment Platform Comparison (Static vs. Dynamic)

| Model | Early Hosting Cost | Custom Domains (`photographer.com`) | Handling 25–50 MP Uploads | Ops Effort |
| :--- | :--- | :--- | :--- | :--- |
| **Static (Hugo)** | $0/mo | Manual per-site | Slow at build time | Near zero |
| **Single VPS + Caddy + R2** (Go / Astro / SvelteKit) | ~€5–10/mo flat | Automatic via Caddy on-demand TLS | Fast & local via `libvips` (no timeouts) | Low (single Linux host + automated DB backups) |
| **Edge Serverless** (Cloudflare Workers + R2 + CF Images) | ~$0–5/mo (usage-based) | Cloudflare for SaaS (100 free, then $0.10/domain/mo) | Requires managed image service or external transform worker | Very low (no OS patching), higher platform lock-in |

---

## 5. Questions to Revisit If Pursuing Later

1. **Image sizing & storage quotas**: What master resolution limits, derivative sizes, and per-photographer storage caps make pricing sustainable?
2. **Custom domains & onboarding**: Subdomain-first (`name.service.com`) vs. custom apex/CNAME domains with automated TLS verification.
3. **Billing & tiers**: Flat annual/monthly hobby-friendly tiers via Stripe (e.g., storage-based vs. series-count limits).
4. **Public interactivity scope**: Whether client proofing, private links, or print inquiry/checkout flows are needed on public routes.
