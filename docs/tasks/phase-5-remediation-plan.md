# Work Order: Phase 5 — Defect Remediation & Final Release Preparation

- **Master Task**: TASK-007 / TASK-008
- **Lead Orchestrator**: `site-manager`
- **Status**: **READY**

---

## 1. Objective

Remediate all 9 defect findings documented in [docs/reviews/audit-report.md](file:///home/mjl/src/portfolio/docs/reviews/audit-report.md), verify resolution against [docs/checklists/quality-checklist.md](file:///home/mjl/src/portfolio/docs/checklists/quality-checklist.md), and achieve clean production release status (`hugo --gc --minify`).

---

## 2. Remediation Batch Assignments

### Batch 5A: Content Headings (TASK-007A)
- **Assigned Agent**: `information-architect`
- **Owned Files**: `content/about.md`, `content/contact.md`
- **Task Scope**:
  - **DEF-001 (High)**: Promote subheadings from `###` to `##` in `content/about.md` and `content/contact.md` to establish contiguous `<h1>` → `<h2>` hierarchy.
- **Acceptance Criteria**: Both informational pages validate with contiguous heading structures without skipped levels.

---

### Batch 5B: Theme Tokens, Home Cover & Head Meta (TASK-007B)
- **Assigned Agent**: `theme-engineer`
- **Owned Files**: `assets/css/tokens.css`, `assets/css/components.css`, `layouts/index.html`, `layouts/partials/head.html`
- **Task Scope**:
  - **DEF-003 (High)**: Adjust `--color-text-muted` in `assets/css/tokens.css` (Dark mode: `#9ca3af` for >= 5.5:1 contrast; Light mode: `#6b6b74` for >= 5.2:1 contrast on subtle backgrounds).
  - **DEF-004 (Medium)**: Fix hero cover image lookup in `layouts/index.html` by delegating to `{{ partial "gallery/picture.html" (dict "page" . "file" .Params.hero_image "alt" .Title "thumbnail" true "loading" "lazy") }}`.
  - **DEF-005 (Medium - Theme part)**: Incorporate gallery CSS rules into `assets/css/components.css` (or `assets/css/gallery.css`) bundled in `head.html`.
  - **DEF-006 (Medium)**: Add `og:image` and `twitter:image` tags in `layouts/partials/head.html`.
  - **DEF-008 (Low)**: Add responsive media query (< 640px) in `assets/css/components.css` for `.post-nav-item` to stack vertically on mobile.
- **Acceptance Criteria**: WCAG AA contrast pass in dark mode; series cards on home page display covers; social image metadata emitted; mobile `.post-nav` layout clean.

---

### Batch 5C: Gallery Templates & Lightbox Cleanup (TASK-007C)
- **Assigned Agent**: `gallery-engineer`
- **Owned Files**: `layouts/partials/gallery/figure.html`, `layouts/partials/gallery/styles.html`, `layouts/portfolio/list.html`, `layouts/portfolio/single.html`, `assets/js/gallery.js`
- **Task Scope**:
  - **DEF-002 (High)**: Change `<h3 class="gallery-photo-title">` to `<h2 class="gallery-photo-title">` in `layouts/partials/gallery/figure.html`.
  - **DEF-005 (Medium - Gallery part)**: Remove inline `{{ partial "gallery/styles.html" . }}` invocations from `layouts/portfolio/list.html` and `layouts/portfolio/single.html` once bundled sitewide by `theme-engineer`.
  - **DEF-007 (Low)**: Remove inline `style` attribute from `assets/js/gallery.js` (line 79) and style `.gallery-dialog-caption .gallery-photo-desc` with design tokens.
  - **DEF-009 (Low)**: Clean up unrendered exposure metadata extraction in `assets/js/gallery.js`.
- **Acceptance Criteria**: Contiguous `<h1>` → `<h2>` on series detail pages; no `<style>` blocks in document body; zero hardcoded inline styles in JavaScript.

---

## 3. Final Release Gate Verification (TASK-008)

Following completion of Batches 5A, 5B, and 5C:
1. Re-run `quality-auditor` verification checklist against the integrated codebase.
2. Run full production build: `hugo --gc --minify`.
3. Confirm 0 errors, 0 warnings, 0 skipped headings, and 100% WCAG AA contrast pass.
