/**
 * Astrid Lindholm Photography — Minimal Gallery Progressive Enhancement
 * 
 * Features:
 * - Responsive Multi-Column Grid Thumbnail Integration
 * - Centered Full-Resolution Lightbox Carousel (<dialog>)
 * - Complete EXIF Exposure Specifications (Camera, Lens, Focal Length, Aperture, Shutter, ISO)
 * - Keyboard navigation (ArrowLeft, ArrowRight, Escape)
 * - ARIA focus management and restoration
 * - 100% Graceful static degradation
 */

(function () {
  'use strict';

  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function safeURI(uri) {
    if (!uri) return '';
    try {
      return encodeURI(decodeURI(uri));
    } catch (e) {
      return encodeURI(uri);
    }
  }

  function initGallery() {
    var dialog = document.getElementById('gallery-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') {
      return;
    }

    var figures = Array.from(document.querySelectorAll('.gallery-figure'));
    if (!figures.length) {
      return;
    }

    var mediaContainer = document.getElementById('gallery-dialog-media');
    var captionContainer = document.getElementById('gallery-dialog-caption');
    var closeBtn = document.getElementById('gallery-dialog-close');
    var prevBtn = document.getElementById('gallery-dialog-prev');
    var nextBtn = document.getElementById('gallery-dialog-next');

    var currentIndex = -1;
    var lastFocusedElement = null;

    function getPhotoData(figure) {
      var link = figure.querySelector('.gallery-media-link');
      var img = figure.querySelector('.gallery-img');
      var placeholder = figure.querySelector('.gallery-picture-placeholder');
      var titleEl = figure.querySelector('.gallery-photo-title');
      var descEl = figure.querySelector('.gallery-photo-desc');
      var metaEl = figure.querySelector('.gallery-photo-meta');
      var specsEl = figure.querySelector('.gallery-specs');

      var fullSrc = (link && link.getAttribute('data-full-src')) || (img ? (img.currentSrc || img.src) : '');
      var fullWidth = (link && link.getAttribute('data-full-width')) || (img ? (img.naturalWidth || img.getAttribute('width') || 1200) : 1200);
      var fullHeight = (link && link.getAttribute('data-full-height')) || (img ? (img.naturalHeight || img.getAttribute('height') || 800) : 800);

      var camera = (link && link.getAttribute('data-camera')) || (figure.dataset && figure.dataset.camera) || '';
      var lens = (link && link.getAttribute('data-lens')) || (figure.dataset && figure.dataset.lens) || '';
      var focalLength = (link && link.getAttribute('data-focal-length')) || (figure.dataset && figure.dataset.focalLength) || '';
      var aperture = (link && link.getAttribute('data-aperture')) || (figure.dataset && figure.dataset.aperture) || '';
      var shutterSpeed = (link && link.getAttribute('data-shutter-speed')) || (figure.dataset && figure.dataset.shutterSpeed) || '';
      var iso = (link && link.getAttribute('data-iso')) || (figure.dataset && figure.dataset.iso) || '';

      return {
        src: fullSrc,
        alt: img ? img.alt : (placeholder ? placeholder.getAttribute('aria-label') : ''),
        width: fullWidth,
        height: fullHeight,
        title: titleEl ? titleEl.textContent.trim() : '',
        description: descEl ? descEl.textContent.trim() : '',
        meta: metaEl ? metaEl.textContent.trim() : '',
        specs: {
          camera: camera,
          lens: lens,
          focalLength: focalLength,
          aperture: aperture,
          shutterSpeed: shutterSpeed,
          iso: iso
        },
        specsEl: specsEl,
        isPlaceholder: !img && !!placeholder
      };
    }

    function renderActivePhoto(index) {
      if (index < 0 || index >= figures.length) return;
      currentIndex = index;

      var figure = figures[currentIndex];
      var data = getPhotoData(figure);

      // Render image or placeholder in modal
      if (data.isPlaceholder) {
        mediaContainer.innerHTML =
          '<div class="gallery-picture-placeholder" style="aspect-ratio: 3/2; min-width: 320px; max-width: 800px;">' +
          '<div class="gallery-placeholder-title">' + (escapeHTML(data.title) || 'Photograph') + '</div>' +
          '</div>';
      } else {
        mediaContainer.innerHTML =
          '<img src="' + escapeHTML(safeURI(data.src)) + '" alt="' + escapeHTML(data.alt) + '" width="' + data.width + '" height="' + data.height + '" loading="eager" decoding="async">';
      }

      // Render caption & metadata
      var captionHTML = '';
      if (data.title) {
        captionHTML += '<div class="gallery-dialog-title">' + escapeHTML(data.title) + '</div>';
      }
      if (data.description) {
        captionHTML += '<p class="gallery-photo-desc">' + escapeHTML(data.description) + '</p>';
      }
      if (data.meta) {
        captionHTML += '<div class="gallery-dialog-meta">' + escapeHTML(data.meta) + '</div>';
      }

      // Render EXIF exposure specs
      var specItems = [];
      if (data.specs.camera) {
        specItems.push('<span class="gallery-dialog-spec-camera">' + escapeHTML(data.specs.camera) + '</span>');
      }
      if (data.specs.lens) {
        specItems.push('<span class="gallery-dialog-spec-item" title="Lens"><span class="gallery-spec-label">Lens:</span> ' + escapeHTML(data.specs.lens) + '</span>');
      }
      if (data.specs.focalLength) {
        specItems.push('<span class="gallery-dialog-spec-item" title="Focal Length"><span class="gallery-spec-label">FL:</span> ' + escapeHTML(data.specs.focalLength) + '</span>');
      }
      if (data.specs.aperture) {
        specItems.push('<span class="gallery-dialog-spec-item" title="Aperture">' + escapeHTML(data.specs.aperture) + '</span>');
      }
      if (data.specs.shutterSpeed) {
        specItems.push('<span class="gallery-dialog-spec-item" title="Shutter Speed">' + escapeHTML(data.specs.shutterSpeed) + '</span>');
      }
      if (data.specs.iso) {
        specItems.push('<span class="gallery-dialog-spec-item" title="ISO">ISO ' + escapeHTML(data.specs.iso) + '</span>');
      }

      if (specItems.length > 0) {
        captionHTML += '<div class="gallery-dialog-specs" aria-label="Exposure specifications">' + specItems.join('') + '</div>';
      } else if (data.specsEl && data.specsEl.children && data.specsEl.children.length > 0) {
        captionHTML += '<div class="gallery-dialog-specs" aria-label="Exposure specifications">' + data.specsEl.innerHTML + '</div>';
      }

      captionContainer.innerHTML = captionHTML;

      // Update button states
      if (prevBtn) prevBtn.disabled = (figures.length <= 1);
      if (nextBtn) nextBtn.disabled = (figures.length <= 1);

      // Sync URL hash unobtrusively
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#photo-' + (currentIndex + 1));
      }
    }

    function openModal(index, triggerElement) {
      lastFocusedElement = triggerElement || document.activeElement;
      renderActivePhoto(index);
      dialog.showModal();
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (dialog.open) {
        dialog.close();
      }
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    function showNext() {
      var next = (currentIndex + 1) % figures.length;
      renderActivePhoto(next);
    }

    function showPrev() {
      var prev = (currentIndex - 1 + figures.length) % figures.length;
      renderActivePhoto(prev);
    }

    // Attach click listeners to gallery figure links
    figures.forEach(function (figure, idx) {
      var link = figure.querySelector('.gallery-media-link');
      if (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          openModal(idx, link);
        });
      }
    });

    // Control buttons
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', showNext);
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', showPrev);
    }

    // Backdrop click to close
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        closeModal();
      }
    });

    // Keyboard navigation
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'Escape') {
        closeModal();
      }
    });

    // Hash deep-linking on initial page load if requested
    if (window.location.hash) {
      var match = window.location.hash.match(/^#photo-(\d+)$/);
      if (match) {
        var targetIndex = parseInt(match[1], 10) - 1;
        if (targetIndex >= 0 && targetIndex < figures.length) {
          // Scroll target into view
          var targetFig = figures[targetIndex];
          if (targetFig) {
            targetFig.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
