# Information Architecture & Content Model Specification

- **Author**: `information-architect`
- **Status**: APPROVED / STABLE
- **Phase**: Phase 2 — Architecture Foundation
- **Target Audience**: `theme-engineer`, `gallery-engineer`, `quality-auditor`, content authors (Helix)

---

## 1. Executive Summary & Design Principles

This document establishes the canonical content architecture, front matter schemas, URL structures, taxonomy mappings, and template consumer contracts for the Hugo photography portfolio.

### Core Architectural Tenets
1. **Static-First Primacy**: Every page, image series, gallery item, journal article, and navigation flow is rendered as static HTML. Standard hyperlinks (`<a href="...">`) and semantic document structure must provide complete functionality with zero client-side JavaScript or HTMX.
2. **Page Bundle Image Architecture**: Portfolio series are structured as Hugo Leaf Page Bundles (`content/portfolio/<slug>/index.md`). Photographs reside directly inside the bundle directory, enabling native Hugo image processing (resizing, WebP conversion, automatic dimension calculation to prevent Cumulative Layout Shift).
3. **Nordic Editorial Simplicity**: Content schemas avoid bloated metadata in favor of disciplined, high-value editorial fields (location, camera, technical exposure, atmospheric notes).
4. **Clean, Human-Readable Permalinks**: Predictable, permanent URL paths for all portfolio series, journal articles, and informational pages.

---

## 2. Site Hierarchy & URL Routing

```
/                              -> Home (Hero statement, featured series highlights)
/portfolio/                    -> Portfolio Index (Grid of all series/projects)
/portfolio/<series-slug>/      -> Series Detail (Leaf bundle: narrative, photo grid, metadata)
/journal/                      -> Journal Index (Editorial notes, field essays)
/journal/<entry-slug>/         -> Journal Article (Full essay, notes, reading flow)
/about/                        -> About & Statement (Biography, exhibitions, publications)
/contact/                      -> Contact & Studio (Inquiries, print details)
/tags/                         -> Taxonomy Index (Tags list)
/tags/<tag-slug>/              -> Tag Term Page (Filtered series & journal entries)
/index.xml                     -> Full RSS Feed
```

### Permalink Configuration (`hugo.toml`)
```toml
[permalinks]
  [permalinks.page]
    portfolio = '/portfolio/:slug/'
    journal = '/journal/:slug/'
```

---

## 3. Content Types & Directory Structure

```
content/
├── _index.md                             # Home page
├── about.md                              # About page (single page)
├── contact.md                            # Contact page (single page)
├── portfolio/                            # Portfolio section
│   ├── _index.md                         # Portfolio index (branch bundle)
│   ├── northern-edge/                    # Series 1 (leaf bundle)
│   │   ├── index.md                      # Series content & front matter
│   │   ├── 01-sea-wall.jpg               # Bundle photo
│   │   ├── 02-frozen-strait.jpg          # Bundle photo
│   │   └── hero.jpg                      # Series cover image
│   ├── silent-fjords/                    # Series 2 (leaf bundle)
│   │   ├── index.md
│   │   └── hero.jpg
│   └── coastal-silence/                  # Series 3 (leaf bundle)
│       ├── index.md
│       └── hero.jpg
└── journal/                              # Journal section
    ├── _index.md                         # Journal index (branch bundle)
    ├── walking-in-low-light.md           # Journal post
    ├── on-composition-and-solitude.md    # Journal post
    └── winter-monochrome.md              # Journal post
```

---

## 4. Front Matter Schemas

All front matter is written in clean, standard YAML (`---`).

### 4.1. Home Page (`content/_index.md`)

| Field | Type | Required | Default / Fallback | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | Yes | Site Title | Photographer / Site name |
| `description` | string | Yes | `params.description` | Concise meta description for SEO & header |
| `statement` | string | No | `""` | Prominent editorial statement / subtitle |
| `hero_series` | string | No | First featured series | Slug of featured series to highlight on home |
| `draft` | boolean | Yes | `false` | Draft status |

```yaml
---
title: "Astrid Lindholm"
description: "Nordic light, quiet coastal landscapes, and architectural geometry."
statement: "A visual exploration of silence, cold light, and the enduring geometry of the Scandinavian landscape."
hero_series: "northern-edge"
draft: false
---
```

---

### 4.2. Portfolio Series (`content/portfolio/<slug>/index.md`)

Structured as a **Leaf Bundle**. The directory contains `index.md` alongside full-resolution JPEG/PNG/TIFF images.

| Field | Type | Required | Default / Fallback | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | Yes | Directory title-case | Title of the photographic series |
| `date` | date | Yes | Current date | Date of creation / release |
| `slug` | string | Yes | Directory name | URL slug (`/portfolio/<slug>/`) |
| `summary` | string | Yes | Auto-summary | 1–2 sentence editorial overview |
| `hero_image` | string | No | First image in bundle | Cover image filename or bundle resource pattern |
| `featured` | boolean | No | `false` | Flag to showcase on Home / top of Portfolio index |
| `weight` | integer | No | `100` | Sorting order in lists (lower numbers sort first) |
| `location` | string | No | `""` | Geographic location / country of capture |
| `camera` | string | No | `""` | Camera body & lens system used |
| `tags` | array | No | `[]` | Taxonomy tags for topical discovery |
| `draft` | boolean | Yes | `false` | Draft flag |
| `images` | list | No | Auto-discovered from bundle | Explicit photo metadata array (see schema below) |

#### Image Metadata Item Schema (`images[]`)

| Item Field | Type | Required | Fallback / EXIF Extraction | Description |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Yes | *None* | Filename matching asset inside the leaf bundle |
| `title` | string | No | EXIF `XPTitle` / `ImageDescription` / `"Photograph N"` | Editorial title of the photograph |
| `alt` | string | Yes | `caption` / EXIF `ImageDescription` / `title` | Descriptive accessibility text (WCAG requirement) |
| `caption` | string | No | EXIF `ImageDescription` / `UserComment` / `""` | Curatorial context or backstory |
| `location` | string | No | Series `location` | Specific location of this frame |
| `camera` | string | No | EXIF `Make` + `Model` / Series `camera` | Camera equipment (auto-extracted from EXIF; override optional) |
| `lens` | string | No | EXIF `LensModel` / Series `lens` | Lens system (auto-extracted from EXIF; override optional) |
| `focal_length` | string | No | EXIF `FocalLength` (e.g. `45mm`) | Focal length (auto-extracted from EXIF; override optional) |
| `aperture` | string | No | EXIF `FNumber` (e.g. `f/8.0`) | Lens aperture (auto-extracted from EXIF; override optional) |
| `shutter_speed`| string | No | EXIF `ExposureTime` (e.g. `1/15s`) | Exposure time (auto-extracted from EXIF; override optional) |
| `iso` | string | No | EXIF `ISOSpeedRatings` (e.g. `100`)| ISO sensitivity (auto-extracted from EXIF; override optional) |
| `year` | string | No | EXIF `$exif.Date` / Series year | Year photograph was taken |
| `featured` | boolean | No | `false` | Flag to highlight within series gallery |

##### Automated EXIF 4-Tier Precedence Hierarchy:
1. **Tier 1 (Highest)**: Explicit per-image front matter (`images[i].camera`, `images[i].aperture`, etc.)
2. **Tier 2**: Automated resource EXIF metadata (`$img.Meta.Exif.Tags.*`)
3. **Tier 3**: Series-level front matter fallback (`.Params.camera`, `.Params.location`, series `.Date`)
4. **Tier 4 (Lowest)**: Safe default / omission (`""` or `"Photograph N"`)

```yaml
---
title: "Northern Edge"
date: 2026-08-30
slug: "northern-edge"
summary: "A study of winter light, weathered shoreline structures, and ice formations across the Stockholm Archipelago."
hero_image: "hero.jpg"
featured: true
weight: 10
location: "Stockholm Archipelago, Sweden"
camera: "Hasselblad 907X 50C"
tags: ["landscape", "winter", "archipelago", "monochrome"]
draft: false
images:
  # Minimal authoring: camera, lens, focal length, aperture, shutter speed, ISO & year auto-extracted from EXIF
  - file: "01-sea-wall.jpg"
    title: "Sea Wall, February"
    alt: "A dark wooden breakwater surrounded by pale freezing seawater under overcast skies"
    caption: "Weathered timber barrier resisting winter drift ice along the outer skerries."
    location: "Sandhamn, Stockholm Archipelago"
    featured: true
---
```

---

### 4.3. Journal Entry (`content/journal/<slug>.md`)

| Field | Type | Required | Default / Fallback | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | Yes | Title-case slug | Article headline |
| `date` | date | Yes | Current date | Publication date |
| `slug` | string | Yes | Filename slug | URL slug (`/journal/<slug>/`) |
| `summary` | string | Yes | Auto-summary | 1–2 sentence overview for journal list |
| `location` | string | No | `""` | Location where essay was drafted or focused |
| `hero_image` | string | No | `""` | Optional header illustration/photograph |
| `tags` | array | No | `[]` | Taxonomy tags |
| `draft` | boolean | Yes | `false` | Draft flag |

```yaml
---
title: "Walking in Low Light"
date: 2026-08-20
slug: "walking-in-low-light"
summary: "Notes on working with slow shutter speeds, handheld discipline, and embracing sensor grain after dusk."
location: "Stockholm, Sweden"
tags: ["process", "low-light", "technique"]
draft: false
---
```

---

### 4.4. Standalone Pages (`content/about.md`, `content/contact.md`)

| Field | Type | Required | Default / Fallback | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | Yes | Page title | Page heading |
| `date` | date | No | Site build date | Last revised date |
| `slug` | string | Yes | Filename slug | URL path (`/about/`, `/contact/`) |
| `summary` | string | No | First paragraph | Meta description summary |
| `draft` | boolean | Yes | `false` | Draft flag |

---

## 5. Taxonomies & Navigation Contracts

### 5.1. Taxonomies
Configured in `hugo.toml`:
- `tags` (`/tags/`, `/tags/<tag>/`): Topic classification across portfolio series and journal entries.
- `series` (`/series/`, `/series/<series>/`): Canonical grouping.

### 5.2. Navigation Menus

#### Primary Header Navigation (`site.Menus.main`)
1. **Portfolio** (`pageRef = '/portfolio'`, `weight = 10`)
2. **Journal** (`pageRef = '/journal'`, `weight = 20`)
3. **About** (`pageRef = '/about'`, `weight = 30`)
4. **Contact** (`pageRef = '/contact'`, `weight = 40`)

#### Footer Navigation (`site.Menus.footer`)
1. **Portfolio** (`pageRef = '/portfolio'`, `weight = 10`)
2. **Journal** (`pageRef = '/journal'`, `weight = 20`)
3. **About** (`pageRef = '/about'`, `weight = 30`)
4. **Contact** (`pageRef = '/contact'`, `weight = 40`)
5. **RSS** (`url = '/index.xml'`, `weight = 50`)

---

## 6. Specialist Contracts & Handoff Specifications

### 6.1. Contract for `theme-engineer` (Phase 3A)

The `theme-engineer` is responsible for `layouts/_default/`, `assets/css/`, `layouts/partials/header.html`, and `layouts/partials/footer.html`.

#### Template Consumption Rules:
1. **Header & Menu**:
   - Iterate over `site.Menus.main`.
   - Use `.IsMenuCurrent` or `.HasMenuCurrent` to apply the active class/state (`aria-current="page"`).
2. **Page Titles & Meta**:
   - Default title pattern: `{{ if .IsHome }}{{ site.Title }}{{ else }}{{ .Title }} — {{ site.Title }}{{ end }}`.
   - Meta description fallback: `{{ with .Params.description }}{{ . }}{{ else with .Params.summary }}{{ . }}{{ else }}{{ site.Params.description }}{{ end }}`.
3. **Breadcrumbs / Section Context**:
   - Provide clean semantic breadcrumbs: `Home / Portfolio / Northern Edge`.
4. **Single & List Layouts**:
   - `layouts/_default/single.html` handles standard markdown pages (`/about/`, `/contact/`).
   - `layouts/_default/list.html` handles fallback list generation for taxonomies and terms.
   - `layouts/journal/list.html` and `layouts/journal/single.html` handle editorial journal typography.

---

### 6.2. Contract for `gallery-engineer` (Phase 3B)

The `gallery-engineer` is responsible for `layouts/portfolio/`, image presentation partials, and progressive HTMX hooks.

#### Image Pipeline Guidelines:
1. **Page Bundle Resource Discovery**:
   - Locate images inside the series bundle using Hugo's `.Resources.ByType "image"` or match explicitly against the `.Params.images` slice:
     ```go
     {{ range .Params.images }}
       {{ $img := $.Resources.GetMatch .file }}
       {{ if $img }}
         {{/* Generate responsive widths (e.g. 640w, 1200w, 1920w) and WebP formats */}}
         {{ $small := $img.Resize "640x webp q85" }}
         {{ $medium := $img.Resize "1200x webp q85" }}
         {{ $large := $img.Resize "1920x webp q85" }}
       {{ end }}
     {{ end }}
     ```
2. **Zero Cumulative Layout Shift (CLS)**:
   - Always output native HTML `width` and `height` attributes computed from Hugo image resources (`$img.Width`, `$img.Height`) or set CSS `aspect-ratio: {{ $img.Width }} / {{ $img.Height }}`.
3. **Alt Text Enforcement**:
   - Always supply `.alt` from the image item schema, with fallback to `.title` or `.Page.Title`. Never render blank or unhandled `alt=""` unless decorative.
4. **Automated EXIF Metadata Extraction & 4-Tier Fallback (`gallery/exif.html`)**:
   - Extract photographic parameters (camera, lens, focal length, aperture, shutter speed, ISO, year) via `$img.Meta.Exif` while respecting the 4-tier precedence hierarchy (Per-Image Front Matter > EXIF Tags > Series Front Matter > Empty fallback).
5. **Progressive Enhancement & HTMX Fallback**:
   - Grid items and image links must have standard `<a href="...">` targets.
   - When adding `hx-get="..."`, target a distinct partial or fragment endpoint while keeping the outer link fully operable without JavaScript.

---

## 7. Quality & Validation Checklist (for `quality-auditor`)

- [x] All URLs canonical, trailing-slash consistent, and human-readable.
- [x] Front matter parseable across all 23 initial sample pages.
- [x] No missing required fields in any archetypes or sample content.
- [x] 100% valid YAML syntax.
- [x] Zero JavaScript dependencies for content delivery and discovery.
