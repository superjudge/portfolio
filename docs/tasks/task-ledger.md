# Task Ledger

| Task ID | Phase | Title | Owner | Dependencies | Status | Artifacts / Output |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TASK-001** | Phase 1 | Git repository initialization & setup | `site-manager` | None | **DONE** | `.gitignore`, Initial Commit (`0fd8126`) |
| **TASK-002** | Phase 1 | Master Plan & Task Ledger creation | `site-manager` | TASK-001 | **DONE** | `docs/plans/master-plan.md`, `docs/tasks/task-ledger.md` (`1b42b85`) |
| **TASK-003** | Phase 2 | Information Architecture & Content Contracts | `information-architect` | TASK-002 | **DONE** | `docs/architecture/content-model.md`, `content/**`, `archetypes/**`, `hugo.toml` (`8522ff9`) |
| **TASK-004** | Phase 3A | Base Theme Shell, Nordic Design System & Core Layouts | `theme-engineer` | TASK-003 | **DONE** | `layouts/_default/**`, `layouts/journal/**`, `assets/css/**`, `docs/theme/design-system.md` (`af1e2f4`) |
| **TASK-005** | Phase 3B | Gallery Templates, Image Presentation Partials & HTMX Hooks | `gallery-engineer` | TASK-003, TASK-004 | **DONE** | `layouts/portfolio/**`, `layouts/partials/gallery/**`, `assets/js/**`, `docs/gallery/gallery-architecture.md` (`30c1bbe`) |
| **TASK-006** | Phase 4 | Comprehensive Quality, A11y & Performance Audit | `quality-auditor` | TASK-004, TASK-005 | **DONE** | `docs/reviews/audit-report.md`, `docs/checklists/quality-checklist.md` (`dc484da`) |
| **TASK-007A**| Phase 5 | Remediation Batch 5A: Content Headings (DEF-001) | `information-architect` | TASK-006 | **DONE** | `content/about.md`, `content/contact.md` (`e5f4d89`) |
| **TASK-007B**| Phase 5 | Remediation Batch 5B: Contrast, Home Cover, CSS Bundling, Social Meta, Post-Nav (DEF-003, 004, 005, 006, 008) | `theme-engineer` | TASK-006 | **DONE** | `assets/css/tokens.css`, `components.css`, `layouts/index.html`, `layouts/partials/head.html` (`6c71ca8`) |
| **TASK-007C**| Phase 5 | Remediation Batch 5C: Plate Heading H2, Inline Styles Cleanup, Lightbox Cleanup (DEF-002, 005, 007, 009) | `gallery-engineer` | TASK-006 | **DONE** | `layouts/partials/gallery/figure.html`, `layouts/portfolio/**`, `assets/js/gallery.js` (`b3985bd`) |
| **TASK-008** | Phase 5 | Final Production Build & Release Gate Verification | `site-manager` / `quality-auditor` | TASK-007A, 7B, 7C | **DONE** | Clean production build (`hugo --gc --minify`, 0 errors/warnings) |
| **TASK-009** | Phase 6 | Content Authoring Guide: Journal & Portfolio Entries | `information-architect` | TASK-008 | **DONE** | `docs/architecture/authoring-guide.md`, `docs/reviews/authoring-guide-audit.md` (`f876a63`) |
| **TASK-010** | Maintenance | Fix Float Type Cast in Image Resizing Partial (`picture.html`) | `gallery-engineer` | None | **DONE** | `layouts/partials/gallery/picture.html`, `docs/gallery/gallery-architecture.md` (`e336912`) |
| **TASK-011** | Enhancement | Automated EXIF Image Metadata Extraction & Fallback Architecture | `gallery-engineer` | TASK-010 | **DONE** | `layouts/partials/gallery/exif.html`, `docs/gallery/exif-analysis.md` (`7e6d32d`) |
| **TASK-012** | Maintenance | Fix EXIF Metadata Accessor & Resolution in `gallery/exif.html` | `gallery-engineer` | TASK-011 | **DONE** | `layouts/partials/gallery/exif.html`, `docs/reviews/exif-fix-audit-report.md` (`3826196`) |
| **TASK-013** | Redesign | Unify Color Scheme into Single Theme from `docs/theme/colors.md` | `theme-engineer` | TASK-012 | **DONE** | `assets/css/tokens.css`, `docs/theme/design-system.md` (`d71d837`) |
| **TASK-014** | Maintenance | Center Gallery Lightbox Carousel Modal in Browser Viewport | `gallery-engineer` | TASK-013 | **DONE** | `assets/css/components.css`, `docs/reviews/center-gallery-carousel-dialog-audit.md` (`e2170a6`) |
| **TASK-015** | Feature | Responsive Multi-Column Thumbnail Grid for Series Landing Pages | `gallery-engineer` | TASK-014 | **DONE** | `layouts/partials/gallery/grid.html`, `assets/css/components.css`, `assets/js/gallery.js` (`5defdb6`) |
| **TASK-016** | Bug Fix | Fix Handling of Filenames with Spaces in Gallery Carousel Modal | `gallery-engineer` | TASK-015 | **DONE** | `assets/js/gallery.js`, `layouts/partials/gallery/**`, `docs/reviews/task-016-images-with-spaces-audit.md` |
| **TASK-017** | Bug Fix | Fix Missing Image Metadata in Carousel Overlay for Stella 18 | `gallery-engineer` / `information-architect` | TASK-016 | **CANCELLED** | `docs/tasks/task-017-investigate-stella-18-carousel-metadata.md` (Metadata missing from files; current omission behavior confirmed correct) |
