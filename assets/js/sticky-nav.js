// The sticky menu ([params] sticky_nav = true), on desktop widths: the
// header sticks with its top set to minus everything above the menu bar
// (the top bar, the logo row), so only the menu stays in view and nothing
// below it jumps. While it's stuck (scrolled to that top), is-stuck lets
// the stylesheet fill the sides of the menu bar; at rest they stay clear,
// so the hero shows under the bar as it does without a sticky menu. Anchors and focused elements scroll clear of it
// (scroll-padding-top). On phones, and without scripts, the header just
// scrolls away. The width matches $breakpoint-mobile in _variables.scss.
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var nav = header && header.querySelector('.navbar');
  if (!header || !nav) return;
  var desktop = window.matchMedia('(min-width: 992px)');
  var root = document.documentElement;
  var top = 0;
  var pending = false;

  function checkStuck() {
    pending = false;
    var stuck = desktop.matches && header.getBoundingClientRect().top <= top + 0.5;
    header.classList.toggle('is-stuck', stuck);
  }

  function update() {
    if (desktop.matches) {
      top = nav.offsetHeight - header.offsetHeight;
      header.style.top = top + 'px';
      header.classList.add('is-sticky');
      root.style.scrollPaddingTop = nav.offsetHeight + 'px';
    } else {
      header.style.top = '';
      header.classList.remove('is-sticky');
      root.style.scrollPaddingTop = '';
    }
    checkStuck();
  }

  update();
  window.addEventListener(
    'scroll',
    function () {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(checkStuck);
      }
    },
    { passive: true },
  );
  desktop.addEventListener('change', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(header);
})();
