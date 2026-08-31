# Content Authoring Guide (Journal & Portfolio Series)

- **Author**: `information-architect`
- **Target Audience**: Content Authors, Curators, Editors (Helix / Terminal workflows)
- **Status**: **STABLE & ACTIVE**
- **Related Specs**: [`docs/architecture/content-model.md`](file:///home/mjl/.gemini/antigravity/worktrees/portfolio/implement_content_authoring_guide/docs/architecture/content-model.md)

---

## 1. Overview & Quick Reference

This guide provides step-by-step instructions for creating, formatting, and publishing content on the photography portfolio. The site is built with **Hugo** adhering to a static-first, minimalist Nordic design philosophy.

Content entry is optimized for fast, frictionless editing directly within text editors (such as **Helix** or Vim) and terminal environments.

### Content Types Summary

| Content Type | Storage Format & Path | Primary Purpose | URL Structure | Archetype Command |
| :--- | :--- | :--- | :--- | :--- |
| **Journal Entry** | Single file: `content/journal/<slug>.md` | Essays, field notes, darkroom/process reflections | `/journal/<slug>/` | `hugo new journal/<slug>.md` |
| **Portfolio Series** | Leaf bundle: `content/portfolio/<slug>/index.md` + image files | Curated photo projects, series plates, technical metadata | `/portfolio/<slug>/` | `hugo new --kind series portfolio/<slug>/index.md` |
| **Static Pages** | Single file: `content/<slug>.md` (e.g. `about.md`, `contact.md`) | Artist bio, exhibition history, contact & print inquiries | `/<slug>/` | `hugo new <slug>.md` |

---

## 2. Creating a Journal Entry

Journal entries are single markdown documents housed in `content/journal/`. They are designed for long-form reading with quiet, editorial typography.

```
content/
└── journal/
    ├── _index.md                        # Journal landing page
    ├── walking-in-low-light.md          # Existing entry
    ├── on-composition-and-solitude.md   # Existing entry
    └── my-new-note.md                   # Your new entry
```

### 2.1. Creation Methods

#### Method A: Via Hugo CLI (Recommended)
From the repository root, run:
```bash
hugo new journal/my-new-note.md
```
Hugo automatically copies the schema from `archetypes/journal.md`, pre-fills the creation timestamp, and converts the slug to a capitalized title.

#### Method B: Manual Creation in Helix / Editor
Open your editor and create the file directly:
```bash
hx content/journal/my-new-note.md
```
Paste the front matter template detailed in Section 2.2.

---

### 2.2. Journal Front Matter Schema

Every journal post begins with a standard YAML front matter block demarcated by `---`.

| Field | Type | Required | Default / Fallback | Description & Notes |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | **Yes** | Slug title-case | The title of your article or field essay. |
| `date` | date | **Yes** | ISO Timestamp | Publication date (`YYYY-MM-DD` or `YYYY-MM-DDTHH:MM:SS+TZ`). |
| `slug` | string | **Yes** | Filename slug | URL identifier (e.g., `winter-monochrome` -> `/journal/winter-monochrome/`). |
| `summary` | string | **Yes** | Auto-summary | 1–2 sentence synopsis shown on the journal index and in SEO meta tags. |
| `location` | string | No | `""` | Geographic location where the essay took place or was written (e.g. `Stockholm, Sweden`). |
| `hero_image` | string | No | `""` | Optional header illustration or photograph path. |
| `tags` | list | No | `[]` | Categorical tags (e.g., `["process", "low-light", "technique"]`). |
| `draft` | boolean | **Yes** | `true` | Set to `true` while drafting; set to `false` when ready to publish. |

#### Annotated Example: `content/journal/winter-light-notes.md`

```yaml
---
title: "Notes on Winter Light and Exposure"
date: 2026-08-31T10:00:00+02:00
slug: "winter-light-notes"
summary: "Observations on metering for high-key snow scenes and preserving shadow detail in the Scandinavian twilight."
location: "Uppsala, Sweden"
hero_image: ""
tags:
  - "technique"
  - "winter"
  - "exposure"
draft: false
---

The transition between daylight and deep twilight in late November occurs in less than forty minutes...
```

---

### 2.3. Editorial Markdown Guidelines for Journal

The journal typography is calibrated for calm, undistracted reading. Adhere to these conventions:

1. **Semantic Headings**:
   - The page title is automatically rendered as `<h1>`.
   - **Always start your section headings with `##` (`<h2>`)**.
   - Subsections use `###` (`<h3>`). Never skip levels (e.g., do not jump directly from `##` to `####`).
2. **Paragraph Spacing**:
   - Use standard single blank lines between paragraphs.
   - Keep paragraphs focused and rhythmic.
3. **Blockquotes & Citations**:
   - Use standard markdown blockquotes (`>`) for excerpts or field journal quotations:
     ```markdown
     > "Light is not merely something that reveals; in the north, it is the subject itself."
     ```
4. **Emphasis**:
   - Use `*italic*` for book titles, photographic series references, or subtle vocal emphasis.
   - Avoid aggressive bolding or all-caps styling.
5. **Tags**:
   - Use lowercase, kebab-case tags (e.g., `low-light`, `monochrome`, `archipelago`).
   - Re-use existing taxonomy terms where applicable to maintain clean tag indexes.

---

## 3. Creating a Portfolio Series Entry (Leaf Bundle)

Portfolio projects are structured as **Hugo Leaf Page Bundles**. A leaf bundle is a directory containing an `index.md` file along with its associated photographic image files.

This architecture co-locates photography assets with their metadata, allowing Hugo Pipes to automatically process images, calculate aspect ratios, and generate responsive web variants.

### Directory Structure

```
content/
└── portfolio/
    ├── _index.md                        # Portfolio overview index
    ├── northern-edge/                   # Series 1 leaf bundle
    │   ├── index.md                     # Series front matter & statement
    │   ├── hero.jpg                     # Cover image
    │   ├── 01-sea-wall.jpg              # Photographic plate 1
    │   ├── 02-frozen-strait.jpg         # Photographic plate 2
    │   └── 03-granite-shelf.jpg         # Photographic plate 3
    └── <series-slug>/                   # Your new series leaf bundle
        ├── index.md                     # Series front matter & statement
        └── *.jpg / *.webp / *.png       # Photographic assets
```

---

### 3.1. Creation Methods

#### Method A: Via Hugo CLI (Recommended)
From the repository root, run:
```bash
hugo new --kind series portfolio/my-new-series/index.md
```
This creates `content/portfolio/my-new-series/index.md` using the pre-configured `archetypes/series.md` archetype.

#### Method B: Manual Creation in Terminal / Helix
```bash
# 1. Create the series bundle directory
mkdir -p content/portfolio/my-new-series

# 2. Open index.md in your editor
hx content/portfolio/my-new-series/index.md
```

---

### 3.2. Series Front Matter Schema

The `index.md` file defines both series-level metadata and an array of photographic plates (`images`).

#### Series-Level Fields

| Field | Type | Required | Default / Fallback | Description & Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `title` | string | **Yes** | Slug title-case | The formal title of the photographic series. |
| `date` | date | **Yes** | ISO Timestamp | Release or completion date (`YYYY-MM-DD`). |
| `slug` | string | **Yes** | Directory name | URL slug (`/portfolio/<slug>/`). |
| `summary` | string | **Yes** | Auto-summary | 1–2 sentence curatorial overview shown on cards and in headers. |
| `hero_image` | string | No | First image in bundle | Filename of the series cover image (e.g., `"hero.jpg"` or `"01-cover.jpg"`). |
| `featured` | boolean | No | `false` | When `true`, highlights the series prominently on the homepage and index. |
| `weight` | integer | No | `100` | Sorting priority in portfolio lists (lower numbers like `10`, `20` appear first). |
| `location` | string | No | `""` | Geographic territory / region where the series was shot. |
| `camera` | string | No | `""` | Primary camera system used across the series (acts as fallback if image EXIF is absent). |
| `tags` | list | No | `[]` | Taxonomy tags for categorization (e.g., `["landscape", "coastal", "monochrome"]`). |
| `draft` | boolean | **Yes** | `true` | Draft status. Set to `false` to publish. |
| `images` | list | **Yes** | `[]` | Ordered list of photographic plate items (see sub-schema below). |

---

#### Automated EXIF Extraction & 4-Tier Fallback Hierarchy

The portfolio template engine automatically extracts photographic exposure parameters directly from embedded image EXIF metadata (`$img.Meta.Exif`). Every attribute resolves through a 4-tier hierarchy:

1. **Tier 1 (Highest): Explicit Per-Image Front Matter** (`images[i].camera`, `images[i].aperture`, etc.) — Manual override.
2. **Tier 2: Automated Resource EXIF Metadata** (`$img.Meta.Exif.Tags.*`) — Extracted camera make/model, lens, focal length, aperture, shutter speed, ISO, and capture year.
3. **Tier 3: Series-Level Front Matter Fallback** (`.Params.camera`, `.Params.location`, series `.Date`) — Series defaults.
4. **Tier 4 (Lowest): Safe Omission / Default** (`""` or `"Photograph N"`) — Clean omission from DOM.

> [!TIP]
> **Minimal Authoring**: You do **not** need to manually type camera, lens, aperture, shutter speed, or ISO. Simply list `- file: "01.jpg"`, and the build pipeline extracts and formats all technical specifications automatically! Manual entry is only required when overriding metadata (e.g. when shooting vintage uncoupled lenses).

---

#### Photographic Plate Sub-Schema (`images[]`)

Each item in the `images` list corresponds to an individual photograph displayed in the series stream:

| Plate Field | Type | Required | Fallback / EXIF Mapping | Description & Guidelines |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | **Yes** | *None* | Filename of the image file located inside this leaf bundle directory (e.g., `"01-coastal-ice.jpg"`). |
| `title` | string | No | EXIF `XPTitle` / `ImageDescription` / `"Photograph N"` | Curatorial title of the specific photograph. |
| `alt` | string | **Yes** | `caption` / EXIF `ImageDescription` / `title` | **Mandatory Accessibility Text (WCAG 2.1 AA)**: Describe visual composition, light, and subjects for screen-reader users. |
| `caption` | string | No | EXIF `ImageDescription` / `UserComment` / `""` | Curatorial note, context, or backstory displayed beneath the photograph. |
| `location` | string | No | Inherits Series `location` | Specific location of this frame if different from the series general location. |
| `camera` | string | No | EXIF `Make` + `Model` / Series `camera` | Specific camera body used (auto-extracted from EXIF; specify only to override). |
| `lens` | string | No | EXIF `LensModel` / Series `lens` | Lens model name (auto-extracted from EXIF; specify only to override). |
| `focal_length` | string | No | EXIF `FocalLength` (e.g. `45mm`) | Lens focal length (auto-extracted from EXIF; specify only to override). |
| `aperture` | string | No | EXIF `FNumber` (e.g. `f/8.0`) | Lens aperture setting (auto-extracted from EXIF; specify only to override). |
| `shutter_speed`| string | No | EXIF `ExposureTime` (e.g. `1/125s`, `2s`) | Exposure duration (auto-extracted from EXIF; specify only to override). |
| `iso` | string | No | EXIF `ISOSpeedRatings` (e.g. `100`) | Sensor ISO sensitivity (auto-extracted from EXIF; specify only to override). |
| `year` | string | No | EXIF `$exif.Date` / Series year | Year of capture (e.g. `"2026"`). |
| `featured` | boolean | No | `false` | When `true`, marks this plate as a key highlight of the series. |

---

### 3.3. Annotated Series Example: `content/portfolio/baltic-winter/index.md`

```yaml
---
title: "Baltic Winter"
date: 2026-08-31
slug: "baltic-winter"
summary: "A study of frozen shorelines, tidal ice shelves, and low winter sun across the Gulf of Bothnia."
hero_image: "01-ice-shelf.jpg"
featured: true
weight: 15
location: "Gulf of Bothnia, Sweden"
camera: "Hasselblad 907X 50C"
tags:
  - "landscape"
  - "winter"
  - "monochrome"
  - "ice"
draft: false
images:
  # Example 1: Streamlined minimal plate (technical specs auto-extracted from EXIF)
  - file: "01-ice-shelf.jpg"
    title: "Tidal Ice Shelf, Dawn"
    alt: "Layered sheets of blue and white sea ice stacked against a rocky granite coastline under soft pink morning light"
    caption: "Pack ice accumulated over three nights of sub-zero coastal winds."
    location: "Höga Kusten, Sweden"
    featured: true

  # Example 2: Minimal plate with editorial alt text
  - file: "02-solitary-pine.jpg"
    title: "Solitary Scots Pine in Snowdrift"
    alt: "A lone wind-bent pine tree standing on a snow-covered coastal ridge against an overcast sky"
    caption: "Stunted coastal pine holding against northern gale winds."
    location: "Skagsudde"

  # Example 3: Manual override plate (for vintage/manual lenses without EXIF contacts)
  - file: "03-drift-ice.jpg"
    title: "Drift Ice at Sunset"
    alt: "Geometric slabs of sea ice catching orange reflections from the setting winter sun"
    camera: "Leica M11-P"
    lens: "Noctilux-M 50mm f/0.95 ASPH."
    focal_length: "50mm"
    aperture: "f/1.4"
    shutter_speed: "1/250s"
    iso: "64"
---

Photographed over three weeks along the High Coast of Sweden, *Baltic Winter* explores the silent physical forces shaping the northern coastline during peak freeze.

The work concentrates on the tension between static geological forms and transient ice geometry. In these sub-zero conditions, daylight remains fleeting and monochromatic, allowing subtle gradations of white, zinc grey, and deep slate to articulate the landscape.
```

---

### 3.4. Writing the Narrative Body (Artist Statement)

Below the YAML front matter (`---`), write the curatorial statement, project background, or essay in standard Markdown.
- Keep the tone restrained, contemplative, and editorial.
- The narrative appears directly beneath the series header and technical specifications card, preceding the photographic plates stream.

---

### 3.5. Image Asset Best Practices & Pipeline

The portfolio utilizes Hugo's image processing pipeline (`layouts/partials/gallery/picture.html`) to deliver optimized, responsive photography:

1. **File Placement**:
   Place all photographic files directly inside the series bundle folder:
   ```
   content/portfolio/baltic-winter/
   ├── index.md
   ├── 01-ice-shelf.jpg
   └── 02-solitary-pine.jpg
   ```
2. **Recommended Source Dimensions**:
   - Export high-resolution master images at **2000px to 3000px on the long edge**.
   - Color space: **sRGB** (for consistent cross-browser rendering).
   - Quality: 85%–90% JPEG or lossless PNG/WebP.
3. **Automated Responsive Derivatives**:
   Hugo automatically generates responsive variants at build time:
   - **`640w`**, **`1200w`**, and **`1920w`** responsive widths.
   - Dual-format output: Modern **WebP** (`image/webp`) with progressive **JPEG** fallback.
   - Zero Cumulative Layout Shift (CLS): Dimensions (`width` and `height`) and CSS `aspect-ratio` are computed automatically from the source asset.
4. **Graceful Placeholder Fallback**:
   If an image entry is listed in `index.md` before the photographic file is uploaded to the bundle, the site automatically renders an architectural SVG placeholder indicating the pending plate filename.

---

## 4. Verification, Local Preview & Publishing

### 4.1. Local Development Commands

To preview your work locally with live reloading:

```bash
# Preview drafts and unpublished content (Recommended during writing)
hugo server -D

# Preview only published content (Simulates production build)
hugo server

# Verify production build without server
hugo --minify
```

Once the server is running, navigate in your browser:
- Home: `http://localhost:1313/`
- Portfolio Index: `http://localhost:1313/portfolio/`
- Your Series: `http://localhost:1313/portfolio/<your-slug>/`
- Journal Index: `http://localhost:1313/journal/`
- Your Journal Post: `http://localhost:1313/journal/<your-slug>/`
- Tags Index: `http://localhost:1313/tags/`

---

### 4.2. Publishing Workflow

1. **Review Content in Draft Mode**:
   While writing, leave `draft: true` in the front matter and verify using `hugo server -D`.
2. **Toggle Publication Status**:
   When ready to publish, edit the front matter:
   ```yaml
   draft: false
   ```
3. **Run Pre-Publish Verification**:
   Execute the pre-publish checklist below.
4. **Build Verification**:
   Ensure `hugo --minify` executes with zero errors.

---

## 5. Pre-Publish Quality Checklist

Before committing or pushing new content, verify each item:

- [ ] **Accessibility / Alt Text**: Every image listed in `images[]` contains descriptive `alt` text explaining composition and visual details.
- [ ] **Draft Flag**: `draft: false` is set on the entry.
- [ ] **Heading Hierarchy**: Journal markdown starts headings at `##` (`<h2>`) without skipping levels.
- [ ] **File Names Match**: All entries in `images[].file` match filenames present in the leaf bundle directory.
- [ ] **Summary Field**: A concise 1–2 sentence summary is defined for listings and meta tags.
- [ ] **Date & Slug**: Date timestamp is current and slug matches the folder or file name.
- [ ] **Taxonomy Tags**: Tags are lowercase, clean, and consistent with the site's vocabulary.
- [ ] **Zero Build Warnings**: `hugo --minify` finishes cleanly with 0 errors.
