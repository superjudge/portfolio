# Master Plan: Hugo Photography Portfolio

## 1. Project Intent & Vision

Build a clean, minimalist, modern Nordic photography portfolio and gallery website using Hugo as the static site generator and HTMX for small, progressive enhancements only.

The design language emphasizes:
- Restrained color palette (monochrome / neutral surfaces with subtle contrast).
- Generous whitespace and disciplined typographic hierarchy.
- Large, respectful photo presentation with minimal interface chrome.
- Static-first delivery: 100% functional with JavaScript disabled.
- Low complexity, fast page loads, and zero layout shift.

---

## 2. Governance & Agent Roles

| Agent | Responsibility | Allowed Paths | Forbidden Paths |
| :--- | :--- | :--- | :--- |
| **site-manager** | Orchestration, task ledger, work orders, dependency management | `docs/plans/**`, `docs/tasks/**`, `docs/reviews/**` | Implementation files (`layouts/`, `content/`, `assets/`, etc.) |
| **information-architect** | Content model, taxonomies, front matter schemas, URL structures, config, sample content | `content/**`, `archetypes/**`, `config/**`, `data/**`, `docs/architecture/**` | `assets/css/**`, `assets/js/**`, `layouts/**` |
| **theme-engineer** | Sitewide templates (`baseof.html`), design tokens, CSS styling, header/footer/nav shells | `layouts/**`, `assets/css/**`, `static/**`, `docs/theme/**` | `content/**`, `archetypes/**`, `data/**`, `config/**`, `assets/js/**` |
| **gallery-engineer** | Gallery templates, project/image detail views, image presentation partials, HTMX progressive enhancements | `layouts/portfolio/**`, `layouts/partials/gallery/**`, `assets/js/**`, `docs/gallery/**` | `content/**`, `archetypes/**`, `config/**`, sitewide `assets/css/**` |
| **quality-auditor** | Accessibility (a11y), performance, semantic HTML, link checking, visual consistency review | `docs/reviews/**`, `docs/checklists/**` | Implementation files (read-only) |

---

## 3. Project Phases & Milestones

```mermaid
flowchart TD
    Phase1[Phase 1: Planning & Setup\nOwner: site-manager]
    Phase2[Phase 2: Information Architecture & Content Contracts\nOwner: information-architect]
    Phase3A[Phase 3A: Theme Shell & Nordic Design System\nOwner: theme-engineer]
    Phase3B[Phase 3B: Gallery Presentation & HTMX Hooks\nOwner: gallery-engineer]
    Phase4[Phase 4: Quality & Accessibility Audit\nOwner: quality-auditor]
    Phase5[Phase 5: Release & Verification\nOwner: site-manager / Human Review]

    Phase1 --> Phase2
    Phase2 --> Phase3A
    Phase2 --> Phase3B
    Phase3A --> Phase4
    Phase3B --> Phase4
    Phase4 --> Phase5
```

### Phase 1: Planning & Orchestration Setup (Current)
- **Deliverables**: Initialized Git repository, `.gitignore`, `docs/plans/master-plan.md`, `docs/tasks/task-ledger.md`, and Phase 2 Work Order.
- **Owner**: `site-manager`.

### Phase 2: Information Architecture & Content Modeling
- **Deliverables**:
  - Hugo site configuration (`hugo.toml` or `config/_default/`).
  - Content archetypes (`archetypes/series.md`, `archetypes/journal.md`, `archetypes/page.md`).
  - Initial sample content tree in `content/` covering Home, Portfolio/Series, Detail Pages, Journal, About, and Contact.
  - Architecture contract documentation in `docs/architecture/content-model.md`.
- **Owner**: `information-architect`.
- **Quality Gate**: Human review and explicit approval of content schemas and URL structures.

### Phase 3: Parallel Implementation
- **Phase 3A (Theme Shell)**:
  - Base layout template (`layouts/_default/baseof.html`), header, footer, mobile-friendly navigation.
  - CSS tokens (`assets/css/`): typography, spacing, minimalist Nordic color palette, reset, utility classes.
  - Single page template (`layouts/_default/single.html`), list template (`layouts/_default/list.html`).
  - Owner: `theme-engineer`.
- **Phase 3B (Gallery & Progressive Enhancement)**:
  - Portfolio index (`layouts/portfolio/list.html`), series layout (`layouts/portfolio/single.html` or series bundle).
  - Image presentation partials with responsive srcset/picture elements and layout shift prevention.
  - Optional progressive enhancements (e.g. HTMX-driven filtering, smooth detail swap) with full static HTML fallback.
  - Owner: `gallery-engineer`.

### Phase 4: Quality & Accessibility Audit
- **Deliverables**:
  - A11y evaluation (WCAG AA, heading hierarchy, ARIA landmarks, keyboard navigation, focus rings).
  - Performance and image delivery audit (LCP, CLS, responsive sizes).
  - Static fallback verification (HTMX disabled behavior).
  - Defect report with owner routing in `docs/reviews/audit-report.md`.
- **Owner**: `quality-auditor`.

### Phase 5: Final Review & Release
- Resolve all blocker and high-severity defects.
- Final human review in Helix.
- Production build validation (`hugo --gc --minify`).
