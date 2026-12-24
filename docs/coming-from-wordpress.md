# Coming from WordPress

This guide is for moving a company site from a WordPress business theme to Hugo with Girder. It covers the steps, and where each part of a typical WordPress theme (Customizer options, widgets, page templates, sliders, shortcodes) went.

What changes:

- **No admin screen or database.** Pages are Markdown files with a block of settings at the top (front matter); the site's settings are in `hugo.toml`. You edit them, Hugo builds the site, and the result is plain files you can host anywhere: GitHub Pages, Cloudflare, Netlify, any web server.
- **No plugins.** What a theme and its plugins did is either built into Girder (sliders, galleries, maps, search, sharing tags, a sitemap, several languages) or added in a template of your own. The [end of this guide](#what-girder-doesnt-do) lists what has no equivalent.
- **Nothing runs on the server.** Pages are built once, so they load fast and there's nothing to update or patch.

The [demo site](https://hubertbanas.github.io/hugo-theme-girder/) shows every feature; its config, [`exampleSite/hugo.toml`](../exampleSite/hugo.toml), lists every setting with comments. Keep the WordPress site running until the new one is checked.

## Step by step

### 1. Export the content

In WordPress, **Tools → Export → All content** saves an XML file with the posts, pages, categories, tags and menus ([WordPress's guide](https://wordpress.org/documentation/article/tools-export-screen/)). It names the images but doesn't contain them: also copy the `wp-content/uploads/` folder from the server or a backup.

### 2. Convert it to Markdown

A converter turns the export into Markdown files with front matter. Three that are maintained:

| Tool                                                                                       | How it works                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [wordpress-export-to-markdown](https://github.com/lonekorean/wordpress-export-to-markdown) | Reads the XML file (Node.js). Saves pages and posts, optionally a folder per post with its images, and downloads the images. MIT license                                                            |
| [wp2hugo](https://github.com/ashishb/wp2hugo)                                              | Reads the XML file (a single program). Makes a Hugo site, downloads the media library, and converts many WordPress shortcodes and blocks. Free for personal use; **commercial use needs a license** |
| [wordpress-to-hugo-exporter](https://github.com/SchumacherFM/wordpress-to-hugo-exporter)   | A WordPress plugin: **Tools → Export to Hugo** saves a zip of the pages, posts and settings. Needs a WordPress you can install plugins on (or a local copy)                                         |

Whichever you use, read the result before relying on it: converters keep what they can't translate as HTML or as WordPress shortcodes (step 6).

### 3. Set up the site

Follow the README's [Quick start](../README.md#quick-start), then copy the demo's `hugo.toml` and fill it in: the site's `title`, `baseURL` (your domain), and the settings in the [table below](#theme-options-and-their-girder-settings). Add `enableRobotsTXT = true` for a `robots.txt` that points at the sitemap.

### 4. Put the pages where their addresses are

In Hugo the folders under `content/` are the site's addresses, so laying them out like the old site keeps its URLs:

| WordPress page                         | Hugo file                                                                                                                                                                                    |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/about-us/`                           | `content/about-us.md`, or `content/about-us/index.md` with its photos beside it (a [page bundle](https://gohugo.io/content-management/page-bundles/))                                        |
| `/about-us/` with child pages under it | `content/about-us/_index.md` (a section), and `content/about-us/history.md` for `/about-us/history/`                                                                                         |
| The front page                         | `content/_index.md`                                                                                                                                                                          |
| Posts (`/2024/05/a-new-contract/`)     | `content/news/a-new-contract.md`, and in `hugo.toml` `[permalinks.page] news = "/:year/:month/:slug/"` to keep the old addresses ([Hugo's URLs](https://gohugo.io/content-management/urls/)) |

A page's `title` is its heading and its name in the browser tab; `description` (the excerpt, or the SEO plugin's meta description) goes in search results and on cards; `weight` sets the order of a section's pages, as WordPress's page order did. `draft: true` keeps a page out of the built site.

### 5. Images

- **The quick way:** put the `uploads` folder at `static/wp-content/uploads/`. Every image link in the converted text keeps working, at the same address as before, so other sites' links to your images still work too.
- **The better way, page by page:** move a page's photos into its page bundle (`content/about-us/index.md` beside `team.jpg`), or under `assets/images/`. Girder makes responsive WebP copies in several sizes from what's there, for the settings that take images (`image`, `slides`, `cards`, galleries). WordPress's own resized copies (`photo-300x200.jpg`) aren't needed for those: keep only the originals.
- **Images in the text** (Markdown's `![alt](photo.jpg)`) are served as they are, at full size: resize large originals first (about 1200 px wide fits the text column).

The featured image becomes the page's `image`: on a page it sits beside the text, on a post above it and on its card.

### 6. Clean up the text

Converted text often keeps parts of WordPress:

- **HTML.** Hugo leaves out raw HTML in Markdown unless the site allows it: `[markup.goldmark.renderer] unsafe = true` in `hugo.toml` ([Hugo's markup settings](https://gohugo.io/configuration/markup/)). Better, turn it into Markdown; Girder styles Markdown's headings, lists, tables, quotes and images, in both color schemes.
- **Block editor comments** (`<!-- wp:paragraph -->`) and page builder markup: delete them.
- **WordPress shortcodes** (`[caption]`, `[gallery]`, `[button]`, a theme's or plugin's own): replace each with Markdown or one of Girder's [shortcodes](../README.md#blocks): `{{< button >}}`, `{{< icon >}}`, `{{< download >}}`. A `[gallery]` becomes a page with `layout: gallery` and the photos in its bundle; an image with a caption, Hugo's `{{< figure src="photo.jpg" alt="…" caption="…" >}}` (the caption shows under the image, in the text's style).
- **Embeds:** Hugo's own `{{< youtube id >}}` and `{{< vimeo id >}}`.
- **Links** to your own pages: page paths (`/services/`, `../history.md`) work under any domain or sub-path; Girder turns them into the right URLs.

### 7. Menus

**Appearance → Menus** becomes menus in `hugo.toml`: `main` (the navigation, up to three levels with `parent`), `topbar` and `footer`, and any other menu a footer column shows. Use `pageRef` for your own pages:

```toml
[[menus.main]]
  identifier = "about"
  name = "About us"
  pageRef = "/about-us"
  weight = 20
[[menus.main]]
  name = "History"
  pageRef = "/about-us/history"
  parent = "about"
  weight = 1
```

### 8. Theme options

Go through the WordPress theme's options with the [table below](#theme-options-and-their-girder-settings) and set the matching Girder settings.

### 9. Addresses that change

Where a page's address changes, keep the old one working: `aliases: [/old-address/]` in the page's front matter makes Hugo write a page at the old address that sends visitors to the new one ([aliases](https://gohugo.io/content-management/urls/#aliases)). Your host's redirect rules (a `_redirects` file, server config) do the same with a proper 301 status, which search engines prefer.

### 10. Check before switching over

- `hugo server` and click through every page, at desktop and phone widths, in light and dark.
- Compare the page lists: the old site's sitemap (`/wp-sitemap.xml` or the SEO plugin's) against the new `sitemap.xml`. Every old address should be a page or an alias.
- Check the links: a link checker over the built site (`public/`) finds broken links and images.

## Theme options and their Girder settings

Settings are under `[params]` in `hugo.toml` unless the table says front matter. The README's [Site settings](../README.md#site-settings) and [Page front matter](../README.md#page-front-matter) have the details.

### Site identity and header

| WordPress                                    | Girder                                                                                                                                                  |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site title, tagline                          | `title` (root of `hugo.toml`); `description` for the default meta description                                                                           |
| Logo, retina logo                            | `logo`, `logo_width`, `logo_height` (an SVG, or a picture at least twice `logo_width`, for sharp high-density screens); `logo_dark` for the dark scheme |
| Site icon                                    | `favicon`, `apple_touch_icon`                                                                                                                           |
| Top bar with a tagline and links             | `[params.topbar] text`, and the `topbar` menu                                                                                                           |
| Header boxes (phone, opening hours, address) | `[[params.header_info]]`: `icon`, `title`, `text`, `link`                                                                                               |
| Social icons                                 | `[[params.social]]`: `name`, `url`, `icon`                                                                                                              |
| Sticky menu                                  | `sticky_nav = true`                                                                                                                                     |

### Colors, fonts, layout

| WordPress                                       | Girder                                                                                                                                                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary and secondary colors, text color        | `[params.colors]`: `primary`, `primary_dark`, `link`, `text`, …; `[params.colors_dark]` for the dark scheme                                                                                                                                 |
| Top bar, menu and footer colors                 | `[params.colors]` `topbar`, `nav`, `footer`, each with a `*_text`                                                                                                                                                                           |
| Google Fonts                                    | `[params.fonts]` `heading` and `body`, with the font files under `assets/` in `[[params.fonts.files]]` (download them, for example from the font's own site): Girder loads nothing from other hosts. `system = true` for the device's fonts |
| Boxed or wide layout                            | `width = "boxed"` or `"wide"`                                                                                                                                                                                                               |
| Background pattern or image                     | `background`: `pattern`, `none`, or a picture under `assets/`                                                                                                                                                                               |
| Custom CSS                                      | `assets/scss/_custom.scss`                                                                                                                                                                                                                  |
| Custom JavaScript, analytics, verification tags | `layouts/_partials/hooks/head-end.html` and `hooks/body-end.html` in your site                                                                                                                                                              |
| Dark mode (a plugin)                            | Built in: `color_scheme`, `color_scheme_toggle`                                                                                                                                                                                             |

### Title area

| WordPress               | Girder                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| Big or small title area | `title_band = "normal"`, `"small"` or `"none"`, for the site or in a page's front matter |
| Title background image  | `title_image`, for the site or a page                                                    |
| Subtitle                | `subtitle` in front matter                                                               |
| Breadcrumbs             | Built in, on every page but the home page                                                |

### Home page and slider

| WordPress                           | Girder (front matter of `content/_index.md`)                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Slider: image, title, text, buttons | `slides`: `image`, `kicker`, `heading`, `link`, `text`, `buttons`                                    |
| Slider speed, autoplay              | `slides_interval` (ms), `slides_autoplay: false`                                                     |
| Page builder rows and widgets       | `blocks`: a list of [blocks](../README.md#blocks) in any order (on any page, not only the home page) |

### Widgets and sidebars

| WordPress                                | Girder                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| A sidebar on the left or right           | `sidebar: left` or `right` in front matter; under `cascade` in a section's `_index.md` for all its pages |
| Section navigation, text, links widgets  | `sidebar_blocks`: `section_nav`, `text`, `links`                                                         |
| Brochure or download widget              | `sidebar_blocks` `download`, the `download` block, or `{{< download >}}`                                 |
| Contact details widget                   | `sidebar_blocks` `contact`, from `[params.contact]`                                                      |
| Recent posts, categories, search widgets | `sidebar_blocks` `recent_posts`, `terms`, `search`                                                       |
| Footer widget areas                      | `[params.footer]` `columns` (1 to 4): `text`, `menu`, `contact`, `social`                                |
| Footer copyright text                    | `copyright` (`{year}` is the current year), `[params.footer] credit` for a second line                   |
| Icon box ("why choose us")               | The `features` block                                                                                     |
| Testimonials                             | The `testimonials` block, with an optional `rating`                                                      |
| Call to action, banner                   | The `cta` and `banner` blocks                                                                            |
| Featured page                            | The `featured_pages` block                                                                               |
| Client logos                             | The `logos` block                                                                                        |

### Page templates and post types

| WordPress                            | Girder (front matter)                                                                                    |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Default page                         | Nothing to set; `image` puts a photo beside the text                                                     |
| Contact page with a map              | `layout: contact`, with `[params.contact]` and `[params.map]` (OpenStreetMap: no API key)                |
| Gallery                              | `layout: gallery` on a page bundle with the photos                                                       |
| Portfolio or projects                | `layout: projects` on the section, `layout: project` on each project ([Projects](../README.md#projects)) |
| Blog, posts, categories, tags        | `layout: blog` on the section, `layout: post` on each post ([Blog](../README.md#blog))                   |
| Search                               | A page with `layout: search` ([Search](../README.md#search))                                             |
| Blank page, coming soon, maintenance | `layout: blank`, with an optional `countdown`                                                            |
| 404 page                             | Built in, with a search box when the site has a search page                                              |

### Plugins

| WordPress                                  | Girder or Hugo                                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| SEO plugin: meta description, sharing tags | `description` per page; `[params.share]` for Open Graph and X cards                                                            |
| XML sitemap                                | Built in (`sitemap.xml`)                                                                                                       |
| Multilingual plugin                        | Hugo's languages: `[languages.<code>]`, with links between them and right-to-left layout ([Languages](../README.md#languages)) |
| Icon font                                  | [Icons](../README.md#icons): Bootstrap Icons by name, or your own SVG                                                          |
| Charts or tables plugin                    | `charts` in front matter ([Charts](../README.md#charts)); Markdown tables                                                      |
| Translating the theme's own texts          | `i18n/<language>.yaml` in your site                                                                                            |

## What Girder doesn't do

| WordPress                      | Instead                                                                                                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contact forms                  | The contact page shows the address, phones, email and hours. For a form, a form service's form in your own template (it sends to that service's host) |
| Comments                       | None. A hosted comment service can go in your own `post.html`                                                                                         |
| Shop                           | None: it needs a server. Link to a hosted shop                                                                                                        |
| Page builders                  | `blocks` in front matter, and shortcodes in the text                                                                                                  |
| Social feeds, newsletter forms | Not built in, since they load from other hosts. Link to the profile, or add the service's code in a hook partial                                      |
| Scheduled posts                | A post dated in the future isn't built until a build after that date: run the build on a schedule (a CI job)                                          |
| Editing in the browser         | Edit the files in a text editor or on GitHub; a Git-based CMS can add an editing screen                                                               |
| Users and logins               | None: the site is the same for everyone                                                                                                               |
