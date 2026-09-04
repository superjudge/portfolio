# Orientation Audit — TASK-016A + TASK-016B

- **Auditor**: `quality-auditor`
- **Date**: 2026-09-04
- **Scope**: TASK-016A (orientation-aware series cards, portfolio index + home) and TASK-016B (orientation-aware gallery thumbnails + picture pipeline)
- **Baseline**: `docs/reviews/audit-report.md` (TASK-006), `docs/checklists/quality-checklist.md` (2026-09-01, all gates passed)
- **Release recommendation**: **APPROVE for human review in Helix** — no Blockers, no Highs, no Mediums. Two Low process-hygiene items below, neither blocks release.

---

## 1. Summary — pass/fail per acceptance criterion

| # | Criterion | Verdict | Evidence |
| :--- | :--- | :---: | :--- |
| 016A-1 | Landscape → 4/3, portrait → 3/4, no cross-orientation crop; uniform gaps, no masonry; overflow hidden + hover + object-fit correct | **PASS** | Temp portrait fixture (`hero_image: p1-portrait.jpg`, 900×1200) rendered `series-card-media is-portrait` with a 600×800 thumb (`width=600 height=800`, `aspect-ratio:600/800`); 3 live landscape series rendered `is-landscape`. `.series-card-media` keeps `overflow: hidden`, hover `scale(1.02)`, `object-fit: cover`; `.series-grid` gaps untouched |
| 016B-1 | Portrait → 3/4 thumb, landscape → 3/2 thumb; columns 4/3/2/1 unchanged; modal + EXIF + keyboard intact | **PASS** | 5-plate mixed fixture: 3× `gallery-figure is-portrait` + 2× `is-landscape` on both `<figure>` and `.gallery-media-wrapper`; grid breakpoints 1/2/3/4 columns unchanged; `data-full-src/width/height` + EXIF bindings present; `gallery.js` byte-identical (ArrowLeft/ArrowRight/Escape intact) |
| CLS | CLS=0 (`width`/`height` + reserved slot); eager/lazy preserved; `sizes` preserved | **PASS** | Every audited `<img>` carries explicit `width`/`height` + inline `aspect-ratio` inside a reserved-ratio slot; 5-plate fixture: 4× `loading=eager`, 1× `loading=lazy`; `sizes="…25vw…33vw…50vw…100vw"` on all gallery thumbs, default `sizes` on cards unchanged |
| A11Y | Semantic headings, alt coverage, keyboard, mobile, no-JS `#photo-N` fallback | **PASS** | Full-site heading audit: 0 skipped levels, exactly one `<h1>` per content page (`h1→h2` on portfolio index, series detail, home `h1→h2→h3`); 0 empty `alt`; each plate has 3× `#photo-N` links (media, title, anchor); `:focus-visible` rules untouched; single-column <640px composes without overflow |
| Perf/brief | Low JS footprint, image optimization, Nordic consistency, no new deps | **PASS** | `gallery.js` untouched (built `gallery.min.js` 4717 B, within <5 KB budget); WebP+JPEG q85 pipeline preserved; CSS delta is 4 aspect-ratio rules only — no new effects, palette, or type changes |
| Build | Clean build, no broken links, no layout shift | **PASS** | `hugo --gc --minify`: 0 errors, 0 warnings; 576 internal links / 49 pages: 0 broken; `content/` clean after audit, no stale `public/` artifacts |

---

## 2. Files reviewed (read-only)

- `layouts/portfolio/list.html:35-57` — cover resolution (`hero_image` GetMatch → `*name*` glob → first bundle image), `$orientation` via `gt $cover.Height $cover.Width`, defaults `is-landscape`
- `layouts/index.html:33-57` — identical contract for Home Selected Series (also fixes the `$`-scoping class of bug DEF-004 by capturing `$series := .`)
- `layouts/partials/gallery/picture.html:46-56` — `thumbnail:true` branch: portrait `Fit "600x800 webp/jpg q85"`, landscape `Fit "800x600 …"`; `<picture>`/dimensions/loading/decoding contract unchanged
- `layouts/partials/gallery/figure.html:64-82,96` — orientation from resolved `$imgRes`, `is-portrait`/`is-landscape` on `<figure>` + `.gallery-media-wrapper`; `sizes`, `data-full-*`, EXIF bindings, `cond (le $index 4) "eager" "lazy"` all unchanged; non-thumbnail `Resize` variant path intentionally kept per `gallery-architecture.md` §3.4
- `layouts/partials/gallery/grid.html` — unchanged (no orientation logic needed; correctly out of the diff)
- `assets/css/components.css:94-112` (§2 cards) and `:497-514` (§8 gallery) — additive aspect-ratio overrides only; base defaults, `overflow`, hover scale, `object-fit: cover`, grid gaps/columns all untouched
- `assets/js/gallery.js` — confirmed **unmodified** (`git diff` shows no `assets/js/**` changes)
- `docs/theme/series-cards.md`, `docs/gallery/gallery-architecture.md` §3.3–§3.4 — contracts match implementation
- Built output: `public/portfolio/index.html`, `public/index.html`, `public/portfolio/{northern-edge,silent-fjords,coastal-silence}/index.html`, plus temp-fixture pages (removed after verification)

---

## 3. Commands run and results

```bash
hugo --gc --minify
# hugo v0.165.0 — 0 errors, 0 warnings
# Final (fixtures removed): Pages 52, Processed images 49, Aliases 19, Cleaned 0
# With temp fixture: Pages 53, Processed images 74 — portrait rotation proven, then removed

git status --porcelain   # only the 7 worker-modified files + untracked process/docs files; content/ clean
git diff HEAD --name-only
# assets/css/components.css, docs/gallery/gallery-architecture.md, docs/tasks/task-ledger.md,
# layouts/index.html, layouts/partials/gallery/{figure,picture}.html, layouts/portfolio/list.html
# → no assets/js/**, no content/**, no config/** changes. Boundary respected.

# Temp-fixture proof (content/portfolio/zz-audit-tmp/, 3× portrait 900×1200 via PIL + 2× landscape 1200×800):
# - portfolio index: 3× is-landscape + 1× is-portrait; portrait card img 600×800, aspect-ratio:600/800
# - series detail: 3× is-portrait (900×1200 imgs) + 2× is-landscape (1200×800); eager×4 / lazy×1;
#   sizes preserved ×10; id=photo-1..5; h1→h2 contiguous; data-full-900×1200 / 1200×800; home unaffected (0 zz refs)
# Fixture removed afterwards; rebuilt; ls confirms content/portfolio/ = 3 live series only; public/ stale dirs removed.

# Link integrity (final tree): 49 pages, 576 internal links, 0 broken
# Heading audit (final tree, all pages): exactly one <h1>, 0 skipped levels
# identify: all 10 live fixtures 1200×800 landscape (+ no hero.jpg in any bundle → first-image fallback path active everywhere, consistent between template logic and picture.html fallback)
```

---

## 4. Assumptions

- Square images (`w == h`) fall through to the landscape slot by design (`gt $h $w` is false). Verified by code reading only — no square fixture exists; logic is trivially correct.
- Gallery detail thumbs intentionally use the `Resize` variant path, not the new `Fit` portrait branch (`figure.html` omits `thumbnail:true`); orientation there is expressed purely via the CSS slot. This matches `gallery-architecture.md` §3.4, so it is conformance, not a gap. The `600x800` Fit branch is exercised by series cards (`thumbnail:true` callers).
- Landscape card renditions (`Fit 800x600` of 1200×800 sources → 800×533 ≈ 3:2) sit in a 4:3 slot, so `object-fit: cover` trims sides slightly. This is within-orientation cropping, explicitly permitted by the two-ratio contract, and pre-dates this batch.
- `public/` is gitignored build output; stale hashed assets there have no repo impact.

---

## 5. Open questions (for site-manager, non-blocking)

1. Should a permanent portrait series (or a documented temp-fixture recipe) be added so the portrait path stays exercised without ad-hoc fixtures? All 10 committed fixtures are landscape.
2. Confirm Helix human review builds from a clean tree (stale `public/` artifacts linger across incremental local builds; harmless but noted in DEF-016AB-01).

---

## 6. Defect list

### ## [Low] Stale worker temp-fixture artifact left in build output

- Affected files: `public/portfolio/zz-temp-portrait-check/index.html` (removed during this audit; `public/` is gitignored)
- Owner: `site-manager` (process hygiene; originating worker batch unidentified)
- Finding: A previous worker's temporary portrait-proof page survived in `public/` after its `content/` fixture was removed, because plain `hugo` builds do not prune stale output directories. A reviewer serving `public/` directly would see a phantom fourth series. No repo impact (`public/` untracked), and the auditor deleted it plus re-verified.
- Recommendation: Prefer `hugo --gc --minify --cleanDestinationDir` (or a fresh-clone build) for review builds; require workers to rebuild after removing temp fixtures.
- Verification: `ls public/portfolio/` shows only `coastal-silence northern-edge silent-fjords index.html index.xml`; `git status --porcelain` shows no `content/` residue.

### ## [Low] Worker edits to site-manager-owned task ledger; work-order Status fields stale

- Affected files: `docs/tasks/task-ledger.md:22-23`, `docs/tasks/task-016A-orientation-aware-series-cards.md:5`, `docs/tasks/task-016B-orientation-aware-gallery-thumbnails.md:5`
- Owner: `site-manager`
- Finding: The ledger gained two `DONE` rows (content-correct), but `docs/tasks/**` is site-manager-owned per AGENTS.md, and both work-order files still read `Status: TODO` while the ledger reads `DONE`. Cosmetic inconsistency only; no product impact.
- Recommendation: Site-manager reconciles ledger ownership practice (either update ledger centrally or grant explicit permission) and flips both work orders to `DONE`.
- Verification: Work-order `Status` fields and ledger rows agree; future worker diffs contain no `docs/tasks/task-ledger.md` unless explicitly assigned.

---

## 7. Risks / impacts

- **First real portrait series will be the first committed-content exercise of the portrait path.** Risk is low (path proven with temp fixtures covering card slot, Fit rendition, gallery slots, eager/lazy, modal bindings), but a visual glance at the first portrait series in Helix is warranted.
- **No regressions detected**: grid columns, gaps, hover, focus, modal, EXIF, keyboard, RSS/pagination-adjacent markup, and Nordic restraint are all byte-identical outside the four additive aspect-ratio rules and the two orientation-class emissions.
- **No follow-up implementation batch required** unless site-manager wants the open questions actioned. Next owner: `site-manager` to triage the two Low items and advance to Helix human review.
