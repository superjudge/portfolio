# Work Order: TASK-018 — EXIF-Orientation Portrait Detection + Single-Photo Grid Fallback Fix

- **Task ID**: TASK-018
- **Assigned Agent**: `gallery-engineer`
- **Status**: DONE
- **Dependencies**: TASK-016A, TASK-016B, TASK-017
- **Scope override**: `site-manager` permits touching `layouts/partials/gallery/picture.html`, `figure.html`, `grid.html`, `assets/css/components.css` §8 (Gallery only), `docs/gallery/**`. Must NOT touch `layouts/portfolio/list.html`, `layouts/index.html`, `.series-card-*` CSS (016A-owned), `assets/js/**` (read-only unless proven needed), `content/**` (read-only — use `/tmp` copies for repro, do not edit `more-street-photos`).

---

## 1. Objective

Fix two related defects on series detail pages, reproduced with `content/portfolio/more-street-photos/` (7× Ricoh GR images, `draft:true`):

1. Only first photo shown despite 7 bundle images.
2. EXIF-rotated portrait photo shown as landscape (wrong `is-portrait` / `is-landscape` slot + wrong rendition).

## 2. Context & Relevant Decisions

**Repro bundle** (`content/portfolio/more-street-photos/index.md`):
- Front matter declares `images: [{file: "01.jpg"}]` — file does not exist. Bundle actually contains `R0000218..R0000224-20260902.JPG` (7 files).
- `grid.html:10-16` uses `.Params.images` exclusively when present, else `Resources.ByType "image"`. So grid loops over 1-entry list.
- `figure.html:36-47` + `picture.html:28-40` fallback to `index $images 0` when GetMatch fails → all plates resolve to same first resource. Result: `total=1`, single card.
- Prior assumption (016A/B + audit) was “all fixtures 1200×800 landscape, no EXIF rotation” — now invalid.

**EXIF orientation evidence** (verified 2026-09-04 via `identify` + `exiftool`):
- All 7 stored as `6192×4128` JPEG buffers.
- `R0000218, R0000219, R0000221`: `Orientation: Rotate 270 CW` → intended display portrait `4128×6192`.
- `R0000220, R0000222, R0000223, R0000224`: `Horizontal (normal)` → landscape.
- Current code `figure.html:69` + `picture.html:50` uses `gt $img.Height $img.Width` on stored dims → all 7 classify landscape, even the 3 portrait-intended. Hugo `$img.Width/Height` appears to ignore EXIF orientation (to be confirmed by worker).
- Browsers auto-rotate originals via EXIF, but Hugo `Fit`/`Resize` derivatives may strip EXIF without baking rotation → sideways/landscape thumbs. Worker must confirm Hugo version behavior (`hugo version`, imaging lib, `.Exif` tags, processed dimensions).

**Design contracts to preserve**:
- Two-ratio slots from 016B: portrait `3/4`, landscape `3/2`, `object-fit: cover` only within matching slot. Columns 4/3/2/1 unchanged (TASK-015).
- Static-first: `<figure>` + `#photo-N`, `sizes`, `data-full-*` + EXIF bindings, `loading eager first-4 / lazy rest`, keyboard modal intact.
- Nordic minimal, no masonry.

## 3. Owned Files / Directories

- `layouts/partials/gallery/grid.html`
- `layouts/partials/gallery/figure.html`
- `layouts/partials/gallery/picture.html`
- `assets/css/components.css` §8 only
- `docs/gallery/**` (update orientation + grid-resolution rule)

Must NOT touch: `layouts/portfolio/list.html`, `layouts/index.html`, `.series-card-*`, `content/**` (repro via `/tmp` copy or `hugo server -D` with draft, do not commit fixture changes), `assets/js/**` unless proven root cause.

## 4. Constraints

- Do not edit `content/portfolio/more-street-photos/*`. Repro in isolated `/tmp` copy or local `-D` build.
- Prefer Hugo-native + CSS-first. No new JS framework, no SPA behavior. Graceful no-JS degradation preserved.
- Handle missing `01.jpg` gracefully: if `Params.images` entry has no matching resource, either skip with warning or fall back to full bundle — decide, document, keep `total`/`Plate N of M` consistent. Do not silently duplicate first image.
- EXIF fix must work for: normal landscape, Rotate 270 CW portrait, plus at minimum Rotate 90 CW / 180 if trivial. Square → landscape (existing rule).
- Keep WebP+JPEG q85, explicit `width`/`height` + inline `aspect-ratio`, CLS=0.
- If Hugo `Resize`/`Fit` already normalizes orientation in newer version, prove with processed `Width/Height` + visual check; else implement orientation-aware detection (e.g. via `$img.Exif` orientation tag) and, if needed, rotation-aware processing.

## 5. Acceptance Criteria & Verification

- [ ] With repro bundle (or `/tmp` clone with same 7 files + same `images: [01.jpg]` front matter): gallery renders 7 plates (or N matching documented rule — no silent single-duplicate), each with correct file.
- [ ] The 3× Rotate-270-CW images → `is-portrait` class + `3/4` slot + portrait rendition (600×800 box or equivalent, upright, not sideways); 4× normal → `is-landscape` + `3/2`.
- [ ] `hugo --gc --minify` (and `hugo server -D` for draft repro) 0 errors/warnings. `content/` + `public/` left clean (remove temp fixtures/copies).
- [ ] `sizes`, `data-full-*`, EXIF bindings, eager-first-4/lazy-rest, `#photo-N` fallback, keyboard (`ArrowLeft/Right/Escape`) intact.
- [ ] `docs/gallery/gallery-architecture.md` updated: grid source-resolution rule + EXIF-orientation rule.
- [ ] No regressions to 016A cards, 015 columns, Nordic restraint.

## 6. Dependencies

- TASK-015, TASK-016A, TASK-016B, TASK-017 DONE. No parallel worker on same files in this batch (AGENTS.md rule 8).

## 7. Expected Handoff & Next Owner

- Next owner: `quality-auditor` via `site-manager`.
- Required return: Summary of changes, Files changed, Commands run and results (must include `hugo --gc --minify`, `identify`/`exiftool` evidence, orientation audit table file→EXIF→class→rendition dims), Assumptions made, Open questions (e.g. whether `Params.images` vs bundle-scan should be canonical — flag for `information-architect` if content-model change needed), Risks/impacts for theme-engineer / information-architect.
