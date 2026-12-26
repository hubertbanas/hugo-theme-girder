# Girder

A boxed, corporate [Hugo](https://gohugo.io/) theme for company sites: a hero carousel, three-level dropdown navigation, content blocks, projects, a blog with search, a photo gallery and a contact page with a map; with dark mode, several languages and right-to-left scripts.

**Demo:** <https://hubertbanas.github.io/hugo-theme-girder/> (all placeholder text, CC0 photos)

![Girder's home page](https://raw.githubusercontent.com/hubertbanas/hugo-theme-girder/main/images/screenshot.png)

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

- Hugo 0.166.0 or later (the standard edition is enough); every change is tested with that version and a current one
- [Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass) 1.79 or later on the `PATH` (Hugo's own Docker image includes it)

## Quick start

In a Hugo site (`hugo new site my-site`, then `git init` in it), add the theme one of two ways, at a [release](https://github.com/hubertbanas/hugo-theme-girder/releases) rather than whatever is on `main`.

As a git submodule:

```bash
git submodule add https://github.com/hubertbanas/hugo-theme-girder.git themes/hugo-theme-girder
git -C themes/hugo-theme-girder checkout v0.15.1
```

Or as a [Hugo Module](https://gohugo.io/hugo-modules/) (needs Go), with the `[module]` lines below in `hugo.toml` instead of `theme`:

```bash
hugo mod init github.com/you/your-site
hugo mod get github.com/hubertbanas/hugo-theme-girder@v0.15.1
```

Then a `hugo.toml` to start from:

```toml
baseURL = "https://example.org/"
locale = "en-US"
title = "Example Co."
theme = "hugo-theme-girder"

# As a Hugo Module, these instead of theme:
# [module]
#   [[module.imports]]
#     path = "github.com/hubertbanas/hugo-theme-girder"

[params]
  description = "What the company does, in a sentence."
  # logo = "images/logo.svg" # under assets/; without one, the title shows
  # logo_width = 200
  # logo_height = 60

  [params.colors]
    primary = "#2f6b3a"
    primary_dark = "#265830"

  [params.contact]
    address = ["Example Co.", "123 Example Street"]
    email = "hello@example.com"

[menus]
  [[menus.main]]
    name = "Home"
    pageRef = "/"
    weight = 10
  [[menus.main]]
    name = "Contact"
    pageRef = "/contact"
    weight = 20
```

And two pages, `content/_index.md`:

```markdown
---
title: Home
blocks:
  - type: tagline
    text: What we do, in a line.
    buttons:
      - { label: CONTACT US, link: /contact/ }
---

Welcome.
```

and `content/contact.md`:

```markdown
---
title: Contact
layout: contact
---
```

`hugo server` shows the site. Use `pageRef` (not `url`) for menu entries to your own pages, so the links work under a sub-path. The demo's [`exampleSite/hugo.toml`](exampleSite/hugo.toml) shows nearly every setting, with comments: copy the parts you want from it, not the whole file, which names the demo's own images and pages.

**Moving a site from WordPress?** [Coming from WordPress](docs/coming-from-wordpress.md) has the steps (exporting the content, images, menus, keeping the old addresses) and where each part of a WordPress theme (its options, widgets, page templates and shortcodes) is in Girder.

## Documentation

- [Site settings](docs/settings.md): the logo, colors and dark mode, fonts, the header, footer and top bar, contact details and the map, sharing tags, and the menus
- [Page front matter](docs/pages.md): the home page, other pages and sections, sidebars, the gallery, contact and blank layouts, and links
- [Blocks and shortcodes](docs/blocks.md): parts to build any page from, and the shortcodes for buttons, icons and downloads
- [Charts](docs/charts.md): bar, column, line, split, stacked, pie and donut charts drawn from front-matter data
- [Projects](docs/projects.md): a grid of project cards with category buttons, and a page per project
- [Blog and search](docs/blog.md): posts, categories and tags, the feed, and the search page
- [Customizing](docs/customizing.md): your own CSS and templates, texts and translations, more than one language, and icons
- [Upgrading](docs/upgrading.md): what to change in a site for a newer Girder
- [Coming from WordPress](docs/coming-from-wordpress.md): moving a site, and where each part of a WordPress theme is in Girder
- [Working on the theme](docs/development.md): the demo site, the checks, and publishing the demo

## Credits and license

The theme is under the [MIT License](LICENSE). The vendored libraries, fonts and demo photos keep their own licenses, listed in [CREDITS.md](CREDITS.md).
