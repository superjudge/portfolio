# Work Order: TASK-017 — Investigate & Fix Missing Image Metadata in Carousel Overlay for Stella 18

- **Task ID**: TASK-017
- **Assigned Agent**: `gallery-engineer` (in coordination with `information-architect`)
- **Status**: **CANCELLED** (Omission confirmed as correct behavior)
- **Date Created**: 2026-09-02
- **Date Cancelled**: 2026-09-02
- **Priority**: Low

---

## 1. Objective

Investigate and fix why photographs in the `content/portfolio/stella-18/` series do not display image metadata (camera body, lens, exposure specifications, capture date, location, or descriptive captions) in the full-resolution carousel lightbox overlay (`#gallery-dialog`).

---

## 2. Context & Root Cause Analysis

When viewing photos in `content/portfolio/stella-18/` within the centered carousel dialog, the overlay caption area displays only generic default plate text (`Photograph N`, `Plate N of 212 · 2026 · #photo-N`) and completely omits the technical exposure specifications badges (`.gallery-dialog-specs`).

### Detailed Investigation Findings:

1. **Asset Export Stripping (Primary Cause)**:
   Binary inspection of the JPEG files in `content/portfolio/stella-18/` (e.g. `ASCF1754-20260801-SoMe.jpg`) reveals they were exported using Capture One Macintosh with a "SoMe" (Social Media) web recipe.
   - **TIFF IFD0**: Contains only resolution, `Software: Capture One Macintosh`, and `Copyright: Johan Liseborn`.
   - **Exif IFD**: Contains only ExifVersion (2.3.1) and pixel dimensions (1080x1440).
   - **Missing Shooting EXIF Tags**: All standard camera exposure tags (`Make`, `Model`, `LensModel`, `FocalLength`, `FNumber`, `ExposureTime`, `ISOSpeedRatings`, `DateTimeOriginal`) were stripped upon export by the raw converter.

2. **Series Front Matter Defaults**:
   In `content/portfolio/stella-18/index.md`:
   - `camera: ""`
   - `location: ""`
   - The `images` slice contains 212 entries specifying only `- file: "..."` with no manual overrides or descriptive attributes.
   - Several entries have minor casing discrepancies with disk filenames (e.g. `AsCF1756-20260801-SoMe.jpg` in front matter vs `ASCF1756-20260801-SoMe.jpg` on disk).

3. **4-Tier Fallback Hierarchy Execution**:
   In `layouts/partials/gallery/exif.html`:
   - *Tier 1 (Per-image Front Matter)*: Empty.
   - *Tier 2 (Automated EXIF Tags)*: Absent in JPEG headers due to export stripping.
   - *Tier 3 (Series-level Fallback)*: `.Params.camera` and `.Params.location` are empty strings.
   - *Tier 4 (Safe Omission)*: Because no specs exist (`$hasSpecs := or $camera $lens $focalLength $aperture $shutterSpeed $iso` is false), the partial emits empty `data-camera=""`, `data-lens=""`, etc., and omits `<div class="gallery-specs">`.
   - In `assets/js/gallery.js`, `data.specs` is empty, so no exposure badge elements are generated for the modal overlay.

---

## 3. Scope of Changes & Remediation Strategy

The remediation consists of two complementary tracks:

### Track A: Gallery Presentation & Pipeline Robustness (`gallery-engineer`)
1. **Filename Timestamp Date Extraction**:
   The `stella-18` filenames follow the pattern `ASCF[0-9]{4}-YYYYMMDD-SoMe.jpg`. Enhance `layouts/partials/gallery/exif.html` so that when `DateTimeOriginal` is absent from EXIF, it can extract capture date from standard filename timestamp patterns (e.g. `20260801` $\rightarrow$ `August 1, 2026` / year `2026`).
2. **Carousel Overlay Editorial Formatting**:
   In `assets/js/gallery.js` and `layouts/partials/gallery/figure.html`, ensure the modal dialog caption gracefully presents available editorial metadata (series title, plate number, date, copyright, location) with elegant typography when technical exposure specs are absent.
3. **Template Probe Resilience**:
   Ensure `layouts/partials/gallery/exif.html` robustly probes Hugo's modern resource metadata without being blocked if `.Meta.Exif` is nil.

### Track B: Information Architecture & Content Configuration (`information-architect`)
1. **Series-Level Defaults**:
   Update `content/portfolio/stella-18/index.md` with appropriate series-level parameters (e.g. `camera`, `location`, `summary`, and tags) so that all 212 plates inherit series metadata via Tier 3 fallback.
2. **Filename Casing Cleanup**:
   Normalize front matter file references in `index.md` (`AsCF...` $\rightarrow$ `ASCF...`).
3. **Authoring Documentation**:
   Update `docs/architecture/authoring-guide.md` with explicit guidance regarding raw converter export recipes (ensuring photographers do not strip EXIF when exporting for the portfolio).

---

## 4. Owned Files & Boundaries

### `gallery-engineer` Allowed Paths:
- `layouts/partials/gallery/**`
- `assets/js/gallery.js`
- `docs/gallery/**`

### `information-architect` Allowed Paths:
- `content/portfolio/stella-18/index.md`
- `docs/architecture/**`

### Forbidden Paths:
- `assets/css/**` (unless coordinated with `theme-engineer`)
- `layouts/_default/**`
- `config/**`

---

## 5. Acceptance Criteria

1. **Overlay Metadata Visibility**:
   - Photos under `content/portfolio/stella-18` display clean, informative metadata in the carousel lightbox overlay (`#gallery-dialog`).
   - If series-level camera/location is defined, badges render accurately across all plates via Tier 3 fallback.
   - Capture year/date resolves reliably.
2. **Graceful Presentation When Exposure Specs Are Stripped**:
   - When technical exposure specs are unavailable, the modal overlay displays a calm, balanced editorial caption (plate title, series context, plate counter, year, location) without broken DOM nodes or empty tags.
3. **Zero Regressions in Existing Galleries**:
   - Production series (`northern-edge`, `coastal-silence`, `silent-fjords`) retain 100% of their technical EXIF exposure badges and formatting.
4. **Build & Quality Gates**:
   - `hugo --gc --minify` and `hugo --gc --minify -D` build with 0 errors and 0 warnings.

---

## 6. Dependencies & Handoff

- **Predecessors**: TASK-016 (Handling filenames with spaces).
- **Assigned Specialist**: `gallery-engineer` (Lead for pipeline & template fixes), `information-architect` (Content schema & defaults).
- **Handoff Target**: `quality-auditor` for audit review and `site-manager` for ledger signoff.

---

## 7. Cancellation & Resolution Summary

- **Resolution**: **CANCELLED** on 2026-09-02 by `site-manager` following human review.
- **Finding**: Binary inspection confirmed that the shooting EXIF metadata (`Make`, `Model`, `LensModel`, `FocalLength`, `FNumber`, `ExposureTime`, `ISOSpeedRatings`) was intentionally stripped from the `stella-18` JPEG files upon export (Capture One "SoMe" preset).
- **Behavior Confirmation**: The current 4-tier metadata fallback architecture in `layouts/partials/gallery/exif.html` operates exactly as designed by cleanly omitting empty specification badges (Tier 4 Safe Omission) without layout distortion or empty DOM elements.
- **Conclusion**: No code or template modifications required.
