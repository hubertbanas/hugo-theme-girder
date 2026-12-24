// The sticky menu ([params] sticky_nav = true), on desktop widths: the
// header sticks with its top set to minus everything above the menu bar
// (the top bar, the logo row), so only the menu stays in view and nothing
// below it jumps. Anchors and focused elements scroll clear of it
// (scroll-padding-top). On phones, and without scripts, the header just
// scrolls away. The width matches $breakpoint-mobile in _variables.scss.
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var nav = header && header.querySelector('.navbar');
  if (!header || !nav) return;
  var desktop = window.matchMedia('(min-width: 992px)');
  var root = document.documentElement;

  function update() {
    if (desktop.matches) {
      header.style.top = nav.offsetHeight - header.offsetHeight + 'px';
      header.classList.add('is-sticky');
      root.style.scrollPaddingTop = nav.offsetHeight + 'px';
    } else {
      header.style.top = '';
      header.classList.remove('is-sticky');
      root.style.scrollPaddingTop = '';
    }
  }

  update();
  desktop.addEventListener('change', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(header);
})();
