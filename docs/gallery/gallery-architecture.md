# Gallery & Portfolio Architecture Specification

- **Task**: TASK-005 (Phase 3B)
- **Author**: `gallery-engineer`
- **Status**: COMPLETE
- **Target Audience**: `site-manager`, `theme-engineer`, `information-architect`, `quality-auditor`

---

## 1. Architectural Overview & Design Philosophy

The gallery architecture follows the foundational principle of **Static-First Primacy**. Every portfolio index, series collection, photographic plate, caption, technical exposure metadata item, and sequential navigation flow is rendered as pure, static HTML5.

### Core Architectural Decisions:
1. **Hugo Leaf Page Bundle Model**: Series are authored in `content/portfolio/<slug>/index.md`. Photographic assets reside alongside the markdown file as page resources, enabling native Hugo image transformations (`.Resize`, `.Fit`, WebP transcoding).
2. **Zero Cumulative Layout Shift (CLS)**: Every image element renders explicit HTML `width` and `height` attributes matching its aspect ratio, reinforced with CSS `style="aspect-ratio: ...;"`. Browsers reserve the exact visual slot prior to image downloading.
3. **Graceful Asset Fallback**: When Leaf Bundles are drafted before physical image files are uploaded, `gallery/picture.html` provides a clean, Nordic-styled architectural SVG placeholder preserving full aspect ratios and accessible labels without breaking the build.
4. **Accessible Photographic Plates**: Each photograph is encapsulated in a semantic `<figure>` with `<figcaption>`, permanent in-page anchor IDs (`#photo-1`, `#photo-2`), and technical EXIF specifications (camera, focal length, aperture, shutter speed, ISO).
5. **Unobtrusive Progressive Enhancement**: An ultra-lightweight vanilla JavaScript module (`assets/js/gallery.js`, < 3KB) enhances the experience with native `<dialog>` full-resolution viewing, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and focus restoration. Without JavaScript, every link behaves as a standard static hyperlink with zero broken functionality.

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
        ├── figure.html             # Semantic photographic plate (h2) with caption & EXIF specs
        ├── exif.html               # Automated EXIF extraction & 4-tier fallback resolver
        ├── grid.html               # Series plate stream iterator
        ├── meta.html               # Technical specifications & curatorial card
        └── modal.html              # Accessible HTML5 <dialog> lightbox container
```

*Note: Gallery CSS styles are bundled sitewide into `assets/css/components.css` via Hugo Pipes in `layouts/partials/head.html`.*

---

## 3. Image Processing Pipeline (`gallery/picture.html`)

### 3.1. Parameter Contract

The `gallery/picture.html` partial accepts a dictionary context:

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `page` | Page Context | `.` | The parent page bundle containing image resources |
| `file` | string | `""` | Filename of the target image inside the bundle |
| `alt` | string | Page Title | Accessible alternative text (WCAG AA requirement) |
| `title` | string | `""` | Fallback title for image |
| `class` | string | `""` | Additional CSS classes for styling |
| `loading` | string | `"lazy"` | Native loading behavior (`"lazy"` or `"eager"`) |
| `sizes` | string | `(min-width: 1280px)...` | Responsive viewport sizing descriptor |
| `thumbnail` | boolean | `false` | When true, renders a 800x600 thumbnail variant for index cards |

### 3.2. Responsive Transformation Matrix

When image assets are present, Hugo Pipes generates the following responsive variants:

```go
{{ $wSmall := int (math.Min 640 (float $w)) }}
{{ $wMed := int (math.Min 1200 (float $w)) }}
{{ $wLarge := int (math.Min 1920 (float $w)) }}

{{ $smallWebp := $img.Resize (printf "%dx webp q85" $wSmall) }}
{{ $medWebp := $img.Resize (printf "%dx webp q85" $wMed) }}
{{ $largeWebp := $img.Resize (printf "%dx webp q85" $wLarge) }}

{{ $smallJpg := $img.Resize (printf "%dx jpg q85" $wSmall) }}
{{ $medJpg := $img.Resize (printf "%dx jpg q85" $wMed) }}
{{ $largeJpg := $img.Resize (printf "%dx jpg q85" $wLarge) }}
```

Output markup structure:
```html
<picture class="gallery-picture">
  <source type="image/webp" srcset="/...640w.webp 640w, /...1200w.webp 1200w, /...1920w.webp 1920w" sizes="(min-width: 1280px) 1200px, 100vw">
  <source type="image/jpeg" srcset="/...640w.jpg 640w, /...1200w.jpg 1200w, /...1920w.jpg 1920w" sizes="(min-width: 1280px) 1200px, 100vw">
  <img src="/...1200w.jpg" width="1200" height="800" alt="Descriptive alt text" loading="lazy" decoding="async" class="gallery-img" style="aspect-ratio: 1200 / 800;">
</picture>
```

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

With the addition of `gallery/exif.html` (TASK-011 / TASK-012), technical exposure details no longer require mandatory manual entry. The helper partial inspects `$img.Meta` (with fallback to `$img.Exif`) and extracts camera make/model, lens model, focal length, aperture, shutter speed, ISO sensitivity, and capture date automatically.

### 4.2. 4-Tier Precedence Hierarchy:
1. **Explicit Per-Image Front Matter** (`images[i].camera`, `images[i].aperture`, etc.) — Highest precedence; acts as manual override.
2. **Automated Resource EXIF Extraction** (`$tags.*`) — Extracted directly from JPEG/TIFF image metadata.
3. **Series-Level Front Matter Fallback** (`.Params.camera`, `.Params.location`, series `.Date`) — Series defaults.
4. **Graceful Omission** (`""`) — Clean omission from the DOM without layout distortion.

### 4.3. Metadata Rendering Breakdown:
- **Editorial Caption**: `.gallery-caption-editorial` displays the photograph's title, descriptive caption, location, year, and plate index (`Plate 1 of 4`).
- **Exposure Specs**: `.gallery-specs` renders camera body, lens, focal length, aperture, shutter speed, and ISO sensitivity in a compact, monospace typographic badge.
- **Deep Linking**: Direct anchor links (`#photo-1`, `#photo-2`) allow linking directly to individual plates.

---

## 5. Progressive Enhancement & JavaScript Architecture

### 5.1. Vanilla Module (`assets/js/gallery.js`)
- **Zero Dependencies**: Pure standard ES5/ES6 JavaScript.
- **HTML5 `<dialog>` Standard**: Utilizes native browser modal dialogs with native backdrop blurring and focus trapping.
- **Viewport Centering**: `.gallery-dialog` is explicitly positioned with `position: fixed; inset: 0; margin: auto;` and `display: flex; align-items: center; justify-content: center;` in `assets/css/components.css` to ensure exact viewport centering on all desktop and mobile viewports.
- **Keyboard Navigation**:
  - `ArrowRight`: Navigate to the next photograph.
  - `ArrowLeft`: Navigate to the previous photograph.
  - `Escape`: Closes the modal and restores focus to the triggering plate link.
- **State Synchronization**: Updates the URL hash via `history.replaceState` without triggering page scrolls or reloads.

### 5.2. Static Fallback Verification
If JavaScript is disabled or fails to load:
1. Every photograph link (`.gallery-media-link`) is a valid HTML anchor pointing to `#photo-N`.
2. Standard browser anchor jumping navigates cleanly down the page.
3. All captions, exposure data, and series navigation are 100% visible in the primary DOM.

---

## 6. Verification & Quality Handoff

- **Hugo Build**: Verified with `hugo --gc --minify` with zero warnings and zero errors.
- **Boundary Compliance**: Confined strictly to `layouts/portfolio/**`, `layouts/partials/gallery/**`, `assets/js/**`, and `docs/gallery/**`.
- **Handoff to `quality-auditor` (Phase 4)**: Ready for accessibility (WCAG AA), contrast, keyboard focus, and Cumulative Layout Shift audit.
