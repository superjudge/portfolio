# Work Order: TASK-019 — Audit EXIF-Orientation + Grid Fallback Fix (TASK-018)

- **Task ID**: TASK-019
- **Assigned Agent**: `quality-auditor`
- **Status**: TODO
- **Dependencies**: TASK-018
- **Scope**: Read-only audit. May write `docs/reviews/**`, `docs/checklists/**` only. Must NOT touch `layouts/**`, `assets/**`, `content/**`, `config/**`.

---

## 1. Objective

Independent audit of TASK-018 fix against `content/portfolio/more-street-photos/` (7× Ricoh, 3× EXIF Rotate-270-CW portrait-intended, 4× normal landscape, `images: [01.jpg]` dangling, `draft:true`).

## 2. Context

- Worker claims: new `gallery/orient.html` (`.Meta.Exif` + `images.AutoOrient` when flag !=1), `grid.html` resolve+warn-skip+bundle fallback → 7 plates, `figure.html`/`picture.html` upright dims, `hugo --gc --minify` 0 err/warn, `hugo -D` only 2 intentional warnings.
- Orientation table: R0000218/219/221 → is-portrait 3/4 upright (srcset 640×960/1200×1800/1920×2880); R0000220/222/223/224 → is-landscape 3/2.
- Known follow-on: `list.html`/`index.html` card slots (016A-owned) still use stored dims — confirm and file DEF for `theme-engineer`, do not fix.
- Preserve: 015 columns, 016A cards, CLS=0, eager-4/lazy-rest, sizes, data-full-*, keyboard, no-JS fallback, Nordic restraint.

## 3. Acceptance

- [ ] 7 distinct plates, Plate N of 7, no duplicate-first-image, warnings intentional only.
- [ ] 3 portrait upright is-portrait 3/4, 4 landscape is-landscape 3/2, no sideways thumbs.
- [ ] Build clean (`--gc --minify` + `-D` variant), content/public clean, links/headings/alt/keyboard/mobile/no-JS pass.
- [ ] Ownership respected, low JS, docs/gallery §3.4/§3.5 accurate.

## 4. Handoff

Next: `site-manager`. Return Summary pass/fail, Files reviewed, Commands+results, Assumptions, Open Qs, DEF list with owner/severity/file:line, Risks (esp. card-slot follow-on).
