# Work Order: Phase 3B — Gallery Presentation & HTMX Progressive Enhancement

- **Task ID**: TASK-005
- **Assigned Agent**: `gallery-engineer`
- **Status**: **READY**

---

## 1. Objective

Implement the gallery and portfolio layout templates, responsive image presentation partials with Hugo image processing, photo metadata presentation, and optional progressive HTMX enhancements (strictly backed by static fallbacks).

---

## 2. Context & Content Contract

- **Governing Architecture**: Specified in `docs/architecture/content-model.md`.
- **Portfolio Section**: `content/portfolio/` contains Leaf Bundles with `index.md` and high-resolution photo assets.
- **Front Matter Structure**: Series front matter includes `hero_image`, `featured`, `weight`, `location`, `camera`, and an `images[]` slice with per-photo `title`, `alt`, `caption`, and technical EXIF details.
- **Static-First Mandate**: Portfolio browsing, series navigation, and photo presentation must be completely operable using standard HTML `<a href="...">` links without JavaScript.

---

## 3. Owned Files & Directories

- `layouts/portfolio/list.html` (Portfolio index grid)
- `layouts/portfolio/single.html` (Series detail view and gallery presentation)
- `layouts/partials/gallery/**` (Image figure partials, photo grid partials, metadata cards)
- `assets/js/**` (Minimal progressive enhancement script or HTMX integration)
- `docs/gallery/**` (Gallery implementation documentation)

---

## 4. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `archetypes/**`
  - `config/**` / `hugo.toml`
  - `layouts/_default/**` (owned by `theme-engineer`)
  - `layouts/journal/**` (owned by `theme-engineer`)
  - `assets/css/**` (broad sitewide styles owned by `theme-engineer`; coordinate shared class names)

---

## 5. Acceptance Criteria

1. **Portfolio Index (`layouts/portfolio/list.html`)**:
   - Clean, rhythmic grid displaying all portfolio series.
   - For each series, render cover image, title, year/date, location, and summary.
   - Standard HTML link to `/portfolio/<slug>/`.

2. **Series Detail Layout (`layouts/portfolio/single.html`)**:
   - Editorial narrative header with series title, date, location, camera system, tags, and summary.
   - Responsive photo grid iterating over `.Params.images` or discovered page bundle image resources.
   - Photo presentation: Large, breathing room, subtle captioning with technical details (aperture, focal length, shutter speed, ISO) when available.

3. **Hugo Image Processing Partial (`layouts/partials/gallery/picture.html` or `image.html`)**:
   - Safe lookup using `$.Resources.GetMatch .file` (with graceful fallback if image file is not yet present).
   - Generate responsive `srcset` with WebP and fallback JPEG variants (e.g. 640w, 1200w, 1920w).
   - Zero Cumulative Layout Shift (CLS): Explicit `width` and `height` attributes derived from Hugo image object (`$img.Width`, `$img.Height`) and CSS `aspect-ratio`.
   - Mandatory accessible alt text (`.alt` with fallback to `.title`).

4. **Progressive Enhancement (HTMX / Minimal JS)**:
   - If HTMX is used (e.g. for smooth image modal/detail swap or tag filtering), it must be unobtrusive:
     - Outer elements must use `<a href="/portfolio/<series-slug>/">`.
     - `hx-get` points to partial endpoints or degrades gracefully.
   - Keyboard navigation support for gallery browsing.

5. **Documentation**:
   - Create `docs/gallery/gallery-architecture.md` detailing image processing partial usage, responsive breakpoints, and progressive enhancement degradation.

---

## 6. Dependencies

- **Predecessor**: TASK-003 (Complete).
- **Parallel Work**: TASK-004 (`theme-engineer` working in `layouts/_default/`, `assets/css/`).

---

## 7. Expected Handoff & Next Owner

Upon completion, `gallery-engineer` must report:
1. Summary of changes made.
2. List of templates and partials created.
3. Verification results confirming full static usability with JS disabled.
4. Open questions or items for `quality-auditor`.

**Next Step**: Verification and quality audit in Phase 4.
