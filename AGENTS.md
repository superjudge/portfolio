# AGENTS.md

This repository is a Hugo-based photography portfolio and gallery website.

## Project intent

Build a mostly static website for a photo portfolio and gallery using Hugo and HTMX. The design language should be minimalist, clean, modern, and Nordic. JavaScript should be minimal and used only where it clearly improves the experience. Antigravity should coordinate specialist agents with strict boundaries rather than using one general-purpose coding agent.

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
5. Optimize images and avoid layout shift.
6. The site-manager plans and assigns work but does not implement code.
7. Worker agents must respect file ownership boundaries defined below.
8. No worker should modify the same file family as another worker in the same batch unless explicitly reassigned by the site-manager.
9. Human review in Helix happens between major batches.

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

## Agent workflow

### Phase 1: plan

The site-manager defines:

- scope
- acceptance criteria
- dependencies
- batching and sequencing
- success metrics per agent

### Phase 2: architecture

The information-architect defines content types, taxonomies, front matter, menus, and URL conventions before UI work expands. This prevents conflicting assumptions between implementation agents.

### Phase 3: implementation

The theme-engineer and gallery-engineer may work in parallel once architecture is approved, provided they stay within their file boundaries and agreed interfaces. Antigravity’s documented orchestration patterns support this manager-plus-specialist workflow.

### Phase 4: audit

The quality-auditor reviews accessibility, performance, semantics, broken links, image strategy, and design consistency, then returns a defect list for targeted fixes.

## File ownership

### site-manager

May write:

- `docs/plans/**`
- `docs/tasks/**`
- `docs/reviews/**` only for aggregation summaries

Must not edit:

- `layouts/**`
- `assets/**`
- `content/**`
- `archetypes/**`
- `config/**`
- `static/**`

### information-architect

May write:

- `content/**`
- `archetypes/**`
- `config/**`
- `data/**`
- `docs/architecture/**`

Must avoid:

- visual styling changes in `assets/css/**`
- gallery interaction code except interface contracts and content requirements

### theme-engineer

May write:

- `layouts/**`
- `assets/css/**`
- `static/**`
- `docs/theme/**`

Must avoid:

- changing content taxonomy or front matter contracts without approval
- adding heavy JavaScript patterns

### gallery-engineer

May write:

- gallery-related files in `layouts/**`
- `assets/js/**`
- image presentation partials
- `docs/gallery/**`

Must avoid:

- broad sitewide styling not required for gallery behavior
- changing content model without approval

### quality-auditor

May write:

- `docs/reviews/**`
- `docs/checklists/**`

Read-only by default everywhere else unless assigned a fix batch by the site-manager.

## Review checklist

Before a batch is considered complete, verify:

- semantic heading structure
- keyboard access
- alt text coverage
- mobile usability
- graceful degradation without HTMX
- low JavaScript footprint
- image optimization and low layout shift
- visual consistency with the Nordic brief
- no unnecessary dependencies

## Commands

Adjust these to the actual repo when needed:

```bash
hugo server -D
hugo
```

Optional validation commands may be added later for link checking, HTML validation, or Lighthouse-style audits.

## Deliverable expectations

Each worker should return:

- a concise summary of what changed
- files changed
- assumptions made
- open questions
- anything that may affect another agent

The site-manager should convert that into the next task batch, not re-implement the work.
