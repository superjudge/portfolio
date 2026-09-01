# Work Order: TASK-014 — Center Gallery Lightbox Carousel Modal in Browser Window

- **Task ID**: TASK-014
- **Assigned Agent**: `gallery-engineer`
- **Status**: **DONE** (Approved & Merged in `e2170a6`)

---

## 1. Objective

Fix the dedicated full-screen picture viewing carousel modal (`#gallery-dialog` in `layouts/partials/gallery/modal.html`) so that it is centered both vertically and horizontally in the browser viewport when opened.

---

## 2. Context & Root Cause Analysis

When a user clicks on an image plate, `assets/js/gallery.js` calls `dialog.showModal()`. 

### Root Cause:
1. In `assets/css/reset.css`, the universal reset `* { margin: 0; }` stripped the browser's default user-agent styling for HTML5 dialogs (`dialog { margin: auto; }`).
2. Without explicit `margin: auto` or viewport alignment rules on `.gallery-dialog`, the dialog element was positioned at the top-left rather than centered in the browser window.
3. In `assets/css/components.css` (Section 9: `.gallery-dialog`), the container lacked explicit `position: fixed`, `inset: 0`, and flexbox/grid centering when in the `[open]` state.

---

## 3. Scope of Changes

In `assets/css/components.css` (Section 9: Gallery Lightbox Modal):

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

---

## 4. Acceptance Criteria & Verification

1. **Centering in Viewport**:
   - Explicit `position: fixed`, `inset: 0`, and `margin: auto` on `.gallery-dialog` counter the universal reset override and center the dialog in the browser window.
   - `.gallery-dialog[open]` sets `display: flex; align-items: center; justify-content: center;`.
2. **Backdrop & Interactivity**:
   - Verified that the backdrop blur covers the full viewport behind the centered modal.
   - Close button, previous/next buttons, and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`) operate correctly.
3. **Build & Quality Validation**:
   - `hugo --gc --minify` builds cleanly with 0 errors and 0 warnings.
   - Quality audit signoff recorded in `docs/reviews/center-gallery-carousel-dialog-audit.md`.

---

## 5. Delivery Summary & Output

- Delivered by `gallery-engineer` in branch `center_gallery_carousel_dialog` (`e2170a6`).
- Verified and merged by `site-manager` on 2026-09-01.
