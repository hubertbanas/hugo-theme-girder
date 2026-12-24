(function () {
  'use strict';

  // The search page (layouts/search.html): finds the words typed in its
  // box, or in its address (?q=, from the search boxes on other pages), in
  // the index of the site's pages (search-index.html), loaded on the first
  // search. Every word must be in a page's title, description or text; the
  // results come in order of where the words are (title first). A status
  // line, read out by screen readers, says how many there are.
  var root = document.querySelector('[data-search-index]');
  if (!root) return;
  var form = root.querySelector('.search-form');
  var input = form.querySelector('input[name="q"]');
  var status = root.querySelector('[data-search-status]');
  var list = root.querySelector('[data-search-results]');
  var index = null;

  function fold(text) {
    return (text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function load() {
    if (!index) {
      index = fetch(root.dataset.searchIndex).then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      });
    }
    return index;
  }

  // The part of a page's text around the first word found, with the words
  // marked (built as text nodes, never as HTML).
  function snippet(item, words) {
    var text = item.c || item.d || '';
    var lower = text.toLowerCase();
    var at = -1;
    words.forEach(function (word) {
      var i = lower.indexOf(word);
      if (i !== -1 && (at === -1 || i < at)) at = i;
    });
    if (at === -1) text = item.d || text.slice(0, 160);
    else {
      // From about 60 characters before the word to about 180 after the
      // start, at spaces, so the snippet starts and ends on whole words.
      var start = Math.max(0, at - 60);
      var space = text.indexOf(' ', start);
      if (start > 0 && space !== -1 && space < at) start = space + 1;
      var end = Math.min(text.length, start + 180);
      space = text.lastIndexOf(' ', end);
      if (end < text.length && space > at) end = space;
      text = (start > 0 ? '… ' : '') + text.slice(start, end) + (end < text.length ? ' …' : '');
    }
    var p = document.createElement('p');
    p.className = 'search-results__text';
    var pattern = new RegExp(
      '(' +
        words
          .map(function (w) {
            return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          })
          .join('|') +
        ')',
      'gi',
    );
    text.split(pattern).forEach(function (part, i) {
      if (i % 2) {
        var mark = document.createElement('mark');
        mark.textContent = part;
        p.appendChild(mark);
      } else if (part) {
        p.appendChild(document.createTextNode(part));
      }
    });
    return p;
  }

  function show(query, results, words) {
    list.textContent = '';
    results.forEach(function (result) {
      var item = result.item;
      var li = document.createElement('li');
      li.className = 'search-results__item';
      var heading = document.createElement('h2');
      heading.className = 'search-results__title';
      var link = document.createElement('a');
      link.href = item.u;
      link.textContent = item.t;
      heading.appendChild(link);
      li.appendChild(heading);
      if (item.s) {
        var section = document.createElement('p');
        section.className = 'search-results__section';
        section.textContent = item.s;
        li.appendChild(section);
      }
      li.appendChild(snippet(item, words));
      list.appendChild(li);
    });
    list.hidden = results.length === 0;
    var text =
      results.length === 0
        ? '{{ partial "js-text.html" (T "search_none") }}'
        : results.length === 1
          ? '{{ partial "js-text.html" (T "search_results_one") }}'
          : '{{ partial "js-text.html" (T "search_results") }}';
    status.textContent = text.replace('{count}', results.length).replace('{query}', query);
  }

  function search(query) {
    query = query.trim();
    var words = fold(query).split(/\s+/).filter(Boolean);
    if (!words.length) {
      list.textContent = '';
      list.hidden = true;
      status.textContent = '';
      return;
    }
    load().then(
      function (items) {
        var results = [];
        items.forEach(function (item, order) {
          var title = fold(item.t);
          var description = fold(item.d);
          var text = fold(item.c);
          var score = 0;
          for (var i = 0; i < words.length; i++) {
            if (title.indexOf(words[i]) !== -1) score += 10;
            else if (description.indexOf(words[i]) !== -1) score += 3;
            else if (text.indexOf(words[i]) !== -1) score += 1;
            else return;
          }
          results.push({ item: item, score: score, order: order });
        });
        results.sort(function (a, b) {
          return b.score - a.score || a.order - b.order;
        });
        show(query, results, query.toLowerCase().split(/\s+/).filter(Boolean));
      },
      function () {
        list.textContent = '';
        list.hidden = true;
        status.textContent = '{{ partial "js-text.html" (T "search_error") }}';
      },
    );
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var url = new URL(window.location.href);
    url.searchParams.set('q', input.value.trim());
    window.history.replaceState(null, '', url);
    search(input.value);
  });

  var initial = new URLSearchParams(window.location.search).get('q');
  if (initial) {
    input.value = initial;
    search(initial);
  }
})();
