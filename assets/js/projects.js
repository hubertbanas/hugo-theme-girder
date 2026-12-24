(function () {
  'use strict';

  // The projects page's category buttons (layouts/projects.html): each shows
  // only the projects in its category, "All" shows every one. The buttons
  // stay hidden until this runs, so without scripts every project shows.
  // A polite live region says how many projects are shown.
  document.querySelectorAll('[data-projects]').forEach(function (root) {
    var filter = root.querySelector('.projects__filter');
    var status = root.querySelector('[data-projects-status]');
    var cards = Array.prototype.slice.call(root.querySelectorAll('.project-card'));
    if (!filter) return;
    var buttons = Array.prototype.slice.call(filter.querySelectorAll('button'));

    function show(category) {
      var shown = 0;
      cards.forEach(function (card) {
        var match =
          !category || (' ' + card.dataset.categories + ' ').indexOf(' ' + category + ' ') !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.category === category));
      });
      if (status) {
        status.textContent =
          shown === 1
            ? '{{ partial "girder/assets/js-text.html" (T "projects_shown_one") }}'
            : '{{ partial "girder/assets/js-text.html" (T "projects_shown") }}'.replace(
                '{count}',
                shown,
              );
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        show(button.dataset.category);
      });
    });
    filter.hidden = false;
  });
})();
