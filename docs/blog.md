# Blog and search

## Blog

A section of posts (see [the demo's News](../exampleSite/content/news/)):

```yaml
# content/news/_index.md
title: News
layout: blog
pager_size: 5 # posts on each page (default: the site's pagination.pagerSize, 10)
outputs: [html, rss] # a feed for the blog, linked from its page's head
cascade:
  layout: post # every post in the section
  reading_time: true # "3 min read" beside each post's date
  sidebar_blocks: # a sidebar on every post (give the blog its own too)
    - type: search
    - type: recent_posts
    - type: terms
```

```yaml
# content/news/a-new-contract.md (or a-new-contract/index.md, beside its photos)
title: A new contract
date: 2026-12-15 # shown on the post and its card; without one, no date
author: Jane Lorem # or a list
categories: [Company]
tags: [bridges, contracts]
image: images/bridge.jpg # above the text, on its card and when it's shared
image_alt: A concrete arch bridge
description: On its card; else the start of its text.
```

- `layout: blog` shows the section's text, then every post under it, newest first, as cards (picture, title, date, author, reading time, categories, description), a page of them at a time, with links to the other pages.
- `layout: post` shows the date and the rest above the picture and the text, the tags below it, then links to the previous (older) and next (newer) posts.
- Categories and tags link to their pages, which list their posts, when the site has taxonomies (Hugo's default); with `disableKinds = ["taxonomy", "term"]` they are plain text.

## Search

A page with `layout: search` (say `content/search.md`, with only a `title`) is the site's search page: a search box and its results, found by a script in an index of the site's pages that Hugo builds with the page. There's no server or outside service. The search box on the 404 page, and the `search` sidebar block, send their searches to it. Words match in any case and with or without accents (`cafe` finds `café`), and Arabic and Hebrew words with or without their vowel marks; the results mark the words found. Pages kept out of the sitemap, and those with `search: false`, aren't in the index. Without scripts, the page says that search needs them.
