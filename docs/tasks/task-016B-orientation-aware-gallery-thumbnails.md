# Work Order: TASK-016B — Orientation-Aware Gallery Thumbnails (Series Detail + Picture Pipeline)

- **Task ID**: TASK-016B
- **Assigned Agent**: `gallery-engineer`
- **Status**: DONE
- **Dependencies**: TASK-015, TASK-016A (parallel allowed, no same-file overlap)
- **Scope**: `layouts/partials/gallery/picture.html`, `figure.html`, `grid.html`, `assets/css/components.css` §8 (Gallery), `docs/gallery/**`. `assets/js/**` read-only unless needed. Must NOT touch `layouts/portfolio/list.html`, `layouts/index.html`, or `.series-card-*` CSS (owned by TASK-016A).

---

## 1. Objective

Series detail pages (`layouts/portfolio/single.html` via `gallery/grid.html`) show mixed portrait and landscape thumbnails matching the actual photo dimensions. The thumbnail pipeline generates orientation-correct renditions.

## 2. Context & Design Direction

1. **Current behavior (landscape-only crop)**:
   - `layouts/partials/gallery/picture.html:46-48` always `Fit "800x600"` (landscape box).
   - `assets/css/components.css:486-492` (`.gallery-media-wrapper { aspect-ratio: 3 / 2; }`) + `514-520` (`object-fit: cover`) crops portrait photos.
   - `layouts/partials/gallery/figure.html:87` invokes `picture.html` with fixed landscape `sizes`; `grid.html` emits no orientation.
2. **Two fixed ratios (agreed)**: portrait thumbs `3 / 4`, landscape thumbs `3 / 2`, with `object-fit: cover` only within the matching slot. Responsive columns unchanged from TASK-015 (4 / 3 / 2 / 1 across widescreen / desktop / tablet / mobile).
3. **Static-first**: every plate remains semantic `<figure>` + `#photo-N` anchor; lightbox (`assets/js/gallery.js`) untouched.

## 3. Changes

1. `layouts/partials/gallery/picture.html` (`thumbnail:true` branch):
   - Compute `$isPortrait = gt $h $w` from `$img.Width` / `$img.Height`.
   - Portrait: `Fit "600x800 webp q85"` + `jpg`; Landscape: `Fit "800x600 ..."`.
   - Keep `<picture>` WebP/JPEG, explicit `width`/`height`, inline `aspect-ratio: W / H`, `loading`, `decoding="async"`.
2. `layouts/partials/gallery/figure.html`:
   - Derive orientation from already-resolved `$imgRes.Width` / `$imgRes.Height` (`figure.html:34-62`).
   - Add `is-portrait` / `is-landscape` to `<figure class="gallery-card ...">` and `.gallery-media-wrapper`.
   - Keep `sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"` and all `data-full-*` + EXIF bindings unchanged.
3. `assets/css/components.css` §8 (Gallery):
   - `.gallery-media-wrapper.is-landscape { aspect-ratio: 3 / 2; }`
   - `.gallery-media-wrapper.is-portrait { aspect-ratio: 3 / 4; }`
4. `docs/gallery/gallery-architecture.md`: update §3.3 thumbnail card architecture + thumbnail pipeline with the orientation rule.

## 4. Acceptance Criteria & Verification

- [ ] Portrait photo → `3/4` thumb, landscape photo → `3/2` thumb, no cross-orientation crop.
- [ ] Responsive columns unchanged (4 / 3 / 2 / 1). Modal shows full-res + EXIF, keyboard (`ArrowLeft` / `ArrowRight` / `Escape`) intact.
- [ ] CLS = 0 (`width`/`height` + reserved aspect slot); `loading="eager"` for first 4, `lazy` thereafter preserved.
- [ ] `hugo --gc --minify` builds with 0 errors and 0 warnings; audit with one portrait + one landscape fixture (current assets are all `1200x800`).
- [ ] Graceful degradation without JS to `#photo-N` anchors preserved.

## 5. Delivery Summary & Output

Worker returns per AGENTS.md: concise summary, files changed, assumptions, open questions, anything affecting TASK-016A. Handoff to `site-manager` / `quality-auditor`.
