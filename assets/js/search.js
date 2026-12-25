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

  // Text as it's compared: in lower case, without accents (é is e), and
  // without Arabic's and Hebrew's vowel marks and Arabic's stretching line
  // (ـ), which writers often leave out: a word matches with or without them.
  // In Arabic this also makes أ, إ and آ match ا.
  var MARKS =
    /[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065f\u0670\u0640]/g;

  function fold(text) {
    return (text || '').toLowerCase().normalize('NFD').replace(MARKS, '');
  }

  // Where the words are in a text, as [start, end] positions in the text
  // itself (not in its folded copy), in order, overlapping ones joined.
  function find(text, words) {
    var folded = '';
    var from = []; // for each character of folded, where it came from
    for (var i = 0; i < text.length; i++) {
      var part = fold(text[i]);
      folded += part;
      for (var j = 0; j < part.length; j++) from.push(i);
    }
    from.push(text.length);
    var hits = [];
    words.forEach(function (word) {
      for (var at = folded.indexOf(word); at !== -1; at = folded.indexOf(word, at + word.length)) {
        hits.push([from[at], from[at + word.length]]);
      }
    });
    hits.sort(function (a, b) {
      return a[0] - b[0];
    });
    var joined = [];
    hits.forEach(function (hit) {
      var last = joined[joined.length - 1];
      if (last && hit[0] <= last[1]) last[1] = Math.max(last[1], hit[1]);
      else joined.push(hit);
    });
    return joined;
  }

  function load() {
    if (!index) {
      index = fetch(root.dataset.searchIndex)
        .then(function (response) {
          if (!response.ok) throw new Error(response.status);
          return response.json();
        })
        .catch(function (error) {
          index = null; // so the next search tries again
          throw error;
        });
    }
    return index;
  }

  // The part of a page's text around the first word found, with the words
  // marked (built as text nodes, never as HTML).
  function snippet(item, words) {
    var text = item.c || item.d || '';
    var hits = find(text, words);
    var start = 0;
    var end = text.length;
    if (!hits.length) {
      text = item.d || text.slice(0, 160);
      hits = find(text, words);
      end = text.length;
    } else {
      // From about 60 characters before the word to about 180 after the
      // start, at spaces, so the snippet starts and ends on whole words.
      var at = hits[0][0];
      start = Math.max(0, at - 60);
      var space = text.indexOf(' ', start);
      if (start > 0 && space !== -1 && space < at) start = space + 1;
      end = Math.min(text.length, start + 180);
      space = text.lastIndexOf(' ', end);
      if (end < text.length && space > at) end = space;
    }
    var p = document.createElement('p');
    p.className = 'search-results__text';
    var done = start;
    function add(to) {
      if (to > done) p.appendChild(document.createTextNode(text.slice(done, to)));
      done = Math.max(done, to);
    }
    if (start > 0) p.appendChild(document.createTextNode('… '));
    hits.forEach(function (hit) {
      var from = Math.max(hit[0], start);
      var to = Math.min(hit[1], end);
      if (from >= to) return;
      add(from);
      var mark = document.createElement('mark');
      mark.textContent = text.slice(from, to);
      p.appendChild(mark);
      done = to;
    });
    add(end);
    if (end < text.length) p.appendChild(document.createTextNode(' …'));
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
        ? '{{ partial "girder/assets/js-text.html" (T "search_none") }}'
        : results.length === 1
          ? '{{ partial "girder/assets/js-text.html" (T "search_results_one") }}'
          : '{{ partial "girder/assets/js-text.html" (T "search_results") }}';
    // The query through a function: in a plain replacement, $& and the like
    // in it would mean something else.
    status.textContent = text.replace('{count}', results.length).replace('{query}', function () {
      return query;
    });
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
        show(query, results, words);
      },
      function () {
        list.textContent = '';
        list.hidden = true;
        status.textContent = '{{ partial "girder/assets/js-text.html" (T "search_error") }}';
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
