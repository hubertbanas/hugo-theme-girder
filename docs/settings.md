# Site settings

Girder's settings for the whole site, and its menus. All of them are optional, and go under `[params]` in your `hugo.toml`; [the demo's config](../exampleSite/hugo.toml) shows nearly every one in place, with comments. A page can replace some of them in its [front matter](pages.md).

- [The site and its logo](#the-site-and-its-logo)
- [Light and dark](#light-and-dark)
- [Colors](#colors)
- [Fonts](#fonts)
- [Page layout](#page-layout)
- [Header](#header)
- [Footer](#footer)
- [Contact details and the map](#contact-details-and-the-map)
- [Charts](#charts)
- [Sharing](#sharing)
- [Menus](#menus)

In TOML, a plain setting (`logo = …`) has to come before the first `[params.…]` table, or it lands in that table.

## The site and its logo

| Setting                       | What it does                                                          |
| ----------------------------- | --------------------------------------------------------------------- |
| `description`                 | The default meta description, for pages without their own             |
| `logo`                        | The logo, a file under `assets/`; without one, the site's title shows |
| `logo_width`, `logo_height`   | Its size in px. An SVG needs both; a photo or PNG only the width      |
| `logo_dark`                   | Another logo for the dark scheme                                      |
| `show_title`                  | `true`: the site's title beside the logo                              |
| `favicon`, `apple_touch_icon` | Icon files under `static/`                                            |

## Light and dark

| Setting               | What it does                                                                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `color_scheme`        | `auto` (default): follows the visitor's device. `light` or `dark`: always that scheme, for everyone                                          |
| `color_scheme_toggle` | With `auto`, a header button to pick automatic, light or dark, shown by default. `false` leaves it out, and the site just follows the device |

Printing always uses the light colors.

## Colors

`[params.colors]` for the light scheme, and `[params.colors_dark]` for the dark one, with the same keys:

| Key                                      | Colors                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------ |
| `primary`                                | The background of buttons, submenus, banners and the copyright bar, under white text |
| `primary_dark`                           | The same under the pointer                                                           |
| `link`                                   | Links; `auto` (default) is the primary color, lightened in the dark scheme           |
| `text`, `muted`                          | Headings, and the body text                                                          |
| `background`, `surface`                  | The page, and the title band and code                                                |
| `dark`                                   | The band under the hero on phones, and the default of the three bands below          |
| `topbar`, `nav`, `footer`                | The top bar, the menu bar (at desktop widths) and the footer's columns               |
| `topbar_text`, `nav_text`, `footer_text` | Their text: by default white or near-black, whichever reads better                   |

The dark scheme's `primary`, `primary_dark` and bands follow the light ones unless set. A band's text color under 4.5:1 on its band stops the build; check your other colors yourself ([Customizing](customizing.md)).

```toml
[params.colors]
  primary = "#2f6b3a"
  primary_dark = "#265830"
```

## Fonts

`[params.fonts]` replaces the bundled Montserrat (headings) and Source Sans Pro (text), which are only loaded while they're used:

| Key               | What it does                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `heading`, `body` | A CSS font stack for each                                                                    |
| `system`          | `true`: the device's own fonts, with nothing to download, for whichever of the two isn't set |
| `files`           | Your own font files, a `[[params.fonts.files]]` for each                                     |

Each file has:

| Key             | What it is                                                   |
| --------------- | ------------------------------------------------------------ |
| `family`        | The name the stack uses                                      |
| `file`          | A `.woff2`, `.woff`, `.ttf` or `.otf` under `assets/`        |
| `weight`        | `400` (default), or a range for a variable font: `"100 900"` |
| `style`         | `normal` (default) or `italic`                               |
| `unicode_range` | Only for these characters, as the CSS property               |
| `preload`       | `true` for the one or two files every page uses              |

```toml
[params.fonts]
  heading = "Inter, Helvetica, Arial, sans-serif"
  [[params.fonts.files]]
    family = "Inter"
    file = "fonts/inter.woff2"
    weight = "100 900"
    preload = true
```

## Page layout

| Setting                     | What it does                                                                                                                                             |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `width`                     | `boxed` (default): the page is a box on a background. `wide`: as wide as the window                                                                      |
| `background`                | Behind the box: `pattern` (default, thin lines), `none` (plain), or a picture under `assets/`                                                            |
| `title_band`                | `normal` (default); `small`, a shorter band with a smaller title; or `none`, where the title opens the content, under the breadcrumbs. A page's own wins |
| `title_image`               | A photo behind every title band, under `assets/`, darkened so the title reads on it. A page's own wins; `title_image: ""` turns it off there             |
| `hero_width`, `hero_height` | The shape every hero photo is cropped to (default 1920 x 580)                                                                                            |

## Header

| Setting                  | What it does                                                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sticky_nav`             | `true`: the menu bar stays at the top of the window as the page scrolls (desktop widths, with scripts on)                                                  |
| `[[params.social]]`      | Links to your profiles: `name`, `url`, and `icon`, any [icon](customizing.md#icons) (default: the name, so `LinkedIn`, `GitHub` or `X` need none)          |
| `[[params.header_info]]` | Boxes beside the logo, such as a phone number or opening hours: `icon`, `title`, `text`, and an optional `link` (a page, `https://…`, `tel:…`, `mailto:…`) |
| `[params.topbar]`        | A bar above the logo: `text` (one line, Markdown), and the links of the `topbar` menu. It shows when either is set                                         |
| `language_switcher`      | On a site with several [languages](customizing.md#languages): `false` leaves out the links to the others in the top bar                                    |

```toml
[[params.social]]
  name = "LinkedIn"
  url = "https://www.linkedin.com/company/example"

[[params.header_info]]
  icon = "telephone"
  title = "555 0100"
  text = "Monday to Friday"
  link = "tel:5550100"
```

## Footer

| Setting                     | What it does                                                              |
| --------------------------- | ------------------------------------------------------------------------- |
| `copyright`                 | The copyright bar's text, Markdown; `{year}` becomes the current year     |
| `[params.footer]` `credit`  | A second line in that bar, Markdown                                       |
| `[[params.footer.columns]]` | 1 to 4 columns above the bar, each a `heading` and any of the parts below |

A column's parts, shown in this order: `text` (Markdown); `menu`, a menu's name, for its links; `contact = true`, the contact details; `social = true`, the social links with their names.

```toml
[params.footer]
  credit = "Built with [Hugo](https://gohugo.io/)"
  [[params.footer.columns]]
    heading = "Services"
    menu = "services"
  [[params.footer.columns]]
    heading = "Contact"
    contact = true
```

## Contact details and the map

`[params.contact]` is used by the contact page (`layout: contact`), the footer's columns and the sidebar:

| Key                | What it is                                                                                                                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `heading`, `title` | The contact page's heading, and a name above the address                                                                                                                                                                     |
| `address`, `hours` | Lists of lines                                                                                                                                                                                                               |
| `email`            | An address, linked                                                                                                                                                                                                           |
| `phones`           | A `[[params.contact.phones]]` for each: `label`, `number`, and `icon` (`phone`, the default, `fax`, or any [icon](customizing.md#icons)). Each number is a `tel:` link, with its extension (`555 0100 ext. 2`), except a fax |

`[params.map]` puts a map on the contact page, from OpenStreetMap, with no key or account:

| Key                    | What it does                                                       |
| ---------------------- | ------------------------------------------------------------------ |
| `lat`, `lng`, `zoom`   | The place, and how close (default 15)                              |
| `title`, `label`       | The marker's name, and the map's name for screen readers           |
| `pin`                  | Your own marker, a picture under `assets/`; an SVG shows 41px tall |
| `snapshot`             | A picture of the map under `assets/`, shown until the map loads    |
| `tiles`, `attribution` | Another tile server, and its credit                                |

```toml
[params.contact]
  address = ["Example Co.", "123 Example Street"]
  email = "hello@example.com"
  [[params.contact.phones]]
    label = "Phone"
    number = "555 0100"

[params.map]
  lat = 51.47788
  lng = -0.00147
```

OpenStreetMap's tiles need the page to send a `Referer` header, so don't serve the site with `Referrer-Policy: no-referrer`.

## Charts

`[params.charts]` has the defaults for every [chart](charts.md):

| Key                     | What it does                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `palette`               | `primary` (default), shades of the primary color, for parts in an order; `categorical`, six distinct hues, for parts with none; or `custom` |
| `colors`, `colors_dark` | The custom palette's colors, up to six for each scheme                                                                                      |
| `table`                 | The table of values under a chart: `closed` (default), `open` or `none`                                                                     |
| `data_label`            | The text that opens the table (default "Data")                                                                                              |

## Sharing

`[params.share]` adds the tags (Open Graph and X cards) for the preview a page gets on social sites and in chat apps:

| Key       | What it does                                       |
| --------- | -------------------------------------------------- |
| `enabled` | `true` turns them on                               |
| `image`   | The picture for pages without one, under `assets/` |
| `x`       | The site's X account (`@name`)                     |

A page's own picture is its `share_image`, else its `image`, else its first slide's, cropped to 1200 x 630.

## Menus

`main` is the navigation, up to three levels with `parent`; `topbar` the top bar's links; `footer` the links in the copyright bar. Any other menu can fill a footer column. Use `pageRef`, not `url`, for your own pages, so the links work under a sub-path. An entry with neither is a heading for the entries under it, and isn't a link. The build warns when a `pageRef`'s page isn't there:

```toml
[[menus.main]]
  identifier = "about"
  name = "About"
  pageRef = "/about"
  weight = 10
[[menus.main]]
  name = "History"
  pageRef = "/about/history"
  parent = "about"
```
