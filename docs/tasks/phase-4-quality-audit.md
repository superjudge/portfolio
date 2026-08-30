# Work Order: Phase 4 — Comprehensive Quality, Accessibility & Performance Audit

- **Task ID**: TASK-006
- **Assigned Agent**: `quality-auditor`
- **Status**: **READY**

---

## 1. Objective

Perform an end-to-end quality audit of the complete Hugo photography portfolio codebase across accessibility (WCAG AA), HTML semantics, static-first zero-JS functionality, responsive layout stability (zero CLS), visual consistency with the Nordic brief, and link integrity. Deliver a prioritized, owner-routed defect report.

---

## 2. Context & Quality Bar

- **Project Intent**: A static-first, minimalist Nordic photography portfolio for *Astrid Lindholm*.
- **Static Primacy**: Core content, navigation, and portfolio browsing must operate flawlessly without JavaScript.
- **Codebase Scope**: All layout templates (`layouts/`), CSS assets (`assets/css/`), scripts (`assets/js/`), content files (`content/`), and configuration (`hugo.toml`).

---

## 3. Owned Files & Directories

- `docs/reviews/**`
- `docs/checklists/**`

---

## 4. Forbidden Paths & Access Rules

- **Read-Only Everywhere Else**: Do NOT edit `layouts/**`, `assets/**`, `content/**`, `archetypes/**`, or `hugo.toml`.
- Produce actionable issue reports routed to the respective specialist owner (`theme-engineer`, `gallery-engineer`, or `information-architect`).

---

## 5. Audit Review Criteria & Acceptance Standards

### A. Accessibility (WCAG 2.1 AA)
1. **Headings**: Exactly one `<h1>` per page; strictly logical heading hierarchy without skipped levels (`<h1>` → `<h2>` → `<h3>`).
2. **Landmarks & Skip-Link**: Verify `<header>`, `<nav>`, `<main id="main-content" tabindex="-1">`, `<footer>`, and functional `.skip-link`.
3. **Keyboard & Focus**: All interactive elements (links, buttons, form inputs, dialog controls) must have visible focus indication (`:focus-visible`).
4. **Color Contrast**: Normal text >= 4.5:1, large text/headers >= 3:1 against background across both light and dark modes.
5. **Alt Text Coverage**: Every content image must have meaningful, descriptive alt text.

### B. Static-First & Progressive Enhancement
1. **Zero-JS Functionality**: Verify that disabling JavaScript allows complete site navigation (Home → Portfolio → Series → Journal → About → Contact) and photographic plate inspection.
2. **Link Integrity**: No broken relative or absolute links; trailing-slash URL consistency.
3. **Modal / Dialog**: Native `<dialog>` behavior with keyboard trapping and clean focus restoration.

### C. Performance & Layout Stability
1. **Cumulative Layout Shift (CLS)**: Images and media containers must reserve explicit dimensions / aspect ratios to ensure zero shift.
2. **Asset Optimization**: Hugo Pipes bundling, minification, and fingerprinting in production builds.
3. **Payload Budget**: Low JavaScript footprint (<5KB total).

### D. Nordic Editorial Consistency
1. Typography, whitespace, neutral palette, and restraint adhering to `docs/theme/design-system.md`.
2. Clean mobile and desktop responsiveness without horizontal overflowing or awkward text wrapping.

---

## 6. Required Deliverable Format

Deliver the comprehensive audit report at `docs/reviews/audit-report.md` using the canonical defect format:

```md
## [Severity] Short issue title

- **Affected files**: `path/to/file`
- **Owner**: `theme-engineer` | `gallery-engineer` | `information-architect`
- **Finding**: What is wrong and why it matters.
- **Recommendation**: Specific repair direction.
- **Verification**: How to determine that the issue is resolved.
```

**Severity Definitions**:
- `Blocker`: Breaks builds, content access, navigation, or critical accessibility.
- `High`: Substantial usability, accessibility, performance, or architectural issue.
- `Medium`: Clear defect or inconsistency that should be corrected before release.
- `Low`: Polish or maintainability improvement.

---

## 7. Dependencies & Handoff

- **Predecessors**: TASK-003, TASK-004, TASK-005 (Complete).
- **Handoff Target**: `site-manager` for defect aggregation and assignment in Phase 5 (Remediation & Final Release).
