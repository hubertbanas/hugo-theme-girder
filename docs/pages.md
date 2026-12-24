# Page front matter

What a page's front matter can set: the home page, other pages and sections, sidebars, and the layouts. Projects, the blog, blocks and charts have their own pages.

**Home page** (`content/_index.md`), all optional; see [the demo's](../exampleSite/content/_index.md):

- `slides`: the hero carousel, each `image` (under `assets/`), `kicker`, `heading`, `link`, `alt`, and optionally `text` (Markdown) and `buttons` (`label`, `link`, `style`); plus `slides_interval` (ms), `slides_label`, and `slides_autoplay: false` to start paused (visitors press play)
- `tagline` and `buttons` (`label`, `link`, `style` `primary` or `default`): the band under the hero
- `featured` (`heading`, `image`, `image_dark` for the dark scheme, `link`, `alt`) and `cards` (`title`, `text`, `image`, `link`)
- `banner`: a line of text in a band of the primary color
- `logos`: a grid of logos (`image`, `name`, `link`, `width`, `height`)
- or, instead of the five above, `blocks`: any [blocks](blocks.md) in any order, the page's own content after them unless a `content` block places it

**Pages and sections**, all optional:

- `image`: a photo beside the text; with `intro` (Markdown), the intro sits beside the photo and the content follows below
- `facts` (Markdown lines, under `facts_heading`) and `links` (`title`, `link`, under `links_heading`; `links_heading: ""` for none), each link at least 24 px tall so it's easy to hit
- `figures`: images (`src`, `alt`) in two columns below the text
- `charts`: charts drawn from data when the site is built, in the same two columns, after the figures; see [Charts](charts.md)
- `logo_image`, `logo_link`, `logo_in_column`: a logo above the text
- `justify`: `paragraphs` or `paragraphs-and-lists`
- `list_pages: true` on a section: list its pages at the end
- `blocks`: [blocks](blocks.md) after the text
- `title_band`, `title_image`: as the site settings, for this page; `subtitle`: a line under the title
- `sidebar`: `left` or `right` (default), a column beside the text on desktop, below it on phones and tablets, or `false` for none (on a page whose section's `cascade` gives it one); `sidebar_blocks`: what's in it, in order (default: `section_nav`), each a `type`:
  - `section_nav`: the pages of this page's section, this one marked (`heading` replaces the section's name)
  - `text`: `heading`, `text` (Markdown)
  - `links`: `heading`, `links` (`title`, `link`)
  - `download`: `file`, `title`, `text`, as the [`download` block](blocks.md)
  - `contact`: `heading`, and the details from `[params.contact]`
  - `recent_posts`: `heading`, `count` (default 5), `section` (the blog's path; default: the page's blog, else the site's first): the latest posts, with their dates
  - `terms`: `heading`, `taxonomy` (default `categories`): its terms, as links
  - `search`: `heading`, and a search box (needs a [search page](blog.md#search))

  To give every page of a section the same sidebar, set these under `cascade` in the section's `_index.md` (see [the demo's Offices](../exampleSite/content/about/offices/_index.md)).

`justify`, `blocks` and the sidebar work with every layout too (gallery, contact, projects and project, blog and post, search, and the categories and tags pages), not only on plain pages; the home page has its own `blocks`, and `layout: blank` none of them. A `cascade` reaches pages of every layout, the categories and tags pages too when it's on the home page: to keep one page out, set `sidebar: false`, `blocks: []` or `justify: false` on it, or limit the cascade with Hugo's [`target`](https://gohugo.io/content-management/front-matter/#target).

**Layouts**: `layout: gallery` on a page bundle shows its photos (captions from `resources` titles; see [Gallery](../exampleSite/content/gallery/index.md)), as square thumbnails four to a row; or, with `gallery_rows` (photos per row, the last number repeating: `[4, 3]` is four, then threes), in rows that fill the width, each photo `gallery_height` px tall (default 400). `layout: contact` shows the map and contact details. `layout: blank` shows the page on its own, without the header, menu and footer (a "coming soon" or campaign page): the logo, the title, `subtitle`, the content, on the page's `title_image` (darkened) if it has one, and `countdown` (a date and time, `2027-06-01T09:00:00-04:00`): boxes with the days, hours, minutes and seconds left, or just the date without scripts and once it has passed. See [the demo's](../exampleSite/content/coming-soon.md).

Links in front matter and in Markdown may be page paths (`/services/`, `../history.md`): the theme turns them into the right URLs. Links to other sites open in a new tab, and say so to screen readers, wherever they're set: Markdown, menus, the header's social links and front matter.
