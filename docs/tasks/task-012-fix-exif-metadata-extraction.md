# Work Order: TASK-012 — Fix EXIF Metadata Accessor and Resolution in Gallery Helper Partial

- **Task ID**: TASK-012
- **Assigned Agent**: `gallery-engineer`
- **Status**: **READY**

---

## 1. Objective

Fix the EXIF metadata extraction in `layouts/partials/gallery/exif.html` so that camera make/model, lens, focal length, aperture, shutter speed, ISO, and capture date are successfully extracted from physical image files when manual front matter is omitted, and ensure manual front matter properly overrides EXIF fields.

---

## 2. Context & Root Cause Analysis

In `content/portfolio/some-street-photos/index.md`, two sample photos were configured:
1. `FSCF8358-20250510.JPG` without any metadata (intended to trigger automated EXIF extraction).
2. `FSCF8359-20250510.JPG` with manual metadata overrides.

Neither photograph rendered technical specifications in `<div class="gallery-specs">`.

### Root Cause:
In `layouts/partials/gallery/exif.html` (lines 45–53):
```go
{{ $exif := false }}
{{ if $img }}
  {{ with $img.Meta.Exif }}
    {{ $exif = . }}
  {{ else with $img.Exif }}
    {{ $exif = . }}
  {{ end }}
{{ end }}
```
1. Hugo image resources (`*resource.imageResource`) do not possess an accessible `.Meta.Exif` chained property. In Go template execution, attempting to evaluate `.Exif` on the non-existent `.Meta` member fails before `else with` can evaluate.
2. The standard, robust Hugo API to retrieve image EXIF data is direct invocation of `$img.Exif`:
   ```go
   {{ $exif := false }}
   {{ if $img }}
     {{ with $img.Exif }}
       {{ $exif = . }}
     {{ end }}
   {{ end }}
   ```
3. When `$exif` evaluates to `false`, all EXIF variables (`$exifCamera`, `$exifLens`, `$exifFocalLength`, `$exifAperture`, `$exifShutterSpeed`, `$exifIso`, `$exifYear`) remain empty, causing `$hasSpecs` to evaluate to `false` and suppressing the specifications card.

---

## 3. Owned Files & Directories

- `layouts/partials/gallery/exif.html`
- `docs/gallery/exif-analysis.md`
- `docs/gallery/gallery-architecture.md` (if updating code snippets)

---

## 4. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `assets/css/**`
  - `layouts/_default/**`

---

## 5. Acceptance Criteria

1. **Direct EXIF Invocation in `exif.html`**:
   - Replace `with $img.Meta.Exif` with direct `with $img.Exif`.
   - Verify that `$tags := .Tags` correctly resolves:
     - `Make` and `Model` (e.g. `FUJIFILM` + `X-T5` $\rightarrow$ `Fujifilm X-T5`).
     - `LensModel` (e.g. `XF80mmF2.8 R LM OIS WR Macro`).
     - `FocalLength` (e.g. `80.0` $\rightarrow$ `80mm`).
     - `FNumber` (e.g. `5.6` $\rightarrow$ `f/5.6`).
     - `ExposureTime` (e.g. `0.00625` or `1/160` $\rightarrow$ `1/160s`).
     - `ISOSpeedRatings` or `ISO` (e.g. `160` $\rightarrow$ `160`).
     - Capture date / year (e.g. `2025:05:10...` $\rightarrow$ `2025`).

2. **Precedence & Fallback Verification**:
   - **Photo 1 (`FSCF8358-20250510.JPG`)**: Must display automatically extracted EXIF specs (`Fujifilm X-T5`, `XF80mm...`, `80mm`, `f/5.6`, `1/160s`, `ISO 160`, `2025`).
   - **Photo 2 (`FSCF8359-20250510.JPG`)**: Explicitly configured manual fields (such as `year: "2026"`) must take precedence over EXIF tags.
   - Images without EXIF headers or bundles without physical files must gracefully omit technical specs without errors.

3. **Build & Quality Validation**:
   - Run `hugo -D` and confirm that `<div class="gallery-specs">` renders with the extracted values on `/portfolio/some-street-photos/`.
   - `hugo --gc --minify` passes with 0 errors and 0 warnings.

---

## 6. Dependencies & Handoff

- **Predecessor**: TASK-011.
- **Assigned Specialist**: `gallery-engineer`.
- **Handoff Target**: `site-manager` for verification with `hugo -D`.
