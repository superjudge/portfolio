# Series Cards — Two-Ratio Contract (TASK-016A, EXIF-aware per TASK-020)

- **Owner**: `theme-engineer`
- **Scope**: portfolio index (`layouts/portfolio/list.html`) + Home Selected Series (`layouts/index.html`), CSS §2 in `assets/css/components.css`.
- **Gallery interface**: shared read-only `layouts/partials/gallery/orient.html` (gallery-owned — do not edit).

## Contract

Series cards use two fixed ratios — no masonry, uniform grid gaps preserved:

| Cover orientation | Slot class | `aspect-ratio` |
| :--- | :--- | :--- |
| Landscape (w ≥ h) or no cover | `.series-card-media.is-landscape` | `4 / 3` |
| Portrait (h > w) | `.series-card-media.is-portrait` | `3 / 4` |

## Cover resolution (mirrors `gallery/picture.html` fallback)

1. `.Params.hero_image` via `Resources.GetMatch`, then `*name*` glob.
2. Else first bundle image (`index (Resources.ByType "image") 0`).
3. Orientation (TASK-020 EXIF rule): `partial "gallery/orient.html" (dict "img" $cover)` → `$orient.isPortrait` maps to `is-portrait 3/4`, else `is-landscape 4/3`. The resolver reads `.Meta.Exif.Orientation` and, for flags ≠ 1, classifies by the `images.AutoOrient` upright resource (Hugo `.Width`/`.Height` report stored dims and ignore EXIF — verified v0.165.0: 6192×4128 stored + Orientation-8 still reports 6192×4128). Orientation-1 is a no-op fast path, so existing covers keep byte-identical renditions. Square (h == w) falls through to landscape. No cover → landscape default.

## Invariants for gallery-engineer (TASK-016B)

- Thumbnail partial is untouched: `Fit "800x600"` preserves orientation, and `width`/`height` + inline `aspect-ratio` keep CLS at 0 inside the matching slot.
- `overflow: hidden`, hover scale (`scale(1.02)`), and `object-fit: cover` are kept; cover only ever crops **within** its own orientation.
- `.gallery-*` selectors and series-detail grid are out of scope here — owned by TASK-016B.
