# Changelog

All notable changes to this theme are listed here. Versions follow [Semantic Versioning](https://semver.org/); each one is a `v`-prefixed git tag, so it can be pinned as a Hugo Module.

## [Unreleased]

- Stylesheet: a rule for old Firefox versions (`button::-moz-focus-inner`) is gone. Current ones ignored it, with a warning in the console.

## [1.0.0] - 2026-12-26

- The first stable version. The documented settings, front matter, blocks, shortcodes, hooks and texts now keep working through every 1.x release: [What stays the same](docs/upgrading.md#what-stays-the-same) has the list, and what can still change.
- **Breaking:** the settings deprecated before 1.0 are gone, and stop the build with the name of what to use instead: `dark_mode` and `dark_mode_toggle` (`color_scheme`, `color_scheme_toggle`), and the home page's `tagline`, `buttons`, `featured`, `cards`, `banner` and `logos` (`blocks`). [Upgrading](docs/upgrading.md) has the steps.
- **Breaking:** a button without a `link`, in a slide or a block, and a `[params.map]` without `lat` and `lng`, stop the build. The button went to the home page, and the map didn't draw.
- Stylesheet: the tagline, cards, banner and logos blocks' rules are only in it when a page has `blocks`.
- Fixed: a picture in Markdown text wider than the column ran off the page, and so did a word too long for its line, such as a long address on a phone. Pictures, videos and embedded pages are as wide as the column at most, and long words break.
- Fixed: a menu entry with neither `pageRef` nor `url`, a heading for the entries under it, was a link that loaded the same page again. It isn't a link now; it opens its submenu with the pointer, the keyboard, or a tap.
- The build warns when a menu entry's `pageRef` has no page (missing, or a draft). It made the same empty link.
- Fixed: a card without a `link` linked to the home page. It isn't a link now.
- Fixed: the `button`, `icon` and `download` shortcodes have their styles when only front matter uses them, such as a block's text, and a button there isn't underlined.
- Fixed: a post's `author` can be a list; it showed as `[Ann Bob]`.
- Fixed: a `tel:` or `sms:` link in front matter or the site's settings (a header box, a menu entry, a social link, a button, a card) went nowhere: its address came out as `#ZgotmplZ`. Only the numbers in `[params.contact]` and links in Markdown worked.
- Fixed: on small desktop windows and tablets on their side (992px and a little wider), a third-level menu under one of the last entries made every page scroll sideways, and opened partly off the page. A submenu that doesn't fit opens towards the other side now.
- Fixed: a post's card without a `description`, and a blog's feed, showed the "(opens in a new tab)" meant for screen readers after each link to another site.
- Fixed: on a site whose languages each have a domain of their own (a `baseURL` for each), the top bar's language links stayed on the same domain.
- Fixed: with a sidebar on every page (in the home page's `cascade`), the 404 page's listed every page of the site. It lists the home page and the top pages now.
- Fixed: a slide with only a picture had an empty heading, and an empty caption box over it; and a phone number without a `label` started with a colon.
- A `javascript:` link in Markdown is blocked, as Hugo's own link template does.
- Fixed: a page whose text opens with a numbered list, a quote, a table, a figure, code or a heading other than an `h2` had no space above it.
- Fixed: on phones, a menu opened before the page had finished loading (a slow connection, large photos) shut by itself when it had.
- Fixed: on a touch screen wide enough for the desktop menu, such as a tablet on its side, a tap on an entry with a submenu went to its page, so the submenu couldn't be opened. The first tap opens it now, and the next one follows the link.
- Fixed: some phone numbers in `[params.contact]` dialed a wrong number: the extension in "555 0100 (ext. 2)" or "555 0100 extension 2" was added to it, and so was the (0) in "+44 (0)20 …".
- Fixed: an SVG as the map's `pin` stopped the build. It shows 41px tall, as the map's own marker.
- Fixed: a link to a file under `static/` with a `#` or `%` in its name (`%23`, `%25`) went to the wrong address, or stopped the build.
- Fixed: the shortcodes have their styles when only a project's `details`, a chart's `note` or the `copyright` line uses one.
- Fixed: on the projects page, categories that differ only in a sign or in capitals ("C" and "C#") showed each other's projects.
- Fixed: a chart left out some values it had room for, when they had a "€" or another character outside ASCII.
- Fixed: a phone photo lay on its side in every resized picture (a gallery's thumbnails, a photo beside the text, a card, the sharing preview): its EXIF orientation is applied now.
- Fixed: a `favicon` or `apple_touch_icon` with a slash in front (`/favicon.svg`) lost the sub-path of a site that has one.
- Fixed: the scale of a line chart with several series rounded its steps when they were small (0.25 showed as 0.3).
- Fixed: a line chart's `max` under its largest value drew the line out of the chart. Its scale goes up to the largest value then.
- Fixed: a chart value in a data file with a decimal comma ("1,5") was read as 15. It stops the build now; "12,500" is still 12500.
- Fixed: on paper, the title of a page with a `title_image`, and all of a `layout: blank` page with one, was black text over the photo. They print without the photo now.
- Fixed: a page whose text opens with a code block, a button, a download, a video, a `details` or a `block` shortcode had no space, or less, above it.
- Fixed: with `title_band: none`, a blog, a post, a project and the search page started 60px below the title instead of 30px, as other pages do.
- Fixed: a chart's note and legend sat right against the chart, and the numbers in its table were on the left: the page's own text styles replaced the chart's.
- Fixed: a chart label or series written as a plain number, such as a year (`label: 2024`), was read out by screen readers as `%!s(int=2024)`.
- Fixed: a chart label of `0` stopped the build, as if it were missing.
- Fixed: a project's detail without a `value` left a comment in the page and a warning in the build. It's empty now.
- Fixed: the titles in a section's list of pages (`list_pages`) had the rule and bar of a heading in the text, above each entry's own rule, and more space than meant.
- Fixed: a `cards` block on a page other than the home page had its titles lower than their pictures, and a rule under the featured heading.
- Fixed: a `tagline` block that isn't at the top of the home page touched what's above it.
- Fixed: in a `features` block, an item without an icon was set in 15px from the edge.
- Fixed: the buttons of `tagline` and `cta` blocks were 5px off on a site that also uses the `button` shortcode.
- Fixed: a Markdown link to another site without its `https:` (`//example.com/about/`) went to this site's own page at that path, if it had one. Such links open in a new tab now, as others to other sites do.
- Fixed: a download with a `#` in its file name lost the rest of its name, and its type.
- Fixed: a photo caption with a `<` in it could lose text in the photo viewer, which took it as HTML.
- Fixed: a chart's `highlight` written as a number, such as a year, didn't match the same label in a CSV file, and stopped the build.
- No deprecation warning from Dart Sass 1.95 or later on a site with a right-to-left language.

## [0.15.2] - 2026-12-26

- Fixed: a picture in the page's own bundle works wherever front matter names one: `image`, `logo_image`, `figures`, `slides`, and the `cards` and `logos` blocks. They only looked under `assets/`, and stopped the build. With the same path in both places, the page's own file is used.
- Fixed: a page without a date showed "January 1, 1" on its post, its card on a blog, category or tag page, and in the sidebar's recent posts. It shows no date now.
- Fixed: the preload tag for a site's own `.woff`, `.ttf` or `.otf` font (`preload = true`) said it was a `.woff2`.
- Fixed: the 404 page's title in the browser tab is the theme's text (`not_found_title`), which a site can translate, instead of Hugo's "404 Page not found".
- The second page of a blog's posts, and the ones after it, have their number in the browser tab ("News – Page 2").
- A site without a `main` menu has no MENU button on phones and no empty menu bar.
- Requirements: the standard edition of Hugo is enough; the README and the module's settings asked for the extended one, which Hugo no longer has since 0.170. The oldest version is still 0.166.0.
- Docs: the README's [Quick start](README.md#quick-start) has a short config and two pages that build as they are, and adds the theme at a release. It said to copy the demo's config, which names the demo's folders and images, so the build stopped.
- Docs: `navbar__item--active`, on the current page's or section's menu entry, is listed with what [stays the same](docs/upgrading.md#what-stays-the-same) within 1.x. The theme gives it no style of its own; it's there for a site's.

## [0.15.1] - 2026-12-25

- Fixed: a Markdown link to a file in the page's bundle (`[Our brochure](brochure.pdf)`) went to the site's root, where there is no such file.
- Fixed: a Markdown link to a page lost its query (`/search/?q=bridge` went to `/search/`).
- Fixed: a Markdown image under `static/` (`![](/images/plan.png)`) lost the sub-path of a site that has one, such as a GitHub Pages project site. An image under `assets/` works in Markdown too.
- Fixed: on a site whose languages each have font files of their own (`[params.fonts]`), every language got the first one's fonts and colors.
- Fixed: a chart stopped the build on a number of a million or more in a JSON file, or with decimals in front matter (`1500000.5`).
- Fixed: `<html lang>` is the site's `locale` when it's set, as in the `hreflang` links, not only the language's code: a site with just `locale = "de-DE"` said it was in English.
- Fixed: a download on another site opens in a new tab, and says so, as other links do.
- Fixed: the search page tries its index again after it failed to load, and shows a query with `$&` in it as typed.
- Docs: [Customizing](docs/customizing.md) lists the color and font variables meant for a site's own styles. Those are the ones that stay the same within 1.x; the theme's others may change.
- Development: a test site for single cases (`tests/cases/`, `./site.sh build-cases`), built and checked in CI, and with the minimum Hugo.

## [0.15.0] - 2026-12-24

- Deprecated: `tagline`, `buttons`, `featured`, `cards`, `banner` and `logos` at the top level of the home page's front matter still work, with a build warning, and will be gone in 1.0. The same parts are blocks: [Upgrading](docs/upgrading.md) shows the move, after which the page looks the same. The demo's home pages use `blocks` now.
- A missing map `pin`, and a `justify` that isn't `paragraphs` or `paragraphs-and-lists`, stop the build, as other wrong settings do, instead of being ignored.
- Fixed: a home page with `blocks` and no text of its own got an empty block at its end, with 30px of space.
- Fixed: the contact details in the footer's columns and the sidebar show `&`, `<` and `>` in an address, a phone number or the hours as written, as the contact page did; `1 <Main> St` lost a word. HTML in them is no longer passed through.
- Fixed: a phone number with an extension at its end (`555 0100 ext. 2`, `x2` or `#2`) links to the number and its extension (`tel:5550100;ext=2`), instead of adding the extension's digits to the number.
- Fixed: a `mailto:` or `tel:` address in `[[params.social]]` no longer opens a new tab or says it does.
- Blocks: `logos` are 60px below a `banner` (was 30px), and a home page that ends with them keeps the same space above the footer, as with the old keys.
- Stylesheet: the charts' rules are only in it when a page has `charts`. A site without any gets a stylesheet 28% smaller (44 KB to 32 KB with no settings), and no warnings about the contrast of chart colors it never shows.
- Bootstrap Icons 1.13.2. Its sprite, the only file of it the theme uses, is the same as 1.13.1's (the release changed the icon font), so the icons are as before.
- Docs: [Upgrading](docs/upgrading.md) says what a site must change for 1.0, and what stays the same within 1.x. [Site settings](docs/settings.md) and [Page front matter](docs/pages.md) are in sections, with short tables and examples; `logo_alt`, `image_alt` and `share_image` are listed with the other page settings.
- Development: browser tests of the theme's scripts and accessibility checks of the demo's pages, in CI and as `./site.sh test`.
- Development: `npm run check:vendored`, in CI and `./site.sh check`, downloads each vendored library's release from the npm registry and fails unless every vendored file is the release's own, byte for byte (`versions.json` now lists each file and the file in the release it comes from). `npm run check:third-party` only checked that the version was written everywhere, so an update that left a file unreplaced, such as Bootstrap Icons' sprite, which doesn't state its version, would have passed.

## [0.14.0] - 2026-12-24

- **Breaking for sites that override a partial:** `girder/projects/project-image.html`, which picks a project's or a post's picture for its card, is now `girder/helpers/card-image.html`; copy an override to the new path. The header's info boxes are drawn by the inline partial `inline/girder-header-info-box.html` (was `inline/header-info-box.html`), so a site's own inline partial of the old name can't replace it.
- Templates: the hero's shape (`hero_height` over `hero_width`) is worked out in one place, `girder/helpers/hero-ratio.html`, for the carousel's crop and the stylesheet; a photo's link to the photo viewer is one partial, `girder/gallery/gallery-link.html`, for the gallery page, its grid and a project's photos; and `girder/helpers/language.html` no longer handles the language settings of Hugo before 0.158, which the theme's minimum of 0.166.0 doesn't need. The pages come out the same (`./site.sh compare`).
- Credits: the Bootstrap Icons row names the sprite's folder and the partial that reads it; it still pointed at `layouts/_partials/icon.html`.
- Development: the vendored libraries' versions are listed in `assets/third-party/versions.json`, so Renovate opens a pull request for a new release of Leaflet, GLightbox or Bootstrap Icons (and of the gitleaks image `scripts/publish-check.sh` uses); `npm run check:third-party` fails on it until the files are replaced and every mention of the version is updated ([Vendored libraries](docs/development.md#vendored-libraries)).
- Development: `./site.sh compare [ref]` shows how the demo built from the working tree differs from `main`'s (or another commit's), with hashes in file names masked; `scripts/compare-builds.mjs` compares any two builds, such as a site's before and after a theme change. A test site with no settings (`tests/minimal/`, `./site.sh build-minimal`) is built and checked in CI beside the demo, and with the minimum Hugo, so a template that needs a setting, or a stylesheet without the optional parts, fails there. The demo is only published once the minimum-Hugo build has passed too.
- Development: CI also builds the demo with the minimum Hugo (`./site.sh build-min`, failing on any warning), and `npm run check` fails unless `hugo.toml`, `theme.toml` and the README state the same minimum, so the stated minimum can't drift from what the theme needs again.

## [0.13.0] - 2026-12-24

- **Breaking for sites that override a partial:** every partial of the theme's, except `hooks/`, has moved into a folder under `layouts/_partials/girder/`, by what it draws, and keeps its file name (`header.html` is now `girder/header/header.html`). A site's copy at the old path is no longer used, and its own partial with a common name can no longer replace the theme's by accident. Copy an override to its new path, and check it against the theme's file, since the calls inside it moved too. Where each one went (the `girder/` names from 0.11.0 and 0.12.0 included):
  - `girder/helpers/`: `anchor`, `link`, `img`, `icon`, `icon-file`, `language`, `color-scheme`, `girder/is-external`, `girder/resource`, `girder/layout-page`
  - `girder/head/`: `head-meta`, `share-meta`, `font-preloads`, `site-fonts`, `main-css`
  - `girder/assets/`: `asset`, `script`, `girder/script-tag`, `js-text`, `scripts`, `features`
  - `girder/header/`: `header`, `topbar`, `topbar-used`, `header-info`, `language-switcher`, `language-switcher-used`, `menu-link`, `girder/logo`
  - `girder/home/`: `hero-carousel`
  - `girder/footer/`: `footer`, `footer-columns`
  - `girder/page/`: `girder/content`, `page-title`, `girder/title-image`, `breadcrumb`, `page-body`, `page-main-text`, `prev-next`
  - `girder/sidebar/`: `with-sidebar`, `sidebar-block`, `girder/has-sidebar`
  - `girder/blocks/`: `block`, `blocks`, `girder/block-types`, `card`, `buttons`, `download-box`, `file-info`
  - `girder/blocks/types/`: the block types, from `block/`
  - `girder/chart/`: `chart`, and the chart kinds, from `chart/`
  - `girder/blog/`: `blog-pager`, `blog-posts`, `blog-section`, `pagination`, `post-body`, `post-card`, `post-meta`, `post-terms`
  - `girder/projects/`: `project-categories`, `project-image`
  - `girder/gallery/`: `gallery-grid`, `girder/lightbox`
  - `girder/contact/`: `contact-details`, `girder/phone`
  - `girder/search/`: `search-form`, `search-index`
- The README is now an overview: the features, requirements, quick start and a list of the documentation, whose reference parts moved to their own pages in `docs/`: [Site settings](docs/settings.md), [Page front matter](docs/pages.md), [Blocks and shortcodes](docs/blocks.md), [Charts](docs/charts.md), [Projects](docs/projects.md), [Blog and search](docs/blog.md), [Customizing](docs/customizing.md) and [Working on the theme](docs/development.md). The text is the same; links to a README section (`README.md#blocks`) now land at the top of the README.
- Requirements: Hugo 0.166.0 or later. The README and `theme.toml` said 0.146.0, but since 0.6.0 the theme has used template features older Hugo versions don't have (`hugo.Sites`, and since 0.8.0 a `return` inside an `if`), so they couldn't build it. The module's `hugoVersion` says 0.166.0 too, so an older Hugo now warns that the theme isn't compatible with it before the template error.
- `theme.toml`: the description, tags and features list cover what the theme does now (blocks, sidebars, projects, the blog, search, charts, dark mode, several languages), and new screenshots of the demo's home page in `images/`.

## [0.12.0] - 2026-12-24

- Contact page: its phone numbers are `tel:` links, so a phone can call them with a tap, as they already were in the footer and the sidebar. A fax number (`icon = "fax"`) is plain text everywhere now, the footer and sidebar too, since nobody can call it. Both places write a number the same way (`girder/phone.html`).
- Printing: the carousel's arrows and pause button, the map's zoom buttons, the top bar's links and language links, and the project filter's buttons are left off the page. The print stylesheet hid the carousel's controls under a class name it no longer has, so they printed.
- `justify`, `blocks` and `sidebar` (with `sidebar_blocks`) now work on a page of any layout: gallery, contact, projects, project, blog, search, and the categories and tags pages, which left out some or all of them before. **A site that sets them in a `cascade` sees them on more pages**: a sidebar in the home page's `cascade`, say, now also shows on the contact, search, gallery and project pages and on every category and tag page. To keep a page out, set `sidebar: false` (new), `blocks: []` or `justify: false` on it, or limit the cascade with Hugo's `target`. Beside a sidebar, the contact page's details fill the column instead of their centered one. Every layout draws its body through one new partial, `girder/content.html`, and keeps its own part in the layout file. A site that sets none of these, on a page or in a cascade, sees no change.
- `sidebar: false` turns off the sidebar a section's `cascade` gives a page; it stopped the build before.

## [0.11.0] - 2026-12-24

- Contact page: its heading, when `[params.contact]` has no `heading`, is now the `contact_heading` text ("Contact us"), so a site can change or translate it like the theme's other texts.
- Stylesheets: the optional parts' rules are now beside the part they style: the top bar, info boxes, sticky menu and menu bar color at the end of `_header.scss`, the footer's columns and credit in `_footer.scss`, a slide's text and buttons in `_carousel.scss`; `_layout.scss` is now `_title-band.scss`, `_sidebar.scss`, `_page-box.scss` and `_blank.scss`; the shortcodes' rules are in `_shortcodes.scss`, and the bands' shared functions and mixins in `_bands.scss`. `_options.scss` and `_layout.scss` are gone: a site that kept its own copy of either should move its changes to `_custom.scss`. Screen widths and a few repeated colors are variables in `_variables.scss` (`$breakpoint-phone`, `$breakpoint-tablet`, `$breakpoint-wide`, `$color-ink-dark`, `$color-on-dark-muted`, `$color-on-dark-hover`). Pages look the same.
- Faster builds on big sites: the check for which optional parts a site uses (so the stylesheet only carries their rules) looks through the pages once, and asks Hugo which shortcodes a page uses instead of searching every page's text joined into one. A site of 2,000 posts builds in 0.9 s instead of 4 s.
- A site without a blog no longer gets the blog's styles just because Hugo makes its empty categories and tags pages.
- A multilingual site gets one copy of each script that has no texts (the menu, the sticky menu, the map, the countdown) instead of one per language.
- Slides with `text` or `buttons` on a home page in any language, not only the first one built, bring their styles.
- Templates: code that several templates repeated is now in shared partials under `layouts/_partials/girder/` (`script-tag.html`, `lightbox.html`, `logo.html`, `resource.html`, `title-image.html`, `is-external.html`), a folder of their own so that a site's own partial with a common name doesn't replace one; `prev-next.html` finds the neighbors itself, and `icon.html` takes its built-in icons from the Bootstrap Icons set instead of its own copies of them. The pages come out the same. `search-page.html` is now `girder/layout-page.html`, which finds the first page with any layout; a site that overrides `search-page.html` should move its copy.

## [0.10.1] - 2026-12-24

- Menu: the bar of the primary color over a menu item with a submenu now stays, and the item's text stays dark, while the pointer or the keyboard focus is in its submenu. They went away as soon as the pointer left the item's own link.
- Search: Arabic and Hebrew words match with or without their vowel marks (and Arabic's stretching line), and the results now mark the words found where the text has accents or marks the search left out (`cafe` marks `café`).
- Demo: an Arabic search page.
- Docs: [Coming from WordPress](docs/coming-from-wordpress.md), a guide to moving a site from a WordPress theme: exporting and converting the content, images, menus, keeping old addresses, and each theme option, widget and page template with its Girder setting.

## [0.10.0] - 2026-12-24

- Fonts: `[params.fonts]` `heading` and `body` replace the font stacks, `system = true` uses the device's fonts, and `[[params.fonts.files]]` serves a site's own font files (with `preload`). Montserrat and Source Sans Pro are only loaded while a stack still uses them.
- Languages: a site with more than one language gets links to the others in the top bar (`language_switcher = false` leaves them out) and `hreflang` links on translated pages.
- Right-to-left languages (`direction = "rtl"`): `<html dir="rtl">` and a mirrored layout, including the menu, sidebar, breadcrumb, carousel and contact details. A site with only left-to-right languages gets the same stylesheet as before.
- Demo: an Arabic version of four pages, with the theme's texts in Arabic.

## [0.9.0] - 2026-12-24

- Blog: `layout: blog` on a section shows its posts, newest first, as cards a page at a time (`pager_size`), with a feed link when the section has an RSS output; `layout: post` shows a post's date, `author`, reading time (`reading_time: true`), categories, `image`, text, tags, and its previous and next posts. With taxonomies on, categories and tags link to their own pages, which list their posts.
- Search: a page with `layout: search` searches an index of the site's pages built with it, by a script, without a server or outside service; the 404 page gets a search box that sends to it.
- Sidebar blocks `recent_posts`, `terms` (a taxonomy's terms) and `search`.
- Demo: a News blog with five posts, category and tag pages, and a Search page.

## [0.8.0] - 2026-12-24

- Projects: `layout: projects` on a section shows its pages as a grid of cards (picture, title, categories, description) with buttons that show one category at a time (`filter: false` leaves them out); `layout: project` shows a project's text beside its `details` (rows with a label, a value and an icon, after its `category`), the photos in its bundle with the photo viewer, and links to the previous and next projects.
- Demo: the Projects page becomes a projects section of four project bundles, and Elements gains a Gallery page for `layout: gallery`.

## [0.7.0] - 2026-12-24

- Title band: `title_band` (site-wide, or per page) `small` for a shorter band or `none` for no band (the title then opens the content); `title_image`, a photo behind the band, darkened so the title reads on it; and `subtitle`, a line under the title.
- Sidebars: `sidebar` (`left` or `right`) puts a column beside a page's text on desktop, and below it on smaller screens. `sidebar_blocks` fills it: `section_nav` (the section's pages, the current one marked), `text`, `links`, `download` and `contact`. A section's `cascade` gives all its pages the same sidebar.
- `[params] width = "wide"`: the page as wide as the window, instead of a box; `background`: `none` for a plain background, or a picture under `assets/`, instead of the pattern.
- `layout: blank`: a page on its own, without the header, menu and footer, for a "coming soon" or campaign page, on a photo if it has a `title_image`; `countdown` adds the days, hours, minutes and seconds left to a date.
- Fixed: the README's settings table was split in two, so its last rows showed as plain text.

## [0.6.0] - 2026-12-24

- Every text the theme prints is in `i18n/en.yaml`, so a site can change any of them, or translate the theme, with its own `i18n/<language>.yaml`; the scripts' texts too (the slides' pause button, the color-scheme button, the photo viewer). A multilingual site gets each script once per language. English output doesn't change.
- Icons: wherever a setting takes an `icon` (social links, contact phones), any of the 2,078 Bootstrap Icons by name, or the site's own SVG file under `assets/`. Only the icons a page uses are in it. An unknown name now warns and draws nothing; a missing file stops the build.
- `[params.share]`: Open Graph and X card tags for the preview a shared page gets, with a picture cropped to 1200 x 630 (the page's `share_image`, its `image` or first slide, or the site's `image`). Off unless `enabled = true`.
- Hooks: `layouts/_partials/hooks/head-end.html` and `body-end.html` in a site add its own HTML at the end of every page's `<head>` and `<body>` (analytics, a script), without copying `baseof.html`.
- `[params.topbar]`: a bar above the logo with a line of text and the links of a `topbar` menu.
- `[[params.header_info]]`: boxes beside the logo, each an icon, a title, a line of text and an optional link (a phone number, opening hours, the address).
- `sticky_nav = true`: the menu bar stays at the top of the window as the page scrolls, at desktop widths. A small script sets it up; without scripts the header scrolls away as before. The sides of the menu bar are filled only while it's held at the top, so at rest the hero and the title band still tuck up under the bar.
- `[params.footer]`: 1 to 4 `columns` above the copyright bar, each with a heading and any of a Markdown text, a menu's links, the contact details and the social links; and `credit`, a second line of text in the copyright bar.
- `[params.colors]` / `[params.colors_dark]`: `topbar`, `nav` and `footer` colors, each with a `*_text`. The text defaults to white or near-black, whichever reads better; a text color under 4.5:1 on its band stops the build.
- `blocks` on any page: a list of parts drawn in order after the text, each a `type`: `text`, `features` (icon boxes), `testimonials` (quotes with an optional star rating), `cta` (a call to action with buttons), `download` (a file with its type and size), `featured_pages` (other pages as cards), and the home page's `tagline`, `cards`, `banner` and `logos`. On the home page, `blocks` replaces the fixed order of those keys, and a `content` block places the page's own content. A block with an `id` goes in the text with `{{< block "id" >}}`. The build fails on a block it can't draw.
- Shortcodes: `button`, `icon` (sized to the text) and `download`.
- Slides: each can have `text` and `buttons` under its heading; `slides_autoplay: false` starts the carousel paused.
- The stylesheet carries the rules for these parts only when the site uses them.
- Fixed: a home page without `slides` failed the build.
- Fixed: a page that opens with text beside a photo (`image`) started 30px below the breadcrumb bar, where other pages start 60px below; it now starts 60px below too.

## [0.5.0] - 2026-12-23

- Charts: two new types. `line` draws the items in order (e.g. years), one series with the value at each point, or several (`series`) with a legend, a scale of round steps and grid lines. `stacked` draws a bar per item cut into its series (2 to 6), as long as its total or, with `percent`, full width.
- Charts: `data_file` reads the data from a CSV, JSON or YAML file beside the page or under `assets/`, instead of front matter; a CSV's header names the series.
- Charts: `highlight` on a bar or column chart draws the named items in the palette's first color and the rest grey.
- Charts: values get thousands separators in the site's language; `decimals` sets how many decimals print (default: as many as the data has), and `prefix` goes before each value (`$`), as `unit` goes after.
- Charts: `table: none` (for one chart, or for the site in `[params.charts]`) now leaves out the table only where the chart shows every value. Stacked charts, line charts with several series, and one-series lines too crowded to print every value keep a closed table, so no value is shown only to screen readers.
- Charts: `pie` and `donut`, one whole cut into 2 to 6 flat slices with a legend of every value beside it. A pie prints each value on its slice where there's room; a donut can show `center` (a figure) and `center_label` in its middle.
- The demo's Charts page shows every type, a highlight, a pie, a donut and two charts read from CSV files.

## [0.4.0] - 2026-12-23

- Charts: `charts` in a page's front matter draws bar, column and split (one whole cut into parts) charts when the site is built, as HTML text with a small SVG per mark: no JavaScript, no images to redraw when the numbers change. Every value is printed; screen readers hear the title and all the values; the numbers are also in a table under a "Data" toggle, closed by default; `table: open` shows it open and `table: none` leaves it out (per chart, or for the site in `[params.charts]`). Colors follow the color scheme: shades of the primary color by default, a categorical palette, or the site's own (`[params.charts]`), with the build checking their contrast. The `chart` shortcode places one in the text. The demo has a Charts page, under Elements.

## [0.3.3] - 2026-12-23

- Fixed: the map's credit links ("Leaflet", "OpenStreetMap", on the live map and on its snapshot) are underlined, so they don't stand out by color alone (WCAG 1.4.1).
- `links_heading: ""` leaves out the heading over a page's front-matter `links`, for a page that's only a list of links; those links get the list's spacing (at least 24 px tall, WCAG 2.5.8), which links in a Markdown list don't.

## [0.3.2] - 2026-12-23

- Fixed: the gallery's lightbox for screen readers. The viewer is now a named, modal dialog ("Photo viewer"); captions are plain text instead of `h4` headings (slides not loaded yet had empty ones); and the full-size photo gets the same alt text as its thumbnail (`data-alt`), instead of an empty alt plus a label, which axe reported as a conflict. Nothing changes on screen.

## [0.3.1] - 2026-12-23

- Fixed: the background patterns (the page's backdrop and the title band) are PNG tiles now, not SVG. WebKit (Safari) redraws an SVG tile for every copy of it: with several pages busy at once it could stop drawing the page altogether. The look doesn't change (light: same pixels; dark: within 1 of 255 per channel), except that over a site's own light `surface` the title band's lines are now a shade of that color, not a fixed grey. `scripts/make-patterns.mjs` makes the tiles, and `npm run check` fails if `_colors.scss` doesn't hold them.

## [0.3.0] - 2026-12-23

- `gallery_rows` and `gallery_height` on a gallery page: the photos in rows that fill the width (`[4, 3]`: four, then threes), each `gallery_height` px tall (default 400), instead of square thumbnails four to a row.
- Fixed: the theme now works as a Hugo Module. Go leaves every `vendor/` folder out of a module's download, so the fonts, GLightbox and Leaflet were missing and the build failed. They now live in `assets/third-party/` and `static/third-party/`, mounted at `vendor/` as before, so URLs, templates and a site's own overrides under `vendor/` don't change. `npm run check` now fails on any tracked file a module download would leave out.
- Fixed: links to other sites given in front matter (slides, buttons, `featured`, cards, `logos`, `links`, `logo_link`) now open in a new tab and say so to screen readers, as Markdown and menu links already did. Before, they opened in the same tab, unannounced. The new `anchor.html` partial renders them.

## [0.2.0] - 2026-12-22

- `color_scheme` setting: `auto` (the default) follows the visitor's device, `light` or `dark` keeps the site in that scheme for everyone, with no header button. `color_scheme_toggle = false` drops the button from `auto`. A dark-only site was not possible before.
- With the button turned off, the color-scheme script isn't loaded, so a visitor's earlier pick no longer overrides their device.
- Deprecated: `dark_mode` and `dark_mode_toggle` still work when `color_scheme` isn't set (`dark_mode = false` is `color_scheme = "light"`), with a build warning.
- US spelling throughout: the color-scheme button's label and status now read "Color scheme: …", and the docs, comments and demo config say "color".

## [0.1.0] - 2026-11-25

- First version: boxed layout, hero carousel, three-level navigation, page, section, gallery and contact layouts, dark mode (automatic, with a light/dark/automatic button, and an optional dark-scheme logo and featured image), demo site published to GitHub Pages.

[Unreleased]: https://github.com/hubertbanas/hugo-theme-girder/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.15.2...v1.0.0
[0.15.2]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.15.1...v0.15.2
[0.15.1]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.15.0...v0.15.1
[0.15.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.10.1...v0.11.0
[0.10.1]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.3.3...v0.4.0
[0.3.3]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.3.2...v0.3.3
[0.3.2]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/hubertbanas/hugo-theme-girder/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/hubertbanas/hugo-theme-girder/releases/tag/v0.1.0
