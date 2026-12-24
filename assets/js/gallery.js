(function () {
  'use strict';

  // The photo gallery's lightbox (layouts/gallery.html).
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.GLightbox) return;
    var lightbox = GLightbox({ selector: '.glightbox' });
    // GLightbox builds its viewer from these two templates when it first
    // opens. For screen readers: the viewer gets a name and is modal, and a
    // caption is a plain line of text rather than an h4 (slides not loaded
    // yet have an empty one, and a caption isn't one of the page's
    // headings). Neither changes how it looks.
    var settings = lightbox.settings;
    settings.lightboxHTML = settings.lightboxHTML.replace(
      'role="dialog"',
      'role="dialog" aria-modal="true" aria-label="{{ partial "girder/assets/js-text.html" (T "lightbox_label" | htmlEscape) }}"',
    );
    settings.slideHTML = settings.slideHTML.replace(
      '<h4 class="gslide-title">',
      '<h4 class="gslide-title" role="none">',
    );
  });
})();
