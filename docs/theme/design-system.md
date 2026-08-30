# Nordic Design System & Theme Documentation

- **Task**: TASK-004 (Phase 3A)
- **Owner**: `theme-engineer`
- **Target Audience**: `gallery-engineer`, `information-architect`, `quality-auditor`, content authors

---

## 1. Aesthetic Intent & Nordic Editorial Principles

The design system embodies a **Nordic minimalist editorial aesthetic**:
- **Monochrome & Neutral Surfaces**: Restrained palette rooted in off-whites, neutral slate grays, and deep zinc charcoals (`#18181b`, `#27272a`), avoiding saturated accents or decorative gradients.
- **Generous Whitespace & Structural Calm**: Ample breathing room between sections and photography blocks.
- **Disciplined Typographic Hierarchy**: System font stack with optical sizing, calibrated line-heights, letter spacing for uppercase metadata, and capped reading measure (`68ch`).
- **Static-First & Zero JS Dependency**: Complete responsive rendering and navigation operate purely via semantic HTML5 and CSS.
- **High-Contrast Accessibility**: Explicit `:focus-visible` ring styling, WCAG AA color contrast compliance, and semantic landmarks.

---

## 2. CSS Design Tokens (`assets/css/tokens.css`)

All tokens are exposed via CSS custom properties on `:root` and automatically adapt under `@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`.

### 2.1. Color Palette

| Token | Light Mode (Default) | Dark Mode (`prefers-color-scheme: dark`) | Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#fbfbfc` | `#0c0d0f` | Main canvas background |
| `--color-bg-subtle` | `#f4f4f5` | `#14161a` | Card backgrounds, image placeholders, code blocks |
| `--color-bg-elevated` | `#ffffff` | `#1a1c22` | Modals / elevated surfaces |
| `--color-text-primary` | `#18181b` | `#f4f4f5` | Headings, brand title, primary body text |
| `--color-text-secondary`| `#52525b` | `#a1a1aa` | Editorial paragraphs, summaries, subtitles |
| `--color-text-muted` | `#71717a` | `#71717a` | Dates, locations, meta labels, timestamps |
| `--color-border` | `#e4e4e7` | `#27272a` | Primary hairline dividers and container borders |
| `--color-border-subtle` | `#f0f0f2` | `#1c1d22` | Inner card borders and secondary dividers |
| `--color-accent` | `#27272a` | `#e4e4e7` | Subtle interactive accents |
| `--color-accent-hover` | `#09090b` | `#ffffff` | Hover state for interactive accents |
| `--color-focus` | `#18181b` | `#f4f4f5` | High-contrast accessible focus ring |
| `--color-tag-bg` | `#f4f4f5` | `#18191f` | Tag badge background |
| `--color-tag-text` | `#52525b` | `#a1a1aa` | Tag badge label |

### 2.2. Typography Scale & Stacks

```css
--font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-serif: "Newsreader", "Charter", "Bitstream Charter", "Sitka Text", "Cambria", Georgia, serif;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```

| Token | Size (rem) | Pixel Eq. | Typical Usage |
| :--- | :--- | :--- | :--- |
| `--text-xs` | `0.75rem` | 12px | Eyebrows, uppercase metadata, tags, image EXIF labels |
| `--text-sm` | `0.875rem` | 14px | Captions, navigation links, secondary metadata |
| `--text-base`| `1rem` | 16px | Body prose, article text, card summaries |
| `--text-lg` | `1.125rem` | 18px | Lead paragraphs, blockquotes, card titles |
| `--text-xl` | `1.25rem` | 20px | Subheadings, section titles |
| `--text-2xl` | `1.5rem` | 24px | Article titles, modal headers |
| `--text-3xl` | `1.875rem` | 30px | Page titles, home section titles |
| `--text-4xl` | `2.25rem` | 36px | Home hero statement, large display |
| `--text-5xl` | `3rem` | 48px | Exhibition / large showcase display |

### 2.3. Letter Spacing (Tracking)

- `--tracking-tighter`: `-0.03em`
- `--tracking-tight`: `-0.015em`
- `--tracking-normal`: `0em`
- `--tracking-wide`: `0.04em`
- `--tracking-wider`: `0.08em` (uppercase tags, dates)
- `--tracking-widest`: `0.14em` (eyebrows, brand text, navigation links)

### 2.4. Spacing Scale

- `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px), `--space-10` (40px), `--space-12` (48px), `--space-16` (64px), `--space-20` (80px), `--space-24` (96px), `--space-32` (128px)

### 2.5. Layout Containers

- `--container-prose`: `68ch` (optimal editorial reading measure)
- `--container-medium`: `960px`
- `--container-wide`: `1280px` (standard header/footer and series grid width)
- `--container-full`: `1600px` (wide photography grid viewports)
- `--gutter`: `clamp(1.25rem, 4vw, 3.5rem)` (fluid responsive outer margin)

---

## 3. Shared Classes for `gallery-engineer`

The following utility and component classes are established for use in `layouts/portfolio/` and `layouts/partials/gallery/`:

### 3.1. Container & Structural Classes
- `.container`: Centers content at `max-width: var(--container-wide)` with responsive margin.
- `.container-full`: Centers content at `max-width: var(--container-full)` for full-bleed photo spreads.
- `.container-prose`: Constrains text to `68ch` for series narratives and artist statements.
- `.page-header`: Standard header with `.page-title`, `.eyebrow`, `.page-summary`, and `.breadcrumbs`.

### 3.2. Metadata & Tag Classes
- `.meta-grid`: A responsive key-value grid for photographic exposure and series specs:
  ```html
  <div class="meta-grid">
    <div class="meta-item">
      <span class="meta-label">Camera</span>
      <span class="meta-value">Hasselblad 907X 50C</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Lens</span>
      <span class="meta-value">45mm f/4</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Exposure</span>
      <span class="meta-value">1/15s · f/8 · ISO 100</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Location</span>
      <span class="meta-value">Stockholm Archipelago</span>
    </div>
  </div>
  ```
- `.tag-list` & `.tag-pill`: For taxonomy badges and keyword lists.

### 3.3. Breadcrumbs
- `.breadcrumbs`: Semantic navigation trail:
  ```html
  <nav class="breadcrumbs" aria-label="Breadcrumb Navigation">
    <a href="/">Home</a>
    <span class="breadcrumbs-separator">/</span>
    <a href="/portfolio/">Portfolio</a>
    <span class="breadcrumbs-separator">/</span>
    <span aria-current="location">Northern Edge</span>
  </nav>
  ```

### 3.4. Next/Previous Navigation
- `.post-nav`, `.post-nav-item`, `.post-nav-prev`, `.post-nav-next`, `.post-nav-label`, `.post-nav-title`: For sequential project and article traversal.

---

## 4. Hugo Layout Pipeline & Asset Bundling

Assets are combined via Hugo Pipes in `layouts/partials/head.html`:
```go
{{ $tokens := resources.Get "css/tokens.css" }}
{{ $reset := resources.Get "css/reset.css" }}
{{ $typography := resources.Get "css/typography.css" }}
{{ $layout := resources.Get "css/layout.css" }}
{{ $components := resources.Get "css/components.css" }}
{{ $utilities := resources.Get "css/utilities.css" }}
{{ $cssBundle := slice $tokens $reset $typography $layout $components $utilities | resources.Concat "css/bundle.css" }}

{{ if hugo.IsProduction }}
  {{ $style := $cssBundle | resources.Minify | resources.Fingerprint }}
  <link rel="stylesheet" href="{{ $style.RelPermalink }}" integrity="{{ $style.Data.Integrity }}" crossorigin="anonymous">
{{ else }}
  {{ $style := $cssBundle }}
  <link rel="stylesheet" href="{{ $style.RelPermalink }}">
{{ end }}
```

---

## 5. Verification Status

- [x] Tested with Hugo v0.165.0+extended.
- [x] Clean compilation with 0 warnings and 0 errors.
- [x] Zero JavaScript dependencies required for page rendering or navigation.
- [x] Fully responsive across mobile (< 640px), tablet (768px - 1024px), and widescreen (> 1280px).
