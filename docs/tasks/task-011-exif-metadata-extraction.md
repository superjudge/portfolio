# Work Order: TASK-011 — EXIF Image Metadata Extraction & Fallback Architecture

- **Task ID**: TASK-011
- **Assigned Agent**: `gallery-engineer` (in consultation with `information-architect`)
- **Status**: **READY**

---

## 1. Objective

Analyze, design, and prototype automated extraction of photographic metadata (camera make and model, lens, focal length, aperture, exposure time, ISO, and capture date) from image EXIF data via Hugo's native `.Exif` API, establishing a clean precedence hierarchy where manually entered front matter acts as an override and fallback.

---

## 2. Context & Motivation

Currently, photographic technical specifications on plates (`layouts/partials/gallery/figure.html`) require manual entry in the `images[]` slice of series front matter:

```yaml
images:
  - file: "01-photo.jpg"
    camera: "Fujifilm X-T5"
    focal_length: "23mm"
    aperture: "f/2.0"
    shutter_speed: "1/250s"
    iso: "160"
    year: "2025"
```

Because photographers capture dozens of frames per series, manual entry of exposure details is tedious and error-prone. Modern digital cameras and medium-format systems embed complete EXIF tags inside raw and JPEG assets.

Hugo provides a native EXIF parser on image resources (`$img.Exif.Tags`), already configured in `hugo.toml`:
```toml
[imaging.exif]
  includeFields = '.*'
  excludeFields = ''
```

---

## 3. Scope & Investigation Areas

### 3.1. Hugo EXIF Tag Mapping Analysis
Evaluate available tags in `$img.Exif.Tags` and `$img.Exif.Date` against actual camera assets (e.g. Fujifilm, Hasselblad, Leica, Sony):
- **Camera Make & Model**: `Make`, `Model` (e.g., combining `Make` and `Model` or cleaning redundant make strings).
- **Lens**: `LensModel`, `LensMake`.
- **Focal Length**: `FocalLength` (formatting as e.g. `23mm` or `45mm`).
- **Aperture / F-Number**: `FNumber` (formatting as e.g. `f/2.8` or `f/8.0`).
- **Exposure / Shutter Speed**: `ExposureTime` (formatting decimal seconds or fractional e.g. `1/125s` vs `0.5s` vs `2s`).
- **ISO Sensitivity**: `ISOSpeedRatings` or `ISO`.
- **Capture Date / Year**: `$img.Exif.Date` or `DateTimeOriginal` (extracting `YYYY` or full date).
- **Alt / Caption**: `ImageDescription`, `UserComment`, or `XPTitle` if embedded by cataloging tools like Lightroom/Capture One.

### 3.2. Precedence & Fallback Hierarchy

Design the resolution order for every photographic metadata field:
```
1. Explicit per-image front matter (images[i].camera, images[i].aperture, etc.) [Highest]
2. Automated EXIF tag extraction ($img.Exif.Tags.*)
3. Series-level front matter fallback (.Params.camera, .Params.location, series .Date)
4. Graceful omission / empty fallback ("") [Lowest]
```

### 3.3. Performance & Edge Case Considerations
- Behavior when EXIF data is absent (e.g., web-optimized images stripped by exports, scans, or SVG placeholders).
- Hugo build time impact with large leaf bundles (verifying cached resource metadata).
- Format compatibility (JPEG vs WebP vs TIFF vs PNG).

---

## 4. Owned Files & Directories

- `docs/gallery/exif-analysis.md` (Analysis report and recommended implementation)
- `layouts/partials/gallery/figure.html` / `layouts/partials/gallery/exif.html` (Prototype partial)
- `docs/gallery/**`

---

## 5. Acceptance Criteria

1. **Analysis & Feasibility Document (`docs/gallery/exif-analysis.md`)**:
   - Complete mapping table of Hugo `.Exif.Tags` fields to portfolio metadata fields.
   - Formatting rules for fractional shutter speed, aperture (`f/`), focal length (`mm`), and combined Camera Make/Model.
   - Evaluation of real test images in `content/portfolio/some-street-photos/`.
2. **Template Implementation Specification**:
   - Concrete Hugo template logic (or reusable helper partial `gallery/exif.html`) demonstrating the 4-tier fallback hierarchy.
   - Safe execution using `with $img.Exif` preventing build breaks on images without EXIF headers.
3. **Content Authoring Simplification**:
   - Outline how front matter schemas in `archetypes/series.md` and `docs/architecture/authoring-guide.md` can be updated to allow minimal image entry (`- file: "photo.jpg"` without repeating manual EXIF fields).

---

## 6. Dependencies & Handoff

- **Predecessor**: TASK-010 (Complete).
- **Assigned Specialist**: `gallery-engineer`.
- **Handoff Target**: `site-manager` and `information-architect` for review before merging into production templates.
