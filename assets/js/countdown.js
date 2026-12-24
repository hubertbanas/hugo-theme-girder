(function () {
  'use strict';

  // The countdown on a blank page (layouts/blank.html): the days, hours,
  // minutes and seconds left to data-countdown, updated every second. Until
  // this runs, and once the time has come, only the date shows.
  document.querySelectorAll('[data-countdown]').forEach(function (root) {
    var end = Date.parse(root.dataset.countdown);
    var units = root.querySelector('.countdown__units');
    if (isNaN(end) || !units) return;
    var values = {};
    units.querySelectorAll('[data-unit]').forEach(function (el) {
      values[el.dataset.unit] = el;
    });
    var timer = null;

    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function tick() {
      var left = Math.floor((end - Date.now()) / 1000);
      if (left <= 0) {
        units.hidden = true;
        clearInterval(timer);
        return;
      }
      values.days.textContent = String(Math.floor(left / 86400));
      values.hours.textContent = pad(Math.floor((left % 86400) / 3600));
      values.minutes.textContent = pad(Math.floor((left % 3600) / 60));
      values.seconds.textContent = pad(left % 60);
      units.hidden = false;
    }

    tick();
    if (!units.hidden) timer = setInterval(tick, 1000);
  });
})();
