(function () {
  'use strict';

  var toggle = document.querySelector('.navbar__toggle');
  var menu = document.getElementById('primary-menu');

  // The phone menu slides open and shut over 350ms; submenus open
  // instantly.
  var SLIDE_MS = 350;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var slideRun = 0;

  function clearSlide(el) {
    el.style.overflow = '';
    el.style.transition = '';
    el.style.height = '';
  }

  // Animates the height of `box`, an unpadded wrapper, while `content`
  // inside it is shown or hidden by its is-open class (the menu list's own
  // padding would otherwise keep it from collapsing to zero).
  function slide(box, content, open) {
    var run = ++slideRun;
    if (reduceMotion.matches) {
      content.classList.toggle('is-open', open);
      clearSlide(box);
      return;
    }
    // Start from the current height, so a second tap mid-slide reverses
    // smoothly instead of jumping.
    var start = box.offsetHeight;
    content.classList.add('is-open');
    box.style.overflow = 'hidden';
    box.style.transition = 'none';
    box.style.height = start + 'px';
    var end = open ? box.scrollHeight : 0;
    box.getBoundingClientRect(); // apply the start height before animating
    box.style.transition = 'height ' + SLIDE_MS + 'ms ease';
    box.style.height = end + 'px';
    setTimeout(function () {
      if (run !== slideRun) return;
      if (!open) content.classList.remove('is-open');
      clearSlide(box);
    }, SLIDE_MS);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      slide(menu.parentElement, menu, open);
    });
  }

  document.querySelectorAll('.navbar__caret').forEach(function (caret) {
    caret.addEventListener('click', function () {
      var submenu = caret.parentElement.querySelector('.navbar__submenu');
      if (!submenu) return;
      var open = submenu.classList.toggle('is-open');
      caret.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // A heading with no page of its own does what the button beside it does
    // (phones only: on desktop there's no button, and it opens by itself).
    var heading = caret.parentElement.querySelector(':scope > a:not([href])');
    if (heading) {
      heading.addEventListener('click', function () {
        if (caret.offsetParent) caret.click();
      });
    }
  });

  // Escape closes a dropdown opened by hover or keyboard focus (WCAG 1.4.13).
  // It stays shut until both the pointer and focus have left it; on phones
  // it closes an opened submenu and puts focus back on its button.
  var dropdowns = document.querySelectorAll('.navbar__item--dropdown, .navbar__subitem--dropdown');

  function reopen(item) {
    if (!item.matches(':hover') && !item.contains(document.activeElement)) {
      item.classList.remove('is-dismissed');
    }
  }

  dropdowns.forEach(function (item) {
    item.addEventListener('mouseleave', function () {
      reopen(item);
    });
    item.addEventListener('focusout', function () {
      setTimeout(function () {
        reopen(item);
      }, 0);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    dropdowns.forEach(function (item) {
      var focused = item.contains(document.activeElement);
      if (!focused && !item.matches(':hover')) return;
      var submenu = item.querySelector(':scope > .navbar__submenu.is-open');
      var caret = item.querySelector(':scope > .navbar__caret');
      if (submenu) {
        submenu.classList.remove('is-open');
        if (caret) {
          caret.setAttribute('aria-expanded', 'false');
          caret.focus();
        }
        return;
      }
      item.classList.add('is-dismissed');
      if (focused) item.querySelector(':scope > a').focus();
    });
  });

  // Desktop: a submenu that would cross the window's edge, such as a third
  // level under one of the last entries, opens towards the other side
  // instead. Hidden ones count too: they'd make the page scroll sideways.
  // Outer submenus come first in the document, so an inner one is measured
  // where it will be.
  var submenus = document.querySelectorAll('#primary-menu .navbar__submenu');
  var desktop = window.matchMedia('(min-width: 992px)');

  function crossesEdge(submenu) {
    var box = submenu.getBoundingClientRect();
    return box.left < 0 || box.right > document.documentElement.clientWidth;
  }

  function placeSubmenus() {
    submenus.forEach(function (submenu) {
      submenu.classList.remove('navbar__submenu--flip');
    });
    if (!desktop.matches) return;
    submenus.forEach(function (submenu) {
      if (!crossesEdge(submenu)) return;
      submenu.classList.add('navbar__submenu--flip');
      if (crossesEdge(submenu)) submenu.classList.remove('navbar__submenu--flip');
    });
  }

  if (submenus.length) {
    placeSubmenus();
    window.addEventListener('resize', placeSubmenus);
    // The menu's font changes how wide its entries are.
    if (document.fonts) document.fonts.ready.then(placeSubmenus);
  }

  // Desktop widths on a touch screen (a tablet, a laptop): there's no pointer
  // to hover with, and no submenu button, so the first tap on a link with a
  // submenu opens it, and the next one follows the link.
  dropdowns.forEach(function (item) {
    var link = item.querySelector(':scope > a[href]');
    var submenu = item.querySelector(':scope > .navbar__submenu');
    if (!link || !submenu) return;
    var opens = false;
    link.addEventListener('pointerdown', function (event) {
      opens =
        desktop.matches &&
        event.pointerType === 'touch' &&
        getComputedStyle(submenu).visibility === 'hidden';
    });
    link.addEventListener('pointercancel', function () {
      opens = false;
    });
    link.addEventListener('click', function (event) {
      if (opens) event.preventDefault();
      opens = false;
    });
  });

  // Bfcache restores the DOM exactly as it was left, so a menu opened
  // before navigating away would otherwise still show as open when the
  // user comes back via the browser's back/forward button. Only then: the
  // event also comes at the end of a page's first load, when a visitor may
  // already have opened the menu.
  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    if (menu) {
      slideRun++;
      menu.classList.remove('is-open');
      clearSlide(menu.parentElement);
    }
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('.navbar__submenu.is-open').forEach(function (submenu) {
      submenu.classList.remove('is-open');
      var caret = submenu.parentElement.querySelector('.navbar__caret');
      if (caret) {
        caret.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();
