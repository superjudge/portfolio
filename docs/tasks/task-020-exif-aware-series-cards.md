# Work Order: TASK-020 — EXIF-Aware Series Card Slots (Portfolio Index + Home)

- **Task ID**: TASK-020
- **Assigned Agent**: `theme-engineer`
- **Status**: DONE
- **Dependencies**: TASK-018, TASK-019
- **Scope override**: `site-manager` permits touching `layouts/portfolio/list.html`, `layouts/index.html`, `assets/css/components.css` §2 (Series Cards only), `docs/theme/**`. Must NOT touch `layouts/partials/gallery/picture.html`, `figure.html`, `grid.html`, `orient.html` (gallery-owned), `assets/js/**`, `content/**`.

---

## 1. Objective

Apply EXIF-orientation-aware cover classification to series cards so EXIF-rotated portrait covers (e.g. `more-street-photos` cover R0000218, stored 6192×4128 Orientation-8) render `is-portrait` 3/4, not `is-landscape` 4/3.

## 2. Context

- TASK-018 fixed gallery detail via shared `layouts/partials/gallery/orient.html` (`.Meta.Exif` + `images.AutoOrient` when flag !=1). Cards in `list.html:53`, `index.html:53` still use `gt $cover.Height $cover.Width` on stored dims (AUDIT DEF Medium).
- Repro: draft `more-street-photos` card shows is-landscape 4/3 slot with upright 533×800 portrait thumb inside. No sideways pixels, navigation intact, but slot wrong.
- Preserve 016A contract: two ratios (3/4 portrait, 4/3 landscape), uniform gaps, no masonry, static-first, CLS=0.

## 3. Changes

- Reuse `partial "gallery/orient.html"` for cover resource to derive `isPortrait` from upright dims. Keep hero_image GetMatch → glob → first-image fallback order. Orientation-1 fast path must stay byte-identical.
- No change to thumbnail rendition itself (already upright via picture.html). CSS §2 only if needed (slots already exist).
- Update `docs/theme/series-cards.md` (or design-system note) with EXIF rule.

## 4. Acceptance

- [ ] `more-street-photos` (draft `-D` build) card → `is-portrait` 3/4; existing landscape series stay `is-landscape` 4/3.
- [ ] `hugo --gc --minify` + `hugo -D --gc --minify` 0 errors, warnings only pre-existing/intentional (no new warnings).
- [ ] CLS=0, alt/headings/keyboard/no-JS unchanged, content/public clean (no temp fixtures committed).
- [ ] No edits outside owned files.

## 5. Handoff

Next: `quality-auditor` via `site-manager`. Return Summary, Files changed, Commands+results (builds + card class audit landscape vs portrait), Assumptions, Open Qs, Risks/impacts for gallery-engineer.
