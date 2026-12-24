# Girder

A boxed, corporate [Hugo](https://gohugo.io/) theme for company sites: a hero carousel, three-level dropdown navigation, content blocks, projects, a blog with search, a photo gallery and a contact page with a map; with dark mode, several languages and right-to-left scripts.

**Demo:** <https://hubertbanas.github.io/hugo-theme-girder/> (all placeholder text, CC0 photos)

![Girder's home page](images/screenshot.png)

## Features

- Boxed layout on a patterned background, with a title band and breadcrumbs on every page
- Hero carousel: pauses on hover and focus, has a pause button, and doesn't move for visitors who prefer reduced motion
- Navigation three levels deep, with dropdowns on desktop and a MENU button on phones
- Content blocks on any page, in any order: icon boxes, testimonials, a call to action, downloads, featured pages, text; and shortcodes for buttons, icons and downloads
- Page layouts: text beside a photo, quick-facts and link lists, figures, charts drawn from front-matter data, section listings, a photo gallery with a lightbox, and a contact page with an OpenStreetMap map
- Projects: a grid of project cards with category buttons, and a page per project with its details, photos and links to the previous and next ones
- A blog: posts with dates, authors, categories and tags, in pages of cards, with a feed; and a search page that needs no server or outside service
- Responsive WebP images in several sizes, made by Hugo from your originals
- Dark mode: follows the visitor's device, with an optional header button to pick automatic, light or dark (remembered, applied before the page is drawn); or the site stays light or dark for everyone
- Colors for both schemes set in your site config; your own styles in one file
- Self-hosted fonts and scripts: pages load nothing from other hosts (except the map's tiles); your own fonts, or the device's
- More than one language: links between them in the top bar, `hreflang` links for search engines, and right-to-left languages (Arabic, Hebrew) mirrored
- Works under a sub-path, such as a GitHub Pages project site
- No jQuery, no Bootstrap, no npm needed to build: Hugo and Dart Sass only
- Accessibility built in: skip link, visible focus, labelled controls, underlined links in text

## Requirements

- Hugo **extended** 0.166.0 or later (tested with 0.166.0 and 0.173.0)
- [Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass) 1.79 or later on the `PATH` (Hugo's own Docker image includes it)

## Quick start

As a git submodule:

```bash
git submodule add https://github.com/hubertbanas/hugo-theme-girder.git themes/hugo-theme-girder
echo 'theme = "hugo-theme-girder"' >> hugo.toml
```

Or as a [Hugo Module](https://gohugo.io/hugo-modules/) (needs Go):

```bash
hugo mod init github.com/you/your-site
```

```toml
[module]
  [[module.imports]]
    path = "github.com/hubertbanas/hugo-theme-girder"
```

Then copy [`exampleSite/hugo.toml`](exampleSite/hugo.toml) as a starting point: it shows every setting, with comments. Use `pageRef` (not `url`) for menu entries to your own pages, so the links work under a sub-path.

**Moving a site from WordPress?** [Coming from WordPress](docs/coming-from-wordpress.md) has the steps (exporting the content, images, menus, keeping the old addresses) and where each part of a WordPress theme (its options, widgets, page templates and shortcodes) is in Girder.

## Site settings

All under `[params]` in your `hugo.toml`, all optional.

| Setting                             | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`                       | The pages' default meta description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `logo`, `logo_width`, `logo_height` | Logo, a file under `assets/`. An SVG needs both width and height; a photo or PNG only its width                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `show_title`                        | Show the site title beside the logo (always shown when there's no logo)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `favicon`, `apple_touch_icon`       | Icon files under `static/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `copyright`                         | Footer text, Markdown; `{year}` becomes the current year                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hero_width`, `hero_height`         | The shape every hero photo is cropped to (default 1920 x 580)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `sticky_nav`                        | `true`: the menu bar stays at the top of the window as the page scrolls (desktop widths, with scripts on)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `title_band`                        | The title band for every page: `normal` (default), `small` (a shorter band, a smaller title) or `none` (no band: the title opens the content, under the breadcrumb bar). A page's own `title_band` wins                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `title_image`                       | A photo behind every page's title band (a file under `assets/`), darkened so the title reads on it. A page's own `title_image` wins; `title_image: ""` turns it off for that page                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `width`                             | `boxed` (default): the page is a box on a background; `wide`: as wide as the window                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `background`                        | Behind the page's box: `pattern` (default, thin lines), `none` (plain), or a picture under `assets/` (made at most 1920 px wide)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `[params.fonts]`                    | The fonts, instead of Montserrat (headings) and Source Sans Pro (text): `heading` and `body`, CSS font stacks (`"Inter, Helvetica, Arial, sans-serif"`); `system = true`, the device's own fonts (nothing to download) for whichever of the two isn't set. `[[params.fonts.files]]` serves your own font files: `family` (the name the stack uses), `file` (a `.woff2`, `.woff`, `.ttf` or `.otf` under `assets/`), `weight` (`400`, or `"100 900"` for a variable font), `style`, `unicode_range`, and `preload = true` for the one or two files every page uses. The bundled fonts are only loaded while a stack still uses them |
| `language_switcher`                 | With more than one language: `false` leaves out the top bar's links to the other languages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `[[params.social]]`                 | Header links: `name`, `url`, and `icon` (any [icon](#icons), such as `x`, `linkedin`, `facebook`, `github`, `instagram`, `youtube`, `mastodon`, `bluesky`; default: the name)                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `[params.colors]`                   | `primary`, `primary_dark`, `link`, `text`, `muted`, `background`, `surface`, `dark` (what each colors: see the demo's config). Optional, for the bands: `topbar`, `nav` (the menu bar, at desktop widths) and `footer` (the footer columns), each with a `*_text` (`topbar_text`): the band defaults to `dark`, its text to white or near-black, whichever reads better; a text color under 4.5:1 on its band stops the build                                                                                                                                                                                                      |
| `[params.colors_dark]`              | The same keys for the dark scheme                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `color_scheme`                      | `auto` (default): follows the visitor's device; `light` or `dark`: always that scheme, with no button                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `color_scheme_toggle`               | With `auto`, the header button that lets visitors pick automatic, light or dark (default shown); `false` leaves it out, and the site just follows the device                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `logo_dark`                         | A logo for the dark scheme (optional)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `[params.contact]`                  | Contact page: `heading`, `title`, `address` (lines), `phones` (`label`, `number`, `icon`: `phone` (default), `fax` or any other [icon](#icons); each number a `tel:` link, except a fax), `email`, `hours` (lines)                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `[params.map]`                      | Contact page map: `lat`, `lng`, `zoom`, `title`, `label`; optional `tiles`, `attribution`, `pin` (marker image under `assets/`), `snapshot` (picture of the map under `assets/`, shown until it loads)                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `[params.charts]`                   | `palette`: the charts' colors, `primary` (default: shades of the primary color, for parts in an order), `categorical` (six distinct hues, for parts with none) or `custom`, from `colors` and `colors_dark` (up to six each); `table`: the default for every chart's `table` (`closed`, `open` or `none`); `data_label`: the data toggle's text (default "Data")                                                                                                                                                                                                                                                                   |
| `[params.share]`                    | Tags for the preview a page gets when it's shared on social sites and in chat apps (Open Graph and X cards): `enabled = true`; `image`, the picture for pages without one of their own (a file under `assets/`); `x`, the site's X account (`@name`). A page's own picture is its `share_image`, else its `image`, else its first slide's, cropped to 1200 x 630                                                                                                                                                                                                                                                                   |
| `[params.topbar]`                   | A bar above the logo: `text` (Markdown, one line: a tagline, a phone number) and the links of the `topbar` menu. Shown when either is set                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `[[params.header_info]]`            | Boxes beside the logo, such as a phone number or opening hours: `icon` (any [icon](#icons)), `title`, `text`, and an optional `link` (a page, `https://…`, `tel:…`, `mailto:…`)                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `[params.footer]`                   | `columns`: 1 to 4 columns above the copyright bar, each with a `heading` and any of `text` (Markdown), `menu` (a menu's name: its links), `contact = true` (the `[params.contact]` details), `social = true` (the social links, with names). `credit`: a second line of text in the copyright bar (Markdown)                                                                                                                                                                                                                                                                                                                       |

Menus: `main` is the navigation (up to three levels, with `parent`), `footer` the links in the footer, `topbar` the top bar's links; any other menu can fill a footer column (`[params.footer]`).

## Page front matter

**Home page** (`content/_index.md`), all optional; see [the demo's](exampleSite/content/_index.md):

- `slides`: the hero carousel, each `image` (under `assets/`), `kicker`, `heading`, `link`, `alt`, and optionally `text` (Markdown) and `buttons` (`label`, `link`, `style`); plus `slides_interval` (ms), `slides_label`, and `slides_autoplay: false` to start paused (visitors press play)
- `tagline` and `buttons` (`label`, `link`, `style` `primary` or `default`): the band under the hero
- `featured` (`heading`, `image`, `image_dark` for the dark scheme, `link`, `alt`) and `cards` (`title`, `text`, `image`, `link`)
- `banner`: a line of text in a band of the primary color
- `logos`: a grid of logos (`image`, `name`, `link`, `width`, `height`)
- or, instead of the five above, `blocks`: any [blocks](#blocks) in any order, the page's own content after them unless a `content` block places it

**Pages and sections**, all optional:

- `image`: a photo beside the text; with `intro` (Markdown), the intro sits beside the photo and the content follows below
- `facts` (Markdown lines, under `facts_heading`) and `links` (`title`, `link`, under `links_heading`; `links_heading: ""` for none), each link at least 24 px tall so it's easy to hit
- `figures`: images (`src`, `alt`) in two columns below the text
- `charts`: charts drawn from data when the site is built, in the same two columns, after the figures; see [Charts](#charts)
- `logo_image`, `logo_link`, `logo_in_column`: a logo above the text
- `justify`: `paragraphs` or `paragraphs-and-lists`
- `list_pages: true` on a section: list its pages at the end
- `blocks`: [blocks](#blocks) after the text
- `title_band`, `title_image`: as the site settings, for this page; `subtitle`: a line under the title
- `sidebar`: `left` or `right` (default), a column beside the text on desktop, below it on phones and tablets, or `false` for none (on a page whose section's `cascade` gives it one); `sidebar_blocks`: what's in it, in order (default: `section_nav`), each a `type`:
  - `section_nav`: the pages of this page's section, this one marked (`heading` replaces the section's name)
  - `text`: `heading`, `text` (Markdown)
  - `links`: `heading`, `links` (`title`, `link`)
  - `download`: `file`, `title`, `text`, as the [`download` block](#blocks)
  - `contact`: `heading`, and the details from `[params.contact]`
  - `recent_posts`: `heading`, `count` (default 5), `section` (the blog's path; default: the page's blog, else the site's first): the latest posts, with their dates
  - `terms`: `heading`, `taxonomy` (default `categories`): its terms, as links
  - `search`: `heading`, and a search box (needs a [search page](#search))

  To give every page of a section the same sidebar, set these under `cascade` in the section's `_index.md` (see [the demo's Offices](exampleSite/content/about/offices/_index.md)).

`justify`, `blocks` and the sidebar work with every layout too (gallery, contact, projects and project, blog and post, search, and the categories and tags pages), not only on plain pages; the home page has its own `blocks`, and `layout: blank` none of them. A `cascade` reaches pages of every layout, the categories and tags pages too when it's on the home page: to keep one page out, set `sidebar: false`, `blocks: []` or `justify: false` on it, or limit the cascade with Hugo's [`target`](https://gohugo.io/content-management/front-matter/#target).

**Layouts**: `layout: gallery` on a page bundle shows its photos (captions from `resources` titles; see [Gallery](exampleSite/content/gallery/index.md)), as square thumbnails four to a row; or, with `gallery_rows` (photos per row, the last number repeating: `[4, 3]` is four, then threes), in rows that fill the width, each photo `gallery_height` px tall (default 400). `layout: contact` shows the map and contact details. `layout: blank` shows the page on its own, without the header, menu and footer (a "coming soon" or campaign page): the logo, the title, `subtitle`, the content, on the page's `title_image` (darkened) if it has one, and `countdown` (a date and time, `2027-06-01T09:00:00-04:00`): boxes with the days, hours, minutes and seconds left, or just the date without scripts and once it has passed. See [the demo's](exampleSite/content/coming-soon.md).

Links in front matter and in Markdown may be page paths (`/services/`, `../history.md`): the theme turns them into the right URLs. Links to other sites open in a new tab, and say so to screen readers, wherever they're set: Markdown, menus, the header's social links and front matter.

### Projects

A section of projects, each a page bundle with its photos (see [the demo's](exampleSite/content/projects/)):

```yaml
# content/projects/_index.md
title: Projects
layout: projects
cascade:
  layout: project # every project in the section
```

```yaml
# content/projects/sea-crossing/index.md, beside its photos
title: Sea Crossing
description: A long bridge over open water. # on its card
weight: 1 # the order of the cards, and of previous and next
category: Bridges # or a list: [Buildings, Design]
details:
  - { label: Client, value: Lorem Transit Authority, icon: building }
  - { label: Completed, value: '2024', icon: calendar3 }
resources: # photo captions, as on a gallery page
  - src: 01-sea-bridge.jpg
    title: A long sea crossing
```

- `layout: projects` lists the section's pages as cards: a picture, the title, the categories and the `description`. Buttons above them show one category at a time (with a script; without one every project shows, and there are no buttons). `filter: false` leaves the buttons out. Its own text comes first.
- `layout: project` shows the text beside a "Project details" box: the categories, then each of `details`, with an optional [icon](#icons); `value` is Markdown. Below them: the photos in the bundle, as on a gallery page (`gallery_rows`, `gallery_height`), opening in the photo viewer; then links to the previous and next projects.
- The card's picture is the project's `image` (a photo in the bundle, or a file under `assets/`), else its first photo.

### Blog

A section of posts (see [the demo's News](exampleSite/content/news/)):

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
date: 2026-12-15
author: Jane Lorem
categories: [Company]
tags: [bridges, contracts]
image: images/bridge.jpg # above the text, on its card and when it's shared
image_alt: A concrete arch bridge
description: On its card; else the start of its text.
```

- `layout: blog` shows the section's text, then every post under it, newest first, as cards (picture, title, date, author, reading time, categories, description), a page of them at a time, with links to the other pages.
- `layout: post` shows the date and the rest above the picture and the text, the tags below it, then links to the previous (older) and next (newer) posts.
- Categories and tags link to their pages, which list their posts, when the site has taxonomies (Hugo's default); with `disableKinds = ["taxonomy", "term"]` they are plain text.

### Search

A page with `layout: search` (say `content/search.md`, with only a `title`) is the site's search page: a search box and its results, found by a script in an index of the site's pages that Hugo builds with the page. There's no server or outside service. The search box on the 404 page, and the `search` sidebar block, send their searches to it. Words match in any case and with or without accents (`cafe` finds `café`), and Arabic and Hebrew words with or without their vowel marks; the results mark the words found. Pages kept out of the sitemap, and those with `search: false`, aren't in the index. Without scripts, the page says that search needs them.

### Charts

`charts` in a page's front matter is a list of charts, drawn when the site is built: HTML text and small SVGs, no JavaScript, no images to redraw when the numbers change. Every value is printed or in the data table, screen readers hear the title and all the values, and colors follow the color scheme. See [the demo's](exampleSite/content/charts/index.md) and its [page](https://hubertbanas.github.io/hugo-theme-girder/charts/).

| Key                              | What it does                                                                                                                                                                                                                                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`                          | Required: shown above the chart, and its name for screen readers                                                                                                                                                                                                              |
| `type`                           | `bar` (default, horizontal), `column`, `line` (the items in order, e.g. years), `split` (one whole cut into 2 to 6 parts, in one bar), `stacked` (a bar per item, cut into its series), `pie` or `donut` (one whole cut into 2 to 6 slices, beside a legend with every value) |
| `data`                           | A list of `label` and `value`; with `series`, `label` and `values` (one per series). Numbers of 0 or more                                                                                                                                                                     |
| `data_file`                      | Instead of `data`: a CSV, JSON or YAML file beside the page (in its bundle) or under `assets/`. A CSV has a header row, then label and value, or label and a value per series (the header names the series)                                                                   |
| `series`                         | `line` (optional: a line per series, with a scale and grid lines) and `stacked` (2 to 6): the series' names; default a CSV's header                                                                                                                                           |
| `percent`                        | `stacked`: every bar full width, its parts as shares                                                                                                                                                                                                                          |
| `center`, `center_label`         | `donut`: a short figure in the middle (`67%`) and a line under it                                                                                                                                                                                                             |
| `highlight`                      | `bar` and `column`: a label, or a list, in the palette's first color; the rest go grey                                                                                                                                                                                        |
| `prefix`, `unit`                 | Printed before and after each value: `$`, `%`, `" km"`                                                                                                                                                                                                                        |
| `decimals`                       | Decimals to print (default: as many as the data has); thousands separators follow the site's language                                                                                                                                                                         |
| `max`                            | `bar`, `column`, `line`: the value at full length (default: the largest)                                                                                                                                                                                                      |
| `palette`                        | `primary` (default: shades of the primary color), `categorical` (six distinct hues) or `custom` (`[params.charts] colors`)                                                                                                                                                    |
| `note`                           | Markdown under the chart, e.g. where the numbers come from                                                                                                                                                                                                                    |
| `table`                          | The numbers as a table under a "Data" toggle: `closed` (default), `open` or `none` (no table, where the chart shows every value: see below)                                                                                                                                   |
| `label_heading`, `value_heading` | The table's column headings (default "Item" and "Value"); with series, the series' names follow the first                                                                                                                                                                     |
| `id`                             | Lets `{{< chart "id" >}}` place the chart in the text instead                                                                                                                                                                                                                 |

`table: none` leaves out the table only where the chart shows every value: bar, column, split, pie and donut charts, and one-series line charts whose values fit side by side on a phone. Stacked charts (a part too narrow prints no value), line charts with several series (a scale, no values) and crowded one-series lines (only the first, last, highest and lowest values are printed) keep a closed table even then, so no value is shown only to screen readers.

The build fails on a chart it can't draw (no title or data, a value that isn't a number, an unknown `type`, `palette` or `table`, a `highlight` that isn't a label), and warns when a split's percentages don't add up to 100.

### Blocks

A page's `blocks` is a list of parts to build it from, each with a `type`, drawn in order after the page's text (on the home page, under the hero). See [the demo's Blocks page](exampleSite/content/blocks/index.md).

| `type`           | Shows                                                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `text`           | `heading` and `text` (Markdown)                                                                                                                                         |
| `features`       | A grid of `items`, each `icon` (see [Icons](#icons)), `title`, `text` (Markdown) and optional `link`; `columns` 2, 3 (default) or 4; optional `heading`                 |
| `testimonials`   | Quotes side by side, `items` each `quote` (Markdown), `name`, `role` and optional `rating` (1 to 5 stars, read out as "Rated 4 out of 5"); optional `heading`           |
| `cta`            | A band of the primary color with `heading`, `text` (Markdown) and `buttons` (`label`, `link`, `style` `primary` or `default`)                                           |
| `download`       | A file to download in a box with its type and size: `file` (in the page's bundle, under `assets/`, or any path or URL, then without a size), `title`, `text` (Markdown) |
| `featured_pages` | Other pages as cards, each its `image`, title and `description`: `pages` (paths such as `/services/consulting`), optional `heading`                                     |
| `tagline`        | The home page's tagline band: `text` and `buttons`                                                                                                                      |
| `cards`          | The home page's `featured` image beside its `cards` (as the home page keys)                                                                                             |
| `banner`         | A line of `text` in a band of the primary color                                                                                                                         |
| `logos`          | A grid of `logos`                                                                                                                                                       |
| `content`        | Home page only: where the page's own content goes                                                                                                                       |

A block with an `id` can be placed in the text instead, with `{{< block "id" >}}`; it then isn't repeated after the text. The `id` is also the block's HTML `id`, so `#id` links to it. The build fails on a block it can't draw (an unknown `type`, `columns` or `rating` out of range, a page that doesn't exist).

Shortcodes for the text of any page:

- `{{< button link="/contact/" >}}Contact us{{< /button >}}`: a link as a button; `style="default"` for the plain one
- `{{< icon "telephone" >}}`: an icon the size of the text (any name or file from [Icons](#icons)); `label="…"` gives screen readers a text for an icon that stands alone
- `{{< download file="brochure.pdf" title="Our brochure" />}}`: the download box, as the `download` block
- `{{< block "id" >}}` and `{{< chart "id" >}}`: a block or chart from the page's front matter

## Customizing

- **Colors:** `[params.colors]` and `[params.colors_dark]`. Check the contrast of your own colors in both schemes: text and links at least 4.5:1 on their background, white text on `primary` too.
- **Your own CSS:** create `assets/scss/_custom.scss` in your site. It's loaded last, and `@use 'variables' as *;` gives you the theme's colors (CSS custom properties, so they follow the scheme) and fonts, and `@include dark { … }` inside a rule styles it for the dark scheme only.
- **Templates:** copy any file from the theme's `layouts/` into your site's `layouts/` at the same path and change it there. The theme's partials are all under `layouts/_partials/girder/`, in folders by what they draw (`header/`, `page/`, `blocks/`, `blog/`, `helpers/` and so on), so a partial of your site's with a common name (`logo.html`, `header.html`) can't replace one by accident. To change one on purpose, copy it to the same path under `girder/`; but its name, its parameters and the partials it calls may change from one release to the next, so check your copy against the theme's when you update. The hooks below are the parts meant for your own HTML, and stay where they are.
- **Your own HTML in every page:** `layouts/_partials/hooks/head-end.html` in your site goes at the end of `<head>` (analytics, verification tags), `layouts/_partials/hooks/body-end.html` at the end of `<body>` (a script, a chat widget). The theme's copies are empty.
- **Texts and translations:** every text the theme prints (the MENU button, the skip link, screen-reader labels, the 404 page, "Quick facts", the charts' "Data") is in [`i18n/en.yaml`](i18n/en.yaml). To change one, or to translate the theme, put the same keys in your site's `i18n/<language>.yaml` (`i18n/en.yaml`, `i18n/de.yaml`): yours win, and a key you leave out stays in English.

### Languages

A site in more than one language ([Hugo's multilingual mode](https://gohugo.io/content-management/multilingual/): `[languages.<code>]` in the config, each with its own `params`, `menus` and pages) gets:

- Links to the other languages in the top bar (each to this page's translation, else that language's home page; the current one marked), unless `language_switcher = false`. Each language is named by its `label`.
- `<link rel="alternate" hreflang>` on translated pages, for search engines.
- Right to left, for a language with `direction = "rtl"`: `<html dir="rtl">`, and the layout mirrored: the menu, the logo and the boxes beside it, the sidebar (its `left` and `right` become the start and end sides), the breadcrumb's arrows, the carousel's arrows and the way its slides move. Phone numbers in the contact details stay left to right. In your own text, put a number between the Unicode marks `\u2066` and `\u2069` so it isn't reordered. The bundled fonts have no Arabic or Hebrew letters; browsers use a system font for them, or add one with `[params.fonts]`.

The theme's texts come in English; give each other language its own `i18n/<code>.yaml`. The demo has [an Arabic version](exampleSite/i18n/ar.yaml) of the home, About, Values, Contact and Search pages (`*.ar.md`, and `[languages.ar]` in [its config](exampleSite/hugo.toml)).

### Icons

Wherever a setting takes an `icon`, it can be:

- any of the 2,000 [Bootstrap Icons](https://icons.getbootstrap.com/) by name (`telephone`, `geo-alt`, `envelope-at`, `whatsapp`, `bluesky`). The theme carries the whole set, but pages carry only the icons they use, drawn inline in the text color.
- your own SVG file under `assets/`, by path (`images/icons/crane.svg`). Draw it in `currentColor` to follow the text color. Its width, height and class are dropped, so it's sized like the theme's icons.

An unknown name prints a build warning and no icon; a missing file stops the build.

## Working on the theme

The demo site in `exampleSite/` uses the theme from the repo itself. With [Docker](https://docs.docker.com/get-docker/) and its Compose plugin, nothing else is needed:

```bash
./site.sh start     # preview at http://localhost:1313, live reload
./site.sh stop
./site.sh build     # production build into exampleSite/public/
./site.sh check     # what CI runs (needs Node 22+): format, lint, spelling, private terms, build, build check
```

Another port: `PORT=1314 ./site.sh start`, or `PORT=1314` in a `.env` file. Without Docker, with Hugo extended and Dart Sass installed: `hugo server --source exampleSite --themesDir ../..` from the repo root (the clone's folder must be called `hugo-theme-girder`).

The build check (`npm run check:build`) builds under a sub-path (`https://example.org/hugo-theme-girder/` by default) and fails on any link, image, script or stylesheet that would break there.

### Keeping private data out

This repo is public. Two checks keep private details (names, addresses, internal hosts) out of it, using a denylist that is never committed:

- `~/.config/hugo-theme-girder/private-terms.txt`: one term per line, case-insensitive, whole words; `re:` lines are regular expressions.
- `git config core.hooksPath .githooks` enables the pre-commit hook, which blocks secret-looking files and any staged file with a private term.
- `npm run check:private` scans every file; `npm run check:publish` scans the whole git history, the commit identities and (with gitleaks) secrets. Run it before every push that makes history public.
- CI runs the same scan with the denylist from the repository secret `PRIVATE_TERMS`.

## Publishing the demo

A push to `main` builds `exampleSite/` and publishes it to GitHub Pages (`.github/workflows/ci.yml`). One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Secrets and variables → Actions → New repository secret:** `PRIVATE_TERMS`, the denylist's text.
3. Optionally, install the [Renovate app](https://github.com/apps/renovate) for dependency updates (`.github/renovate.json5`).

## Credits and license

The theme is under the [MIT License](LICENSE). The vendored libraries, fonts and demo photos keep their own licenses, listed in [CREDITS.md](CREDITS.md).
