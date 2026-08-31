# Work Order: TASK-009 — Content Authoring Guide (Journal & Portfolio Entries)

- **Task ID**: TASK-009
- **Assigned Agent**: `information-architect`
- **Status**: **DONE** (Approved & Merged in `f876a63`)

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

The resulting guide at `docs/architecture/authoring-guide.md` covers:

### 5.1. Overview & Quick Reference
- Summary of content types and their file locations:
  - Journal: Single markdown files in `content/journal/<slug>.md`
  - Portfolio: Leaf page bundle directories in `content/portfolio/<slug>/index.md` + image assets

### 5.2. Creating a Journal Entry
1. **Creation Methods**: CLI (`hugo new journal/my-new-note.md`) and manual creation in Helix.
2. **Front Matter Schema**: Required and optional field reference table and annotated YAML examples.
3. **Editorial Markdown Guidelines**: Section headings (`##`), prose formatting, blockquotes, tag conventions.
4. **Publishing**: `draft: false` toggle and verification with `hugo server -D`.

### 5.3. Creating a Portfolio Series Entry (Leaf Bundle)
1. **Bundle Structure**: Directory conventions (`content/portfolio/<series-slug>/index.md` + photo assets).
2. **Creation Methods**: CLI (`hugo new --kind series portfolio/<slug>/index.md`) and manual bundle setup.
3. **Series Front Matter Schema**: Series metadata and photographic plate array (`images[]` slice).
4. **Image Asset Best Practices**: Recommended resolutions (2000px–3000px), format support, automated Hugo responsive image processing (`640w`, `1200w`, `1920w`), aspect-ratio calculation for zero CLS, and placeholder fallback behavior.
5. **Narrative Body Text**: Artist statement and curatorial notes.

### 5.4. Verification & Local Preview
- Server preview commands, URL validation, and pre-publish checklist.

---

## 6. Delivery Summary & Output

- Delivered by `information-architect` in branch `implement_content_authoring_guide` (`f876a63`).
- Created [docs/architecture/authoring-guide.md](file:///home/mjl/src/portfolio/docs/architecture/authoring-guide.md) and audit report [docs/reviews/authoring-guide-audit.md](file:///home/mjl/src/portfolio/docs/reviews/authoring-guide-audit.md).
- Verified and merged by `site-manager` on 2026-08-31.
