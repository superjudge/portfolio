# Work Order: TASK-014 — Center Gallery Lightbox Carousel Modal in Browser Window

- **Task ID**: TASK-014
- **Assigned Agent**: `gallery-engineer`
- **Status**: **READY**

---

## 1. Objective

Fix the dedicated full-screen picture viewing carousel modal (`#gallery-dialog` in `layouts/partials/gallery/modal.html`) so that it is centered both vertically and horizontally in the browser viewport when opened.

---

## 2. Context & Root Cause Analysis

When a user clicks on an image plate, `assets/js/gallery.js` calls `dialog.showModal()`. 

### Root Cause:
1. In `assets/css/reset.css`, the universal reset `* { margin: 0; }` strips the browser's default user-agent styling for HTML5 dialogs (`dialog { margin: auto; }`).
2. Without explicit `margin: auto` or viewport alignment rules on `.gallery-dialog`, the dialog element is positioned at the top-left rather than centered in the browser window.
3. In `assets/css/components.css` (Section 9: `.gallery-dialog`), the container lacks explicit `position: fixed`, `inset: 0`, and flexbox/grid centering when in the `[open]` state.

---

## 3. Scope of Changes

In `assets/css/components.css` (Section 9: Gallery Lightbox Modal):

1. **Dialog Centering & Positioning**:
   ```css
   .gallery-dialog {
     position: fixed;
     inset: 0;
     margin: auto;
     border: none;
     padding: 0;
     background: transparent;
     max-width: 95vw;
     max-height: 95vh;
     overflow: hidden;
   }

   .gallery-dialog[open] {
     display: flex;
     align-items: center;
     justify-content: center;
   }
   ```

2. **Wrapper & Image Sizing Alignment**:
   - Ensure `.gallery-dialog-wrapper` is centered with `align-items: center` and `justify-content: center`.
   - Ensure the image container and caption remain centered relative to the viewport.
   - Maintain the backdrop overlay blur (`.gallery-dialog::backdrop`).

---

## 4. Owned Files & Directories

- `assets/css/components.css` (Section 9: Gallery Lightbox Modal)
- `docs/gallery/gallery-architecture.md` (if updating modal specifications)

---

## 5. Forbidden Paths & Boundaries

- **Do NOT edit**:
  - `content/**`
  - `layouts/_default/**`
  - `archetypes/**`

---

## 6. Acceptance Criteria

1. **Centering in Viewport**:
   - When any image plate is clicked, the lightbox dialog (`#gallery-dialog`) opens directly in the exact center of the browser window (both horizontally and vertically).
   - Test across desktop (1920x1080, 1440x900) and mobile/tablet viewport dimensions.
2. **Backdrop & Interactivity**:
   - The dark backdrop blur (`rgba(12, 13, 15, 0.88)` with `backdrop-filter: blur(8px)`) covers the full viewport behind the centered modal.
   - Close button (`✕ Close`), previous/next navigation buttons (`‹`, `›`), and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`) function seamlessly.
3. **Build & Quality Validation**:
   - `hugo --gc --minify` builds cleanly with 0 errors and 0 warnings.

---

## 7. Dependencies & Handoff

- **Predecessor**: TASK-013 (Complete).
- **Assigned Specialist**: `gallery-engineer`.
- **Handoff Target**: `site-manager` for visual verification and testing with `hugo server`.
