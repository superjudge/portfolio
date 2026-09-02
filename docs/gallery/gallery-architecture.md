# Gallery & Portfolio Architecture Specification

- **Task**: TASK-015 (Responsive Series Thumbnail Grid & Carousel Modal)
- **Author**: `gallery-engineer`
- **Status**: COMPLETE
- **Target Audience**: `site-manager`, `theme-engineer`, `information-architect`, `quality-auditor`

---

## 1. Architectural Overview & Design Philosophy

The gallery architecture follows the foundational principle of **Static-First Primacy**. Every portfolio index, series collection, photographic plate, caption, technical exposure metadata item, and sequential navigation flow is rendered as pure, static HTML5.

### Core Architectural Decisions:
1. **Responsive Multi-Column Thumbnail Grid**: Series landing pages render responsive thumbnail cards adapting dynamically across viewports (4 columns on widescreen $\ge 1440\text{px}$, 3 columns on desktop $1024-1439\text{px}$, 2 columns on tablet $640-1023\text{px}$, and 1 column on mobile $< 640\text{px}$).
2. **Hugo Leaf Page Bundle Model**: Series are authored in `content/portfolio/<slug>/index.md`. Photographic assets reside alongside the markdown file as page resources, enabling native Hugo image transformations (`.Resize`, `.Fit`, WebP transcoding).
3. **Zero Cumulative Layout Shift (CLS)**: Every thumbnail card container enforces a reserved `3:2` aspect-ratio slot (`.gallery-media-wrapper`), reinforced with explicit HTML `width` and `height` attributes on `<img>` and responsive `sizes` descriptors.
4. **Accessible Photographic Cards**: Each photograph in the grid is encapsulated in a semantic `<figure>` with `<figcaption>`, permanent in-page anchor IDs (`#photo-1`, `#photo-2`), and complete technical EXIF exposure specifications embedded in data attributes and DOM nodes.
5. **Progressive Enhancement Lightbox Carousel**: An ultra-lightweight vanilla JavaScript module (`assets/js/gallery.js`, < 3.5KB) connects grid thumbnail clicks directly to the native HTML5 `<dialog>` lightbox viewer, presenting full-resolution photographic assets with rich EXIF metadata badges (Camera, Lens, Focal Length, Aperture, Shutter Speed, ISO) and circular keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`). Without JavaScript, every link degrades gracefully to in-page anchors.

---

## 2. Template & Partial Hierarchy

```
layouts/
├── portfolio/
│   ├── list.html                   # Portfolio series grid index (/portfolio/)
│   └── single.html                 # Series detail presentation (/portfolio/<slug>/)
└── partials/
    └── gallery/
        ├── picture.html            # Hugo responsive image pipeline (WebP/JPEG srcset)
        ├── figure.html             # Semantic photographic thumbnail card with caption & EXIF bindings
        ├── exif.html               # Automated EXIF extraction & 4-tier fallback resolver
        ├── grid.html               # Multi-column series thumbnail grid container
        ├── meta.html               # Technical specifications & curatorial card
        └── modal.html              # Accessible HTML5 <dialog> lightbox container
```

*Note: Gallery CSS styles are bundled sitewide into `assets/css/components.css` via Hugo Pipes in `layouts/partials/head.html`.*

---

## 3. Responsive Grid & Image Processing Pipeline

### 3.1. Grid Breakpoint Matrix

The grid layout in `assets/css/components.css` employs CSS Grid with four explicit responsive breakpoints:

| Viewport Range | Columns | Gap | Target Device |
| :--- | :--- | :--- | :--- |
| $\ge 1440\text{px}$ | 4 | `var(--space-8)` (32px) | Large Displays / Widescreen Monitors |
| $1024\text{px} - 1439\text{px}$ | 3 | `var(--space-6)` (24px) | Standard Desktop / Laptops |
| $640\text{px} - 1023\text{px}$ | 2 | `var(--space-6)` (24px) | Tablets / Small Laptops |
| $< 640\text{px}$ | 1 | `var(--space-6)` (24px) | Mobile Handsets |

### 3.2. Responsive Viewport Sizing Descriptor

Thumbnail images in `gallery/figure.html` invoke `gallery/picture.html` with calibrated `sizes` to ensure minimal bandwidth and optimal resolution:

```go
sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
```

### 3.3. Thumbnail Card Architecture

Each grid card (`.gallery-card.gallery-figure`) contains:
1. **Media Container (`.gallery-media-wrapper`)**: Reserved `3:2` aspect ratio container with subtle Nordic background and overflow clipping.
2. **Interactive Zoom Anchor (`.gallery-media-link`)**: Zoom-in cursor with subtle image scale transition (`scale(1.03)`) and accessible `aria-label`.
3. **Editorial Caption (`.gallery-caption`)**: Title, plate index (`Plate N of Total`), location, year, and direct anchor link (`#photo-N`).
4. **Data Bindings**: `data-full-src`, `data-full-width`, `data-full-height`, and technical exposure attributes (`data-camera`, `data-lens`, `data-focal-length`, `data-aperture`, `data-shutter-speed`, `data-iso`).

---

## 4. Front Matter Image Schema & EXIF Fallback Pipeline

Photographic plates in `content/portfolio/<slug>/index.md` are defined within the `images[]` front matter array according to the information architecture contract:

```yaml
images:
  - file: "01-sea-wall.jpg"
    title: "Sea Wall, February"
    alt: "A dark wooden breakwater surrounded by pale freezing seawater under overcast skies"
    caption: "Weathered timber barrier resisting winter drift ice along the outer skerries."
    location: "Sandhamn, Stockholm Archipelago"
    camera: "Hasselblad 907X 50C"
    focal_length: "45mm"
    aperture: "f/8.0"
    shutter_speed: "1/15s"
    iso: "100"
    year: "2026"
    featured: true
```

### 4.1. Automated EXIF Extraction (`gallery/exif.html`)

With `gallery/exif.html`, technical exposure details are extracted automatically from image metadata when available. The helper partial inspects `$img.Meta` and `$img.Exif` and standardizes camera make/model, lens model, focal length, aperture, shutter speed, ISO sensitivity, and capture date.

### 4.2. 4-Tier Precedence Hierarchy:
1. **Explicit Per-Image Front Matter** (`images[i].camera`, `images[i].aperture`, etc.) — Highest precedence override.
2. **Automated Resource EXIF Extraction** (`$tags.*`) — Extracted directly from image metadata.
3. **Series-Level Front Matter Fallback** (`.Params.camera`, `.Params.location`, series `.Date`) — Series defaults.
4. **Graceful Omission** (`""`) — Clean omission without DOM distortions.

---

## 5. Progressive Enhancement & JavaScript Architecture

### 5.1. Vanilla Lightbox Module (`assets/js/gallery.js`)
- **Zero Dependencies**: Pure standard ES5/ES6 JavaScript (< 3.5KB).
- **HTML5 `<dialog>` Standard**: Native modal dialogs with backdrop blurring (`rgba(12, 13, 15, 0.88)`), inert background, and focus trapping.
- **Full-Resolution Rendering**: Modal loads high-resolution photo asset (`data-full-src`) with `eager` loading and async decoding.
- **EXIF Exposure Display**: Formats and renders camera body, lens, focal length, aperture, shutter speed, and ISO badges directly in `.gallery-dialog-specs`.
- **Keyboard & Touch Navigation**:
  - `ArrowRight`: Navigate to next photograph in circular sequence.
  - `ArrowLeft`: Navigate to previous photograph in circular sequence.
  - `Escape`: Close modal and restore focus to triggering thumbnail.
- **State Synchronization**: Updates URL hash via `history.replaceState` without triggering page scrolls or reloads.

### 5.2. Static Fallback Verification
If JavaScript is disabled:
1. Every photograph link (`.gallery-media-link`) is a valid HTML anchor pointing to `#photo-N`.
2. All captions, plate indices, and series metadata are 100% visible in the primary DOM.
3. The thumbnail grid retains full responsive layout and visual fidelity.

### 5.3. Safe URI Resolution & Idempotent Encoding
To handle filenames with spaces, special characters, or pre-encoded percent sequences (e.g., `ASCF1882-20260801-SoMe 1.jpg` vs. `SoMe%201.jpg`):
1. **Hugo Template Unescaping (`urls.PathUnescape`)**:
   In `layouts/partials/gallery/figure.html`, `picture.html`, and `exif.html`, resource lookup implements a multi-tier fallback:
   - Direct match: `$page.Resources.GetMatch $file`
   - Wildcard match: `$page.Resources.GetMatch (printf "*%s*" $file)`
   - Unescaped match: If `$file` contains percent-encoded sequences, `$fileUnescaped := urls.PathUnescape $file` is checked against both exact and wildcard matchers.
2. **Idempotent Client-Side Encoding (`safeURI`)**:
   In `assets/js/gallery.js`, dynamic modal image rendering applies `safeURI(uri)`:
   ```javascript
   function safeURI(uri) {
     if (!uri) return '';
     try {
       return encodeURI(decodeURI(uri));
     } catch (e) {
       return encodeURI(uri);
     }
   }
   ```
   This prevents double-encoding bugs where a pre-encoded URL (such as Hugo's `.RelPermalink` output with `%20`) would otherwise become `%2520` if passed to `encodeURI()`. The decoded string is normalized and safely re-encoded idempotently.
3. **HTML Attribute Escaping**:
   The output of `safeURI` is passed to `escapeHTML(safeURI(data.src))` when dynamically injecting into `mediaContainer.innerHTML`, preserving strict HTML boundary integrity.

---

## 6. Verification & Quality Handoff

- **Hugo Build**: Verified with `hugo --gc --minify` with zero warnings and zero errors.
- **Boundary Compliance**: Strictly confined to `layouts/partials/gallery/**`, `assets/css/components.css`, `assets/js/**`, and `docs/gallery/**`.
- **Handoff to `site-manager` / `quality-auditor`**: Ready for verification across viewports and accessibility auditing.
