# AGENTS.md

This repository is a Hugo-based photography portfolio and gallery website.

## Project intent

Build a mostly static website for a photo portfolio and gallery using Hugo and HTMX. The design language should be minimalist, clean, modern, and Nordic. JavaScript should be minimal and used only where it clearly improves the experience.

## Technical stack

- Hugo for site generation and content structure.
- HTMX for small progressive enhancements only; the site must remain functional with normal links and server-rendered HTML.
- Minimal custom JavaScript for theme toggle, keyboard interactions, and small UX enhancements.
- Semantic HTML and CSS-first implementation.
- Static-first image and content delivery.

## Site goals

- Fast page loads and low complexity.
- Strong typographic hierarchy and generous whitespace.
- Large, respectful photo presentation with minimal chrome.
- Accessible gallery navigation on desktop and mobile.
- Clean content model for projects, series, journal entries, and informational pages.

## Design direction

- Minimalist Nordic aesthetic: restrained palette, quiet typography, neutral surfaces, subtle contrast.
- Avoid decorative gradients, template-like feature grids, and JavaScript-heavy UI patterns.
- Keep interfaces calm and editorial rather than app-like.
- Let photography carry most of the visual weight.

## Core rules

1. Prefer static HTML output and Hugo-native patterns before adding HTMX.
2. Any HTMX enhancement must degrade gracefully to standard links or forms.
3. Avoid unnecessary JavaScript frameworks, client-side state stores, and SPA behavior.
4. Use semantic HTML, accessible headings, alt text, and keyboard-friendly interactions.
5. Optimize images and avoid layout shift (CLS = 0).

## Information architecture target

The default site structure should support:

- Home
- Portfolio index
- Series or projects
- Individual image or project detail pages
- Journal or notes
- About
- Contact

Optional sections may include exhibitions, prints, client work, or gear notes if they fit the editorial direction.

## Development workflow

This project uses the `superpowers` skill workflow:

- **New features & significant changes**: `brainstorming` → `writing-plans` → `using-git-worktrees` → `subagent-driven-development` (or `executing-plans`) → `requesting-code-review` → `verification-before-completion` → `finishing-a-development-branch`.
- **Bug fixes**: `systematic-debugging` → `verification-before-completion`.
- **Independent parallel work**: `dispatching-parallel-agents`.
- **Human review**: Review significant changes in Helix before merging or publishing.

### Verification & TDD adaptation for Hugo

This is a static Hugo site without a unit-test harness. Where `superpowers` calls for TDD or automated test runs, verify changes using Hugo-native checks instead of inventing synthetic unit tests:

- Run `hugo --gc --minify` (and `hugo -D --gc --minify` when testing drafts) and confirm 0 errors.
- Inspect generated HTML, responsive image derivatives, and links for affected pages.
- Verify against the review checklist below and `docs/checklists/quality-checklist.md`.
- If non-trivial JavaScript or tooling scripts are added, test those directly.

## Project documentation

- **Living reference docs**:
  - `docs/architecture/` — content model and authoring guide
  - `docs/theme/` — design system, color palette, series card contracts
  - `docs/gallery/` — gallery and EXIF pipeline architecture
  - `docs/checklists/quality-checklist.md` — detailed a11y, progressive enhancement, performance, and Nordic design checks
- **Historical archive** (from the initial multi-agent build; no longer actively maintained): `docs/plans/`, `docs/tasks/`, `docs/reviews/`.

## Review checklist

Before completing a change, verify:

- semantic heading structure (single `<h1>`, no skipped levels)
- keyboard access and visible focus states
- alt text coverage
- mobile usability
- graceful degradation without JavaScript / HTMX
- low JavaScript footprint
- image optimization and zero layout shift
- visual consistency with the Nordic brief
- no unnecessary dependencies

## Commands

```bash
hugo server -D
hugo --gc --minify
```
