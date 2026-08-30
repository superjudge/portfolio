# Work Order: Phase 3A — Base Theme Shell & Nordic Design System

- **Task ID**: TASK-004
- **Assigned Agent**: `theme-engineer`
- **Status**: **DONE** (Approved & Merged in `af1e2f4`)

---

## 1. Objective

Implement the base Hugo template hierarchy (`baseof.html`, header, footer, navigation, standard page layouts) and the core CSS design system embodying a minimalist, modern Nordic aesthetic, providing a stable foundation for the gallery partials and editorial content.

---

## 2. Context & Design Brief

- **Aesthetic**: Minimalist Nordic editorial design. Restrained neutral color palette (off-whites, soft grays, deep charcoal/slate blacks, quiet border rules), generous whitespace, refined typography (system font stack with optical sizing, clean sans-serif/editorial serifs), and calm layout discipline.
- **Static-First**: The entire site shell, header, footer, navigation menus, and standard pages must render perfectly and responsively using semantic HTML and CSS with zero JavaScript.
- **Content Contract**: Governed by `docs/architecture/content-model.md`. The theme templates must consume parameters defined in `hugo.toml` (`site.Menus.main`, `site.Menus.footer`, `site.Params.*`) and page front matter.

---

## 3. Owned Files & Directories

- `layouts/_default/baseof.html`
- `layouts/_default/single.html`
- `layouts/_default/list.html`
- `layouts/_default/home.html` (or `layouts/index.html`)
- `layouts/journal/list.html`
- `layouts/journal/single.html`
- `layouts/partials/header.html`
- `layouts/partials/footer.html`
- `layouts/partials/head.html` (meta tags, stylesheets, OpenGraph)
- `assets/css/**` (CSS design tokens, reset, typography, layout, components)
- `static/**` (favicons, fonts if self-hosted)
- `docs/theme/**` (Design system documentation)

---

## 4. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `archetypes/**`
  - `data/**`
  - `config/**` / `hugo.toml` (unless narrowly scoped config request is submitted to site-manager)
  - `layouts/portfolio/**` (owned by `gallery-engineer`)
  - `layouts/partials/gallery/**` (owned by `gallery-engineer`)
  - `assets/js/**` (owned by `gallery-engineer`)

---

## 5. Acceptance Criteria

1. **Base Templates (`layouts/`)**:
   - `layouts/_default/baseof.html`: Semantic structure (`<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<header>`, `<main id="main">`, `<footer>`). Includes skip-to-content accessibility link.
   - `layouts/partials/header.html`: Site title / brand link, main menu loop (`site.Menus.main`) with active state (`aria-current="page"`). Clean mobile layout.
   - `layouts/partials/footer.html`: Copyright, location notice, footer menu loop (`site.Menus.footer`), and social links.
   - `layouts/partials/head.html`: Dynamic `<title>`, meta descriptions, canonical URLs, viewport settings, and Hugo Pipes CSS asset bundling.
   - `layouts/index.html`: Home page displaying photographer statement, hero photography showcase hook, and latest featured series teasers.
   - `layouts/_default/single.html`: Clean layout for about/contact pages.
   - `layouts/journal/list.html` & `layouts/journal/single.html`: Thoughtful editorial reading typography and metadata display (date, location, tags).

2. **CSS Design System (`assets/css/`)**:
   - Modular CSS processed via Hugo Pipes (`resources.Get` + `resources.Concat` + `resources.Minify` + `resources.Fingerprint`).
   - CSS custom properties (tokens) for:
     - Color surfaces (canvas background, subtle borders, text primary/secondary/muted, accent).
     - Typography (type scale, line heights, font families).
     - Spacing scale (4px/8px grid system).
     - Layout constraints (max content width, reading measure).
   - Visible keyboard `:focus-visible` styling on all interactive elements.
   - Fully responsive across mobile, tablet, and widescreen viewports.

3. **Performance & Standards**:
   - Zero layout shift on standard pages.
   - Zero JavaScript required for navigation or reading.
   - Valid, semantic HTML5.

4. **Documentation**:
   - Create `docs/theme/design-system.md` summarizing design tokens, typography choices, and layout container conventions.

---

## 6. Dependencies

- **Predecessor**: TASK-003 (Complete).
- **Parallel Work**: TASK-005 (`gallery-engineer` working in `layouts/portfolio/` and `layouts/partials/gallery/`).

---

## 7. Delivery Summary & Output

- Implemented by `theme-engineer` in branch `implement_phase_three_theme` (`af1e2f4`).
- Created modular CSS design system (`assets/css/`), base layouts (`baseof.html`, `head.html`, `header.html`, `footer.html`, `pagination.html`), home layout (`index.html`), page templates (`_default/single.html`, `_default/list.html`), editorial journal layouts (`journal/list.html`, `journal/single.html`), and `docs/theme/design-system.md`.
- Verified and approved by `site-manager` on 2026-08-30.
