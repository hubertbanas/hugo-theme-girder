# Page front matter

What a page's front matter can set. All of it is optional. A picture it names (`image`, a slide's, a block's) is a file in the page's bundle, beside its `index.md` or `_index.md`, or one under `assets/`; with the same path in both, the page's own wins. [Projects](projects.md), the [blog and search](blog.md), [blocks](blocks.md) and [charts](charts.md) have their own pages.

- [The home page](#the-home-page)
- [Any page](#any-page)
- [Pages and sections](#pages-and-sections)
- [Sidebars](#sidebars)
- [Gallery](#gallery)
- [Contact page](#contact-page)
- [Blank page](#blank-page)
- [Links](#links)

## The home page

`content/_index.md` (see [the demo's](../exampleSite/content/_index.md)):

| Key               | What it does                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `slides`          | The hero carousel; each slide is listed below                                                                                         |
| `slides_interval` | How long each slide shows, in ms (default 5000)                                                                                       |
| `slides_autoplay` | `false`: starts paused, and visitors press play                                                                                       |
| `slides_label`    | The carousel's name for screen readers                                                                                                |
| `blocks`          | The parts under the hero, any [blocks](blocks.md) in any order. The page's own content comes last, unless a `content` block places it |

A slide has an `image`, with `alt` if the photo says something the text doesn't, a `kicker` (a small line above the heading), a `heading`, a `link` for it, `text` (Markdown) and `buttons` (`label`, `link`, `style`).

```yaml
slides:
  - image: images/hero/bridge.jpg
    kicker: SINCE 1994
    heading: We build bridges
    link: /projects/
blocks:
  - type: tagline
    text: Engineering you can stand on.
    buttons:
      - { label: CONTACT US, link: /contact/ }
```

The keys `tagline`, `buttons`, `featured`, `cards`, `banner` and `logos` were removed in 1.0: [Upgrading](upgrading.md) shows how to move them into `blocks`.

## Any page

With every layout, except where noted:

| Key                         | What it does                                                                      |
| --------------------------- | --------------------------------------------------------------------------------- |
| `title`, `description`      | The heading and browser tab; the meta description, also shown on the page's cards |
| `subtitle`                  | A line under the title                                                            |
| `title_band`, `title_image` | As the [site settings](settings.md#page-layout), for this page                    |
| `share_image`               | The picture for [sharing](settings.md#sharing), if not the page's `image`         |
| `blocks`                    | [Blocks](blocks.md) after the text                                                |
| `sidebar`, `sidebar_blocks` | A column beside the text: [Sidebars](#sidebars)                                   |
| `justify`                   | `paragraphs`, or `paragraphs-and-lists`: set justified                            |
| `search`                    | `false`: left out of the [search page](blog.md#search)                            |

`layout: blank` has no `blocks`, `justify` or sidebar, and the home page has only its `blocks`.

A section's `cascade` sets any of these for all the pages under it, whatever their layout; on the home page, for the whole site, the categories and tags pages too. To keep one page out, set `sidebar: false`, `blocks: []` or `justify: false` on it, or limit the cascade with Hugo's [`target`](https://gohugo.io/content-management/front-matter/#target).

## Pages and sections

Without a `layout`, a page shows its text and, if set:

| Key                           | What it does                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| `image`, `image_alt`          | A photo beside the text, and its alt text                                                |
| `intro`                       | With `image`: Markdown beside the photo, and the page's text below the two               |
| `facts`, `facts_heading`      | A list of short points (Markdown), and its heading (default "Quick facts")               |
| `links`, `links_heading`      | A list of links (`title`, `link`), and its heading (default "Learn more"; `""` for none) |
| `figures`                     | Images (`src`, `alt`) in two columns below the text                                      |
| `charts`                      | [Charts](charts.md), in the same two columns, after the figures                          |
| `logo_image`, `logo_alt`      | A logo above the text, and its alt text (default: the page's title)                      |
| `logo_link`, `logo_in_column` | Where the logo links to; `true` narrows it to a third of the page                        |
| `list_pages`                  | On a section, `true`: its pages listed at the end                                        |

## Sidebars

`sidebar: right` (the default) or `left` puts a column beside the text on desktop, and below it on phones and tablets. `sidebar_blocks` is what's in it, in order; without it, `section_nav`:

| `type`         | Shows                                                                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `section_nav`  | The pages of this page's section, this one marked                                                                                        |
| `text`         | `text` (Markdown)                                                                                                                        |
| `links`        | `links`, each `title` and `link`                                                                                                         |
| `download`     | `file`, `title` and `text`, as the [`download` block](blocks.md)                                                                         |
| `contact`      | The [contact details](settings.md#contact-details-and-the-map)                                                                           |
| `recent_posts` | The latest posts with their dates: `count` (default 5), and `section`, the blog's path (default: the page's blog, else the site's first) |
| `terms`        | The terms of a `taxonomy` (default `categories`), as links                                                                               |
| `search`       | A search box; it needs a [search page](blog.md#search)                                                                                   |

Each can have a `heading`. To give every page of a section the same sidebar, use `cascade` in its `_index.md` (as [the demo's Offices](../exampleSite/content/about/offices/_index.md)):

```yaml
cascade:
  sidebar: left
  sidebar_blocks:
    - type: section_nav
    - type: contact
      heading: Contact
```

## Gallery

`layout: gallery`, on a page bundle, shows its photos, which open in a photo viewer. The first sits beside the text. Captions, which are also the alt texts, come from the `title` of each photo in `resources` (see [the demo's](../exampleSite/content/gallery/index.md)).

| Key              | What it does                                                                                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gallery_rows`   | How many photos go in each row, 1 to 6, the last number repeating: `[4, 3]` is four, then threes. The rows fill the width. Without it, square thumbnails, four to a row |
| `gallery_height` | With `gallery_rows`: each photo's height in px (default 400)                                                                                                            |

## Contact page

`layout: contact` shows the map and the contact details from the [site settings](settings.md#contact-details-and-the-map), then the page's text.

## Blank page

`layout: blank` shows a page on its own, without the header, menu and footer, for a "coming soon" or campaign page: the logo, the title, the `subtitle` and the text, on the page's `title_image` if it has one (see [the demo's](../exampleSite/content/coming-soon.md)).

`countdown`, a date and time (`2027-06-01T09:00:00-04:00`), adds the days, hours, minutes and seconds left to it; without scripts, and once it has passed, just the date.

## Links

Links in front matter and in Markdown can be page paths (`/services/`, `../history.md`), which the theme turns into the right URLs, or whole addresses (`https://…`, `mailto:…`, `tel:…`, `sms:…`); a `javascript:` one is blocked. In Markdown, a link can also name a file in the page's bundle (`[Our brochure](brochure.pdf)`), and an image one in the bundle, under `assets/` or under `static/` (`![](/images/plan.png)`). Links to other sites open in a new tab, and say so to screen readers, wherever they're set.
