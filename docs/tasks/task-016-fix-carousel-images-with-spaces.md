# Work Order: TASK-016 — Fix Handling of Filenames with Spaces in Gallery Carousel Modal

- **Task ID**: TASK-016
- **Assigned Agent**: `gallery-engineer`
- **Status**: **DONE** (Approved in AUDIT-TASK-016)
- **Date Created**: 2026-09-02
- **Priority**: High

---

## 1. Objective

Investigate and fix the issue where the full-resolution gallery carousel lightbox modal (`#gallery-dialog` via `assets/js/gallery.js`) fails to render images whose filenames contain whitespace characters (e.g. `ASCF1882-20260801-SoMe 1.jpg`).

---

## 2. Context & Root Cause Analysis

In recent series drafts such as `content/portfolio/stella-18/`, several image assets contain spaces in their filenames (e.g. `ASCF1882-20260801-SoMe 1.jpg`, `ASCF1973-20260801-SoMe 1.jpg`, `ASCF1978-20260801-SoMe 2.jpg`). When opening the carousel modal for these photographs, the image fails to load.

### Root Cause:
1. **Hugo URL Encoding**:
   In `layouts/partials/gallery/figure.html`, `$imgRes.RelPermalink` outputs a standard URL-encoded relative path where spaces are represented as `%20`:
   ```html
   data-full-src="/portfolio/stella-18/ASCF1882-20260801-SoMe%201.jpg"
   ```
2. **Double URI Encoding in `assets/js/gallery.js`**:
   In `assets/js/gallery.js` (`renderActivePhoto()`):
   ```javascript
   mediaContainer.innerHTML =
     '<img src="' + encodeURI(data.src) + '" alt="' + escapeHTML(data.alt) + '" width="' + data.width + '" height="' + data.height + '" loading="eager" decoding="async">';
   ```
   `data.src` is retrieved from `data-full-src` (or fallback `img.currentSrc` / `img.src`), which is already percent-encoded. Because `%` is not a safe URI character unless part of a valid escape, `encodeURI()` escapes the `%` character as `%25`, resulting in:
   ```text
   /portfolio/stella-18/ASCF1882-20260801-SoMe%25201.jpg
   ```
   The browser issues an HTTP request for `%2520`, which does not match the actual file path, producing a 404 / broken image in the carousel modal.
3. **Fallback & Template Consistency**:
   The investigation must also verify whether:
   - `decodeURI()` / safe URL resolution should be applied before rendering in `gallery.js`.
   - Hugo resource matching in `layouts/partials/gallery/figure.html`, `layouts/partials/gallery/picture.html`, and `layouts/partials/gallery/exif.html` handles filenames with spaces properly in all contexts.
   - EXIF metadata extraction operates reliably for files with spaces.

---

## 3. Owned Files & Boundaries

### Allowed Write Paths (`gallery-engineer`):
- `assets/js/gallery.js`
- `layouts/partials/gallery/**` (if template or helper adjustments are needed)
- `docs/gallery/**`

### Forbidden Paths:
- `assets/css/**` (sitewide styles; contact `theme-engineer` if global token changes are needed)
- `content/**` (managed by `information-architect` / editorial)
- `layouts/_default/**`
- `config/**`

---

## 4. Constraints & Design Direction

1. **Static-First Fallback**:
   Without JavaScript, links must continue to degrade gracefully to anchor targets (`#photo-N`).
2. **Safe URI Handling**:
   The solution must reliably handle:
   - URLs that are already percent-encoded (e.g. containing `%20`).
   - URLs or file paths that might contain literal spaces or raw Unicode characters.
   - Avoid double-encoding (`%2520`) under all conditions.
3. **Performance & CLS**:
   Maintain zero Cumulative Layout Shift (`CLS = 0`) and preserve `loading="eager"` / `decoding="async"` attributes on the modal image.
4. **No External Dependencies**:
   Keep custom JavaScript lightweight (< 5 KB), pure vanilla JS, with zero external libraries.

---

## 5. Acceptance Criteria

1. **Modal Image Rendering**:
   - Clicking on any thumbnail with spaces in its filename (e.g. `ASCF1882-20260801-SoMe 1.jpg` in `stella-18`) loads and renders the full-resolution image correctly in `#gallery-dialog`.
   - The generated `<img>` `src` attribute in the modal does not contain `%2520`.
2. **Navigation & Carousel Continuity**:
   - Keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`) and modal navigation buttons cycle smoothly between images with spaces and images without spaces.
   - Deep-linking hashes (e.g. `#photo-74`) function properly without broken references.
3. **EXIF & Metadata Presentation**:
   - EXIF exposure specifications (`.gallery-dialog-specs`) and caption info render correctly for images with spaces.
4. **Build & Quality Gates**:
   - `hugo --gc --minify` builds with 0 errors and 0 warnings.
   - Verified against both production series (`northern-edge`, `coastal-silence`, `silent-fjords`) and draft series (`stella-18` with `hugo -D`).

---

## 6. Dependencies & Handoff

- **Predecessors**: TASK-014 (Modal centering), TASK-015 (Responsive thumbnail grid).
- **Assigned Specialist**: `gallery-engineer`.
- **Handoff Target**: `quality-auditor` for audit and `site-manager` for ledger signoff.

---

## 7. Delivery & Signoff Summary

- **Implemented by**: `gallery-engineer`
  - Fixed `%2520` double-encoding in `assets/js/gallery.js` via idempotent `safeURI()`.
  - Added multi-tier `urls.PathUnescape` fallback in `figure.html`, `picture.html`, and `exif.html`.
  - Documented in `docs/gallery/gallery-architecture.md`.
- **Audited by**: `quality-auditor`
  - Audit report: `docs/reviews/task-016-images-with-spaces-audit.md`
  - Verdict: **APPROVED — RELEASE READY (UNCONDITIONAL)**
  - All 212 images in `stella-18` (including 12 with spaces) verified with 100% resolution.
- **Signed off by**: `site-manager` on 2026-09-02.
