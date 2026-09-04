# Work Order: TASK-016A — Orientation-Aware Series Cards (Portfolio Index + Home)

- **Task ID**: TASK-016A
- **Assigned Agent**: `theme-engineer`
- **Status**: DONE
- **Dependencies**: TASK-015
- **Scope override**: `site-manager` explicitly permits touching `layouts/portfolio/list.html`, `layouts/index.html`, `assets/css/components.css` §2 (Series Cards), `docs/theme/**`. Must NOT touch `layouts/partials/gallery/picture.html`, `figure.html`, `grid.html` (owned by TASK-016B).

---

## 1. Objective

Show both portrait and landscape thumbnails on the portfolio photo series front page (`/portfolio/`) and Home Selected Series. Orientation (rotation) is derived from the actual cover photo shown (first bundle image fallback).

## 2. Context & Design Direction

1. **Current behavior (landscape-only crop)**:
   - `layouts/portfolio/list.html:37-39` and `layouts/index.html:36-38` render `.series-card-media` → `gallery/picture.html` with `thumbnail:true`.
   - CSS forces landscape: `assets/css/components.css:94-101` (`.series-card-media { aspect-ratio: 4 / 3; }`) + `object-fit: cover` crops portrait covers.
   - `layouts/partials/gallery/picture.html:46-48` always `Fit "800x600"` (landscape box).
2. **Cover rule (agreed)**: `hero_image: "hero.jpg"` does not exist in any bundle; fallback in `picture.html:35-40` picks the first image. Use the **first bundle image dimensions** to decide orientation.
3. **Two fixed ratios (agreed)**: portrait cards `3 / 4`, landscape cards `4 / 3`, with `object-fit: cover` only within the matching slot. No masonry / variable-gap layout; uniform grid gaps preserved per Nordic brief.
4. **Scope**: portfolio index + home only. Series detail grid is TASK-016B (parallel allowed, no same-file overlap per AGENTS.md rule 8).

## 3. Changes

1. `layouts/portfolio/list.html` + `layouts/index.html`:
   - Resolve cover resource: `.Params.hero_image` via `Resources.GetMatch`, else `index (Resources.ByType "image") 0`.
   - Compute `$isPortrait = gt $cover.Height $cover.Width`.
   - Add `is-portrait` / `is-landscape` class to the `.series-card-media` div. Pass through to `picture.html` if needed.
2. `assets/css/components.css` §2 (Series Cards & Grid):
   - `.series-card-media.is-landscape { aspect-ratio: 4 / 3; }`
   - `.series-card-media.is-portrait { aspect-ratio: 3 / 4; }`
   - Keep `overflow: hidden`, hover scale, `object-fit: cover`.
3. `docs/theme/**`: brief note on the two-ratio card contract.

## 4. Acceptance Criteria & Verification

- [ ] Landscape series → `4/3` card, portrait series → `3/4` card, no cross-orientation crop.
- [ ] `width`/`height` + `aspect-ratio` from thumbnail partial → CLS = 0.
- [ ] `hugo --gc --minify` builds with 0 errors and 0 warnings. Verified at 375px / 768px / 1280px.
- [ ] Alt text, heading structure, keyboard access, and no-JS links unchanged (static-first, HTMX-free).
- [ ] Note: all 10 current fixtures are `1200x800` landscape — verify with a temporary portrait fixture (e.g. `900x1200`) since rotation must be proven with both orientations.

## 5. Delivery Summary & Output

Worker returns per AGENTS.md: concise summary, files changed, assumptions, open questions, anything affecting TASK-016B. Handoff to `quality-auditor`.
