# Work Order: TASK-010 — Fix Image Resizing Dimension Type Cast in Gallery Picture Partial

- **Task ID**: TASK-010
- **Assigned Agent**: `gallery-engineer`
- **Status**: **READY**

---

## 1. Objective

Fix the runtime error during Hugo image resizing in `layouts/partials/gallery/picture.html` caused by `math.Min` returning a `float64` when formatted with integer descriptor `%d` in `printf`.

---

## 2. Context & Root Cause Analysis

When a portfolio leaf bundle contains physical image files (such as `content/portfolio/some-street-photos/`), Hugo executes the image processing pipeline in `layouts/partials/gallery/picture.html`:

```go
{{ $wSmall := math.Min 640 $w }}
{{ $wMed := math.Min 1200 $w }}
{{ $wLarge := math.Min 1920 $w }}

{{ $smallWebp := $img.Resize (printf "%dx webp q85" $wSmall) }}
```

In Hugo / Go templates:
- `math.Min` evaluates to `float64`.
- `printf "%dx webp q85" $wSmall` attempts to format a `float64` with `%d`, producing the malformed string `"%!d(float64=640)x webp q85"`.
- Hugo's image resizing parser subsequently fails with:
  ```
  error calling Resize: failed to resize image ".../FSCF8358-20250510.JPG": strconv.Atoi: parsing "%!d(float64=640)": invalid syntax
  ```

---

## 3. Owned Files & Directories

- `layouts/partials/gallery/picture.html`
- `docs/gallery/gallery-architecture.md` (if updating code snippets)

---

## 4. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `assets/css/**`
  - `layouts/_default/**`

---

## 5. Acceptance Criteria

1. **Integer Cast for Dimension Calculations**:
   - In `layouts/partials/gallery/picture.html`, cast the result of `math.Min` to an integer before passing to `printf` or formatting strings:
     ```go
     {{ $wSmall := int (math.Min 640 (float $w)) }}
     {{ $wMed := int (math.Min 1200 (float $w)) }}
     {{ $wLarge := int (math.Min 1920 (float $w)) }}
     ```
2. **Build Verification**:
   - `hugo server -D` and `hugo -D` must compile completely without errors or warnings on bundles containing physical JPEG/PNG/WebP image assets (`content/portfolio/some-street-photos/`).
   - `hugo --gc --minify` must pass cleanly.
3. **Responsive Image Integrity**:
   - Verify that generated `<picture>` elements for physical images output valid `srcset` attributes with numeric pixel widths (e.g. `/...640w.webp 640w, /...1200w.webp 1200w`).
   - Placeholder fallback behavior must remain intact for leaf bundles without uploaded image assets.

---

## 6. Dependencies & Handoff

- **Predecessor**: None (Unblocked defect).
- **Assigned Specialist**: `gallery-engineer`.
- **Handoff Target**: `site-manager` for verification with `hugo -D`.
