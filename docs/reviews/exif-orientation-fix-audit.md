# Audit Report: TASK-018 EXIF-Orientation + Single-Photo Grid Fallback Fix (TASK-019)

- **Auditor**: `quality-auditor`
- **Date**: 2026-09-04
- **Scope**: TASK-018 gallery-engineer fix vs `content/portfolio/more-street-photos/` (7× Ricoh GR IV Monochrome, 3× EXIF Rotate-270-CW, 4× normal, `images: [{file: "01.jpg"}]` dangling, `draft:true`). Read-only outside `docs/reviews/**`, `docs/checklists/**` — `content/**` untouched.
- **Verdict**: **PASS with 1 known follow-on DEF (Medium, non-blocking)**. Release recommendation: **APPROVE**; route DEF-01 to `theme-engineer` as a separate batch. Do not hold the TASK-018 fix for it.

---

## 1. Handoff to site-manager

### Summary (pass/fail)

- **Single-photo defect: FIXED.** Draft series page renders **7 distinct plates**, `Plate 1–7 of 7`, each bound to its own file (R0000218→plate 1 … R0000224→plate 7). No duplicate-first-image. The dangling `01.jpg` entry is skipped with a warning; bundle fallback engages. ✅
- **EXIF-orientation defect: FIXED.** 3× Rotate-270-CW files (218/219/221) → `is-portrait` + `3/4` slot, upright renditions; 4× normal files → `is-landscape` + `3/2`. No sideways thumbs. ✅
- **Builds: CLEAN.** `hugo --gc --minify` → 0 errors, 0 warnings. `hugo -D --gc --minify` → 0 errors + exactly the 2 intentional `gallery/grid` warnings. ✅
- **Preserved contracts**: CLS=0 (explicit `width`/`height` + inline `aspect-ratio` + reserved slots), `sizes`, `data-full-*` display dims (portrait fulls `1920×2880`), EXIF bindings with per-plate-distinct values, eager-first-4/lazy-rest, triple `#photo-N` links per plate + `<dialog>` keyboard carousel, no-JS fallback, `assets/js` untouched, Nordic restraint. ✅
- **Ownership: RESPECTED.** TASK-018 touched only `layouts/partials/gallery/{orient.html,new; grid.html; figure.html; picture.html}`, gallery §8 CSS, `docs/gallery/**`. `layouts/portfolio/list.html` + `layouts/index.html` card-slot code is 016A-owned (theme-engineer) and was **not** modified by TASK-018 — the residual stored-dims slot there is filed as DEF-01, not fixed here. ✅
- **Docs**: `docs/gallery/gallery-architecture.md` §3.4/§3.5 verified accurate against implementation and observed output. ✅

### Files reviewed

- `layouts/partials/gallery/orient.html` (new), `grid.html`, `figure.html`, `picture.html` (full reads + `git diff`)
- `layouts/portfolio/list.html:35-56`, `layouts/index.html:34-56` (read-only; DEF-01 evidence)
- `assets/css/components.css` gallery §8 + series-card slot rules (diff only)
- `assets/js/gallery.js` (untouched — `git status` clean; keyboard handlers present)
- `docs/gallery/gallery-architecture.md` §3.4/§3.5/§6, `docs/gallery/exif-analysis.md` (context), `content/portfolio/more-street-photos/index.md` (read-only), `docs/tasks/task-ledger.md` (ownership attribution)

### Commands + results

| # | Command | Result |
|---|---------|--------|
| 1 | `identify -format '%w x %h orient=%[orientation]'` + `exiftool -Orientation` on 7 sources | All stored `6192×4128`; 218/219/221 = `Rotate 270 CW` (LeftBottom), 220/222/223/224 = `Horizontal (normal)` — matches TASK-018 premise exactly |
| 2 | `hugo --gc --minify` (production, drafts excluded) | **0 errors, 0 warnings**; 52 pages, 49 processed images, 60 ms |
| 3 | `hugo -D --gc --minify --destination /tmp/audit-d-build` | **0 errors, exactly 2 warnings**, both intentional: `gallery/grid … images entry "01.jpg" has no matching bundle resource — skipping` + `none of the .Params.images entries resolved — falling back to all bundle images` |
| 4 | Plate/class/count grep on `/tmp/.../more-street-photos/index.html` | 7 `<figure>`, `id=photo-1…7`, classes P,P,L,P,L,L,L on both `<figure>` and `.gallery-media-wrapper`, `Plate N of 7` ×7, per-plate files 218→1 … 224→7, per-plate-distinct EXIF (`1/125s/ISO 400`, `1/200s/ISO 320`, …) — no duplication |
| 5 | `identify` on emitted derivatives | Portrait 218: srcset `640×960 / 1200×1800 / 1920×2880`, modal full `1920×2880`, EXIF flag consumed (empty); Landscape 220: `640×427 / 1200×800 / 1920×1280`. All upright, no sideways pixels |
| 6 | Contract greps | `sizes="(min-width: 1440px) 25vw, …"` ×14; `loading=eager` ×4 + `loading=lazy` ×3; `data-full-src/width/height` ×7 (portrait fulls `1920×2880`); `href=#photo-N` ×3 per plate; `<dialog id=gallery-dialog>` present; one `<h1>` per page (home/portfolio/detail), heading order `1 2 2…` no skips; 0 empty `alt` |
| 7 | `git status --short` (cleanliness/ownership) | No `M` under `content/**` (fixture unedited; `more-street-photos/` + `some-street-photos/` untracked repro only); `public/` gitignored and builds directed to `/tmp`; `assets/js/` unmodified; `gallery-engineer` stayed inside owned files (list/index slot code per ledger = TASK-016A theme-engineer) |

### Assumptions

- `/tmp/audit-d-build` draft output faithfully represents `hugo server -D` rendering (same engine/flags; only destination differs).
- `identify` pixel dims + empty residual EXIF orientation constitute "upright, not sideways" (no pixel-level visual diff run; dims + consumed flag + `3/4`-slot geometry are conclusive for 90°/270° errors).
- `content/portfolio/some-street-photos/` (images, no markdown; renders in draft build, link resolves) is out of scope — pre-existing fixture, not TASK-018's concern.
- Canonical `https://example.org/…` links are a pre-existing baseURL placeholder, unrelated to this fix.

### Open questions (for site-manager → information-architect)

1. Should `.Params.images` remain authoritative-with-bundle-fallback (§3.5 rule), or should bundle-scan become canonical with `images[]` as pure overrides? The current rule is sound and documented — confirm it as the standing content-model contract so authors know a dangling `file:` warns but never breaks the page.
2. Authoring guidance: should the archetype/authoring guide warn that `hero_image` must be an actually-uploaded filename (the draft `hero.jpg` here dangles the same way `01.jpg` does)? Cards silently fall back to the first bundle image by 016A design — worth one line in the authoring guide.

---

## 2. Defect list

### Format note

Per the quality-auditor contract each issue follows Severity / Affected files / Owner / Finding / Recommendation / Verification.

---

## [Medium] Series-card slot still uses stored dims — EXIF-rotated cover gets wrong card slot

- Affected files: `layouts/portfolio/list.html:46-55` (slot logic line 53), `layouts/index.html:45-55` (slot logic line 53)
- Owner: `theme-engineer` (016A-owned; explicitly out of TASK-018 scope — correctly not touched by gallery-engineer)
- Finding: Both card templates resolve the cover the same way `picture.html` does (`hero_image` via `GetMatch`, else first bundle image) but compute the slot from **stored** dims (`gt $cover.Height $cover.Width`). Reproduced live in the draft build: the `more-street-photos` card renders `series-card-media is-landscape` (4/3 slot) while its cover is the EXIF-portrait R0000218, whose rendition is an upright `533×800` portrait thumb. Result: portrait image cropped into a landscape card slot — the same class of bug TASK-018 just fixed for gallery plates, one level up. Card *pixels* are upright (shared orient-aware `picture.html` path), so this is a slot mismatch, not a sideways image.
- Recommendation: In a dedicated theme-engineer batch, adopt the shared `gallery/orient.html` resolver in both files for the slot decision (keep the existing cover-resolution contract; map `isPortrait` → `is-portrait 3/4`, else `is-landscape 4/3`). No CSS shape change needed — slot classes already exist. Do not let gallery-engineer take this (AGENTS.md rule 8 + ledger ownership).
- Verification: Draft build with the repro bundle shows the `more-street-photos` card as `series-card-media is-portrait` with the 533×800 upright thumb; regression-check a normal-landscape series card stays `is-landscape`; `hugo --gc --minify` stays warning-free.

---

## [Low] Draft `hero_image: "hero.jpg"` dangles like `01.jpg` did — card covers rely on silent first-image fallback

- Affected files: `content/portfolio/more-street-photos/index.md:6` (fixture data, not a code defect — do not "fix" the repro; note for authoring guidance)
- Owner: `information-architect`
- Finding: The repro front matter's `hero_image` names a file that does not exist in the bundle. Cards handle this by design (016A: fall back to first bundle image, no warning), so the page works — but the authoring error is invisible, unlike the new warn-and-skip behavior inside the gallery grid. Inconsistent visibility of the same mistake class.
- Recommendation: One-line authoring-guide note (hero_image must name an uploaded file); optionally consider a `warnf` when `hero_image` misses *and* a bundle fallback is used. Content-model decision, not a code fix in this batch.
- Verification: Authoring guide contains the note; no template behavior change required for release.

---

## [Low] `figure.html` emits a per-plate `warnf` that is currently unreachable via `grid.html` (defense-in-depth, no action needed)

- Affected files: `layouts/partials/gallery/figure.html:44-46`
- Owner: `gallery-engineer` (informational only — no fix requested)
- Finding: `grid.html` now only passes resolved files, so `figure.html`'s unresolvable-file warning cannot fire through the grid path (confirmed: only the 2 grid warnings appeared, zero figure warnings). The figure-level warning is still correct as a guard for any future direct caller of the partial. Not a defect — recorded so a future auditor does not misread it as dead code to remove.
- Recommendation: None. Keep as-is.
- Verification: N/A (no change).

---

## 3. Explicit non-findings (checked, no defect)

- **No duplicate-first-image**: 7 distinct files, per-plate-distinct EXIF values, `total=7` derived from the final list (`grid.html:61-67`).
- **No sideways renditions**: portrait derivatives `640×960/1200×1800/1920×2880` (2:3), modal fulls `1920×2880` with consumed orientation flag.
- **CLS=0**: every `<img>` carries display-dims `width`/`height` + inline `aspect-ratio` inside a matching reserved slot.
- **Accessibility**: one `<h1>` per sampled page, no skipped heading levels, 0 empty `alt`, `aria-label`s on dialog/nav/media links, triple `#photo-N` anchors per plate, keyboard (`ArrowLeft/Right/Escape` in untouched `gallery.js`) + focus-restore path intact by code inspection.
- **Progressive enhancement**: all plate links are plain `href="#photo-N"`; grid/captions/metadata fully server-rendered; `<dialog>` lightbox is JS-only enhancement.
- **Performance**: responsive `srcset`+`sizes`, q85 WebP+JPEG, eager-4/lazy-rest, zero new JS, no new dependencies, no render-blocking additions (CSS change is additive aspect-ratio rules).
- **Nordic restraint**: no visual redesign — only orientation-slot classes; photography remains dominant; mobile inherits the unchanged 015 1-column composition.
- **Docs accuracy**: §3.4 (orient rule, AutoOrient rationale, Hugo v0.165.0 stored-dims behavior, boundary note) and §3.5 (resolve → warn-skip → bundle fallback, `total` semantics, card-cover distinction) all match implementation and observed output, including the honest flagging of the list/index boundary.

---

## 4. Risks

- **DEF-01 (card-slot mismatch) is user-visible on index pages** for any series whose cover carries EXIF rotation — but it affects only the card slot crop, never breaks navigation or renders sideways pixels, and the gallery detail pages (the subject of TASK-018) are fully correct. Medium severity, safe to ship the gallery fix first and batch the card fix with theme-engineer.
- **No test coverage for Rotate-90-CW / 180° / mirror flags (2–7 except 8)**: implementation handles them by construction (`AutoOrient` + upright-dims comparison), but the fixture only exercises Orientation-8 and Orientation-1. Low risk; a future fixture could add one rotated-each-way image.
- **58 s draft-build cost** for the 7× 25 MP repro (193 processed images) is inherent to full-res Hugo imaging, not introduced by TASK-018 (one extra `AutoOrient` filter pass on non-1 sources only; orientation-1 fixtures keep byte-identical renditions).
