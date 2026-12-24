# Blocks and shortcodes

A page's `blocks` is a list of parts to build it from, each with a `type`, drawn in order after the page's text (on the home page, under the hero). See [the demo's Blocks page](../exampleSite/content/blocks/index.md).

| `type`           | Shows                                                                                                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `text`           | `heading` and `text` (Markdown)                                                                                                                                                      |
| `features`       | A grid of `items`, each `icon` (see [Icons](customizing.md#icons)), `title`, `text` (Markdown) and optional `link`; `columns` 2, 3 (default) or 4; optional `heading`                |
| `testimonials`   | Quotes side by side, `items` each `quote` (Markdown), `name`, `role` and optional `rating` (1 to 5 stars, read out as "Rated 4 out of 5"); optional `heading`                        |
| `cta`            | A band of the primary color with `heading`, `text` (Markdown) and `buttons` (`label`, `link`, `style` `primary` or `default`)                                                        |
| `download`       | A file to download in a box with its type and size: `file` (in the page's bundle, under `assets/`, or any path or URL, then without a size), `title`, `text` (Markdown)              |
| `featured_pages` | Other pages as cards, each its `image`, title and `description`: `pages` (paths such as `/services/consulting`), optional `heading`                                                  |
| `tagline`        | A line of `text` in a band, with `buttons` beside it (`label`, `link`, `style` `primary` or `default`)                                                                               |
| `cards`          | Small linked `cards`, each `title`, `text`, `link` and optional `image`, beside an optional `featured` picture (`heading`, `image`, `image_dark` for the dark scheme, `link`, `alt`) |
| `banner`         | A line of `text` in a band of the primary color                                                                                                                                      |
| `logos`          | A grid of `logos`, four to a row, each `image`, `name`, `width`, and optional `link` and `height` (for an SVG)                                                                       |
| `content`        | Home page only: where the page's own content goes                                                                                                                                    |

A block with an `id` can be placed in the text instead, with `{{< block "id" >}}`; it then isn't repeated after the text. The `id` is also the block's HTML `id`, so `#id` links to it. The build fails on a block it can't draw (an unknown `type`, `columns` or `rating` out of range, a page that doesn't exist).

## Shortcodes

For the text of any page:

- `{{< button link="/contact/" >}}Contact us{{< /button >}}`: a link as a button; `style="default"` for the plain one
- `{{< icon "telephone" >}}`: an icon the size of the text (any name or file from [Icons](customizing.md#icons)); `label="…"` gives screen readers a text for an icon that stands alone
- `{{< download file="brochure.pdf" title="Our brochure" />}}`: the download box, as the `download` block
- `{{< block "id" >}}` and `{{< chart "id" >}}`: a block or chart from the page's front matter
