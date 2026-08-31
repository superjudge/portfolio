# Work Order: TASK-009 — Content Authoring Guide (Journal & Portfolio Entries)

- **Task ID**: TASK-009
- **Assigned Agent**: `information-architect`
- **Status**: **READY**

---

## 1. Objective

Create a clear, practical, step-by-step authoring guide in `docs/architecture/authoring-guide.md` documenting how to create, format, and publish new **Journal Entries** and new **Portfolio Series** (leaf page bundles) for the Hugo photography portfolio.

---

## 2. Context & Content Model Alignment

- The authoring process must be optimized for fast, frictionless content entry in text editors (specifically Helix).
- All instructions must align with:
  - Archetypes: `archetypes/journal.md` and `archetypes/series.md`.
  - Architecture: `docs/architecture/content-model.md`.
  - Static-First Primacy: Clean markdown, semantic headings, and descriptive alt text.

---

## 3. Owned Files & Directories

- `docs/architecture/authoring-guide.md`
- `docs/architecture/**`

---

## 4. Constraints & Boundaries

- **Do NOT edit**:
  - `layouts/**`
  - `assets/**`
  - `static/**`

---

## 5. Acceptance Criteria & Required Guide Sections

The resulting guide at `docs/architecture/authoring-guide.md` must cover:

### 5.1. Overview & Quick Reference
- Summary of content types and their file locations:
  - Journal: Single markdown files in `content/journal/<slug>.md`
  - Portfolio: Leaf page bundle directories in `content/portfolio/<slug>/index.md` + image assets

### 5.2. Creating a Journal Entry
1. **Creation Methods**:
   - Via Hugo CLI: `hugo new journal/my-new-note.md`
   - Via manual creation in Helix/editor: Creating `content/journal/my-new-note.md`
2. **Front Matter Schema**:
   - Detailed field table (Required: `title`, `date`, `slug`, `summary`, `draft`; Optional: `location`, `hero_image`, `tags`).
   - Annotated example front matter block.
3. **Editorial Markdown Guidelines**:
   - Heading structure: Start subheadings at `##` (never skip from `<h1>` to `<h3>`).
   - Formatting: Blockquotes, emphasis, paragraph spacing, and tag selection.
4. **Publishing**: Toggling `draft: false` and verifying with `hugo server -D`.

### 5.3. Creating a Portfolio Series Entry (Leaf Bundle)
1. **Bundle Structure**:
   - Directory convention: `content/portfolio/<series-slug>/`
   - Content file: `content/portfolio/<series-slug>/index.md`
   - Image files: Placing photographic assets (`hero.jpg`, `01-title.jpg`, etc.) directly inside the bundle directory.
2. **Creation Methods**:
   - Via Hugo CLI: `hugo new --kind series portfolio/my-series`
   - Via manual directory and file creation.
3. **Series Front Matter Schema**:
   - Series-level fields (`title`, `date`, `slug`, `summary`, `hero_image`, `featured`, `weight`, `location`, `camera`, `tags`, `draft`).
   - Photographic plate array (`images[]` slice):
     - `file` (matching local image filename)
     - `title` (photograph title)
     - `alt` (mandatory descriptive text for accessibility)
     - `caption` (curatorial context)
     - Technical exposure fields (`camera`, `focal_length`, `aperture`, `shutter_speed`, `iso`, `year`)
4. **Image Asset Best Practices**:
   - Recommended source resolutions (e.g. 2000px–3000px long edge).
   - Supported formats (JPEG, WebP, PNG).
   - How Hugo Pipes automatically generates responsive `640w`, `1200w`, `1920w` WebP/JPEG variants and calculates aspect ratios for zero CLS.
   - Fallback behavior: How the site safely renders architectural SVG placeholders when image files have not yet been placed in the bundle.
5. **Narrative Body Text**:
   - Writing the artist statement / series background in the markdown body below the front matter.

### 5.4. Verification & Local Preview
- Local server commands: `hugo server` and `hugo server -D` (draft mode).
- Testing URLs: `/portfolio/<series-slug>/` and `/journal/<note-slug>/`.
- Pre-publish checklist (alt text completeness, draft flag, tags validation).

---

## 6. Dependencies & Handoff

- **Predecessor**: TASK-008 (Complete).
- **Assigned Agent**: `information-architect`.
- **Handoff**: Summary of created guide and verification that all documented commands and front matter schemas match actual codebase archetypes and templates.
