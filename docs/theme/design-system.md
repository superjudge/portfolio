# Nordic Design System & Theme Documentation

- **Task**: TASK-013 (Single Theme Unification)
- **Owner**: `theme-engineer`
- **Target Audience**: `gallery-engineer`, `information-architect`, `quality-auditor`, content authors

---

## 1. Aesthetic Intent & Nordic Editorial Principles

The design system embodies a **Nordic minimalist editorial aesthetic**:
- **Unified Warm Palette**: Restrained palette rooted in Warm Linen (`#F5F0E6`), Oat (`#E7DDCD`), Charcoal Brown (`#3F403A`), Pine (`#526352`), Nordic Sage (`#87917D`), and warm accent details. Avoids dark/light dual-mode switching in favor of a single cohesive, tactile art book and gallery identity.
- **Generous Whitespace & Structural Calm**: Ample breathing room between sections and photography blocks.
- **Disciplined Typographic Hierarchy**: System font stack with optical sizing, calibrated line-heights, letter spacing for uppercase metadata, and capped reading measure (`68ch`).
- **Static-First & Zero JS Dependency**: Complete responsive rendering and navigation operate purely via semantic HTML5 and CSS.
- **High-Contrast Accessibility**: Explicit `:focus-visible` ring styling, WCAG AA color contrast compliance ($\ge 4.5:1$ for text, $> 8:1$ for body copy), and semantic landmarks.

---

## 2. CSS Design Tokens (`assets/css/tokens.css`)

All tokens are exposed via CSS custom properties on `:root` under a single unified theme.

### 2.1. Base Palette (`docs/theme/colors.md`)

| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Main background | Warm linen | `#F5F0E6` | Primary page canvas, body background, large quiet surfaces |
| Secondary surface | Oat | `#E7DDCD` | Cards, panels, dividers, hover surfaces, tag backgrounds |
| Hairline border | Calibrated Oat | `#D6CBBA` | Primary hairline container borders and dividers |
| Dark neutral | Charcoal brown | `#3F403A` | Primary text, headings, brand mark, icons |
| Muted neutral | Charcoal muted | `#66685F` | Dates, plate indices, technical metadata ($> 4.5:1$ contrast) |
| Deep green | Pine | `#526352` | Interactive links, buttons, active states, focus rings |
| Muted green | Nordic sage | `#87917D` | Secondary actions, labels, diagrams, metadata badges |
| Accent | Dusty salmon | `#D98C7C` | Highlights, calls to action, alerts |
| Soft accent | Blush clay | `#E9B7AA` | Subtle highlights, soft badges |
| Warm metal | Ochre | `#B99257` | Small warm details, accents |

### 2.2. Semantic Color Tokens

| Token | Assigned Color / Value | Role & Usage | Contrast Ratio |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#F5F0E6` (Warm linen) | Primary page and body background | Canvas base |
| `--color-bg-subtle` | `#E7DDCD` (Oat) | Card backgrounds, image placeholders, subtle panels | Surface 2 |
| `--color-bg-elevated` | `#FAF6EE` (Linen elevated) | Elevated overlays, figures, modal surfaces | Surface 1 |
| `--color-text-primary` | `#3F403A` (Charcoal brown) | Headings, article titles, body copy | `8.8:1` (WCAG AAA) |
| `--color-text-secondary`| `#526352` (Pine) | Summaries, captions, subtitles | `5.4:1` (WCAG AA) |
| `--color-text-muted` | `#66685F` (Charcoal muted) | Dates, plate indices, technical metadata | `4.8:1` (WCAG AA) |
| `--color-border` | `#D6CBBA` (Calibrated Oat) | Primary hairline borders and dividers | 1px rule |
| `--color-border-subtle` | `#E7DDCD` (Oat) | Card borders, secondary grid rules | Hairline rule |
| `--color-accent` | `#526352` (Pine) | Interactive highlights and link accents | Interactive |
| `--color-accent-hover` | `#3F403A` (Charcoal brown) | Interactive hover state | Interactive |
| `--color-focus` | `#526352` (Pine) | Accessible high-contrast focus ring | Focus state |
| `--color-tag-bg` | `#E7DDCD` (Oat) | Tag badge surface | Surface badge |
| `--color-tag-text` | `#3F403A` (Charcoal brown) | Tag badge text label | `7.6:1` (WCAG AAA) |

### 2.3. Typography Scale & Stacks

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

### 2.4. Letter Spacing (Tracking)

- `--tracking-tighter`: `-0.03em`
- `--tracking-tight`: `-0.015em`
- `--tracking-normal`: `0em`
- `--tracking-wide`: `0.04em`
- `--tracking-wider`: `0.08em` (uppercase tags, dates)
- `--tracking-widest`: `0.14em` (eyebrows, brand text, navigation links)

### 2.5. Spacing Scale

- `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px), `--space-10` (40px), `--space-12` (48px), `--space-16` (64px), `--space-20` (80px), `--space-24` (96px), `--space-32` (128px)

### 2.6. Layout Containers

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
