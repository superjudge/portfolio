# Work Order: Phase 2 — Information Architecture & Content Contracts

- **Task ID**: TASK-003
- **Assigned Agent**: `information-architect`
- **Status**: READY

---

## 1. Objective

Define the Hugo content model, URL structure, site configuration, archetypes, and initial sample content for the photography portfolio, and document clear schema contracts for subsequent template development.

---

## 2. Context & Relevant Decisions

- The site is a static-first photography portfolio with a clean, minimalist Nordic aesthetic.
- The default site structure must support:
  - **Home**: Highlights/featured photography overview.
  - **Portfolio Index**: Overview of series/projects and work.
  - **Series / Projects**: Dedicated collection/series page grouping related photographs.
  - **Detail Pages**: Project or image detail presentation (when editorially valuable).
  - **Journal / Notes**: Editorial writing or process notes.
  - **About**: Photographer bio, statement, philosophy.
  - **Contact**: Minimalist contact information and links.
- Content authoring should be simple and obvious to write by hand in Helix.

---

## 3. Owned Files & Directories

- `content/**`
- `archetypes/**`
- `config/**` (or `hugo.toml`)
- `data/**`
- `docs/architecture/**`

---

## 4. Constraints

- **Do NOT edit**: `assets/css/**`, `assets/js/**`, or `layouts/**`.
- Prefer stable, human-readable URLs.
- Keep taxonomies lean (e.g. `tags` or `categories` only where they genuinely add discovery value).
- All content and navigation structures must be designed for server-rendered HTML and ordinary links first; do NOT assume HTMX is required for navigation.
- Ensure all sample images reference clear placeholders or standard path structures.

---

## 5. Acceptance Criteria

1. **Hugo Configuration**:
   - Clean, well-structured configuration (`hugo.toml` or `config/_default/`) containing site metadata, navigation menus (`main`, `footer`), taxomony definitions, and image processing presets if needed.
2. **Archetypes**:
   - `archetypes/series.md` (or `portfolio.md`): Front matter schema with `title`, `date`, `summary`, `hero_image`, `featured`, `location`, `tags`, `draft`.
   - `archetypes/journal.md`: Front matter schema with `title`, `date`, `summary`, `tags`, `draft`.
   - `archetypes/page.md`: Standard page archetype.
3. **Sample Content**:
   - `content/_index.md` (Home).
   - `content/portfolio/` with at least 2 distinct sample series/projects containing realistic front matter and body markdown.
   - `content/journal/` with at least 2 sample journal entries.
   - `content/about.md` and `content/contact.md`.
4. **Architecture Documentation**:
   - `docs/architecture/content-model.md` documenting:
     - All content types and their file paths.
     - Required vs optional front matter fields for each type.
     - Fallback behaviors for missing optional fields.
     - Taxonomy definitions and menu structures.
     - Contracts for template consumers (`theme-engineer` and `gallery-engineer`).

---

## 6. Dependencies

- **Predecessor**: TASK-001, TASK-002 (Complete).
- **Successor**: TASK-004 (`theme-engineer`), TASK-005 (`gallery-engineer`).

---

## 7. Expected Handoff & Next Owner

Upon task completion, `information-architect` must return:
1. Summary of changes made.
2. Complete list of files created or updated.
3. Assumptions made regarding content structure.
4. Open questions or items for human review.
5. Exact contract specification for `theme-engineer` and `gallery-engineer`.

**Next Step**: Site manager verification & human review in Helix before initiating Phase 3.
