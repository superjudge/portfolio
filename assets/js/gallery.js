/**
 * Astrid Lindholm Photography — Minimal Gallery Progressive Enhancement
 * 
 * Features:
 * - Keyboard navigation (ArrowLeft, ArrowRight, Escape)
 * - Native <dialog> full-resolution viewer
 * - ARIA focus management and restoration
 * - 100% Graceful static degradation
 */

(function () {
  'use strict';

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
      var img = figure.querySelector('.gallery-img');
      var placeholder = figure.querySelector('.gallery-picture-placeholder');
      var titleEl = figure.querySelector('.gallery-photo-title');
      var descEl = figure.querySelector('.gallery-photo-desc');
      var metaEl = figure.querySelector('.gallery-photo-meta');
      var specsEl = figure.querySelector('.gallery-specs');

      return {
        src: img ? img.currentSrc || img.src : '',
        alt: img ? img.alt : (placeholder ? placeholder.getAttribute('aria-label') : ''),
        width: img ? img.naturalWidth || img.width : 1200,
        height: img ? img.naturalHeight || img.height : 800,
        title: titleEl ? titleEl.textContent.trim() : '',
        description: descEl ? descEl.textContent.trim() : '',
        meta: metaEl ? metaEl.textContent.trim() : '',
        specs: specsEl ? specsEl.innerHTML : '',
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
          '<div class="gallery-placeholder-title">' + (data.title || 'Photograph') + '</div>' +
          '</div>';
      } else {
        mediaContainer.innerHTML =
          '<img src="' + data.src + '" alt="' + data.alt + '" width="' + data.width + '" height="' + data.height + '" loading="eager" decoding="async">';
      }

      // Render caption & technical exposure data
      var captionHTML = '';
      if (data.title) {
        captionHTML += '<div class="gallery-dialog-title">' + data.title + '</div>';
      }
      if (data.description) {
        captionHTML += '<p class="gallery-photo-desc" style="color: #d4d4d8; margin-bottom: 0.5rem;">' + data.description + '</p>';
      }
      if (data.meta) {
        captionHTML += '<div class="gallery-dialog-meta">' + data.meta + '</div>';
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
