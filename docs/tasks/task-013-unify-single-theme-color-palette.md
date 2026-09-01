# Work Order: TASK-013 — Unify Site Color Scheme into Single Theme from Palette

- **Task ID**: TASK-013
- **Assigned Agent**: `theme-engineer`
- **Status**: **READY**

---

## 1. Objective

Update the site color scheme to use a single, unified Nordic color palette based on [`docs/theme/colors.md`](file:///home/mjl/src/portfolio/docs/theme/colors.md), removing dual dark/light theme switching (`@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`/`[data-theme="light"]`).

---

## 2. Context & Requirements

1. **Single Theme Only**: Remove dark and light mode branching to establish one cohesive, warm Nordic editorial identity.
2. **Palette Source**: Implement the palette defined in [`docs/theme/colors.md`](file:///home/mjl/src/portfolio/docs/theme/colors.md):
   - **Warm linen** (`#F5F0E6`): Main page background, canvas, and large quiet surfaces.
   - **Oat** (`#E7DDCD`): Secondary surfaces, cards, panels, dividers, and hover surfaces.
   - **Charcoal brown** (`#3F403A`): Primary text, headings, brand mark, and icons.
   - **Nordic sage** (`#87917D`): Secondary actions, labels, diagrams, and metadata badges.
   - **Pine** (`#526352`): Interactive links, buttons, selected states, and active indicators.
   - **Dusty salmon** (`#D98C7C`): Accents, calls to action, highlights, and alerts.
   - **Blush clay** (`#E9B7AA`): Soft highlights, subtle badges, and tags.
   - **Ochre** (`#B99257`): Warm details and small accents.

---

## 3. Scope & Token Mapping in `assets/css/tokens.css`

Map the palette to functional semantic tokens on `:root`:

| Token | Assigned Color / Value | Role & Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#F5F0E6` (Warm linen) | Primary page and body background |
| `--color-bg-subtle` | `#E7DDCD` (Oat) | Card backgrounds, image placeholders, subtle panels |
| `--color-bg-elevated` | `#F5F0E6` / `#FAF6EE` | Modal backgrounds, elevated overlays |
| `--color-text-primary` | `#3F403A` (Charcoal brown) | Headings, article titles, body copy ($> 10:1$ contrast) |
| `--color-text-secondary`| `#526352` (Pine) / `#4D4E46` | Summaries, captions, subtitles ($> 6:1$ contrast) |
| `--color-text-muted` | `#526352` (Pine) / `#66685F` | Dates, plate indices, technical metadata ($> 4.5:1$ contrast) |
| `--color-border` | `#D6CBBA` (Calibrated Oat) | Primary container hairline borders and dividers |
| `--color-border-subtle` | `#E7DDCD` (Oat) | Card borders, secondary grid rules |
| `--color-accent` | `#526352` (Pine) / `#D98C7C` | Interactive highlights and link accents |
| `--color-accent-hover` | `#3F403A` (Charcoal brown) | Interactive hover state |
| `--color-focus` | `#526352` (Pine) | Accessible high-contrast focus ring |
| `--color-tag-bg` | `#E7DDCD` (Oat) | Tag badge surface |
| `--color-tag-text` | `#3F403A` (Charcoal brown) | Tag badge text label |

---

## 4. Owned Files & Directories

- `assets/css/tokens.css`
- `assets/css/**` (if any component-specific colors require adjustment)
- `docs/theme/design-system.md`
- `docs/theme/**`

---

## 5. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `layouts/portfolio/**`
  - `archetypes/**`

---

## 6. Acceptance Criteria

1. **Removal of Dual Themes**:
   - In `assets/css/tokens.css`, remove all `@media (prefers-color-scheme: dark)`, `[data-theme="dark"]`, and `[data-theme="light"]` blocks.
   - All color variables reside cleanly under single `:root`.
2. **Color Palette Fidelity**:
   - Verify all 8 colors from `docs/theme/colors.md` are accurately integrated into semantic and utility tokens.
3. **Accessibility & Contrast Verification**:
   - Body copy (`#3F403A` on `#F5F0E6`) and secondary text (`#526352` on `#F5F0E6`) must exceed WCAG AA contrast threshold ($\ge 4.5:1$).
   - Interactive elements and focus rings must remain clearly visible.
4. **Documentation Update**:
   - Update `docs/theme/design-system.md` to document the unified Warm Linen / Nordic palette.
5. **Build & Render Verification**:
   - `hugo --gc --minify` builds cleanly with 0 errors and 0 warnings.

---

## 7. Dependencies & Handoff

- **Predecessor**: TASK-012 (Complete).
- **Assigned Specialist**: `theme-engineer`.
- **Handoff Target**: `site-manager` for review and verification.
