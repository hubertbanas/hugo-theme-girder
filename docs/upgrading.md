# Upgrading

What to change in a site when it moves to a newer Girder. The [changelog](../CHANGELOG.md) has everything that changed in each release; this page has the steps for what a site must act on.

## What stays the same

From 1.0, the version number says what a release can change ([Semantic Versioning](https://semver.org/)). Within 1.x, these keep working as documented:

- the settings, menus and front matter in these docs
- the block types and their keys, and the shortcodes
- the two [hook partials](customizing.md), `hooks/head-end.html` and `hooks/body-end.html`
- the text keys in `i18n/en.yaml`; new ones are added in English
- the `dark` mixin, and the color and font variables [listed for your own styles](customizing.md), in your `assets/scss/_custom.scss`
- the class `navbar__item--active`, on the main menu's entry for the current page or its section, for your own styles

These can change in any release, with a note in the changelog:

- the partials under `layouts/_partials/girder/`, and the layouts' own markup
- the other variables and mixins in the theme's stylesheets
- the other CSS class names, spacing and other details of the look
- the oldest Hugo version the theme supports, in a minor release

So a site that copies a template to change it, or styles the theme's classes, should check them after each update. Pin the theme to a version, and read the changelog before moving it.

## To 1.0

1. Update to 0.15 first, and build the site: it warns about each setting below that the site still uses.
2. Move those settings, and build again until there are no warnings.
3. Update to 1.0. It stops the build if one is left, so nothing changes without a word.

### `dark_mode` and `dark_mode_toggle`

Deprecated since 0.2. In `[params]`:

| Before                     | After                                |
| -------------------------- | ------------------------------------ |
| `dark_mode = false`        | `color_scheme = "light"`             |
| `dark_mode = true`         | `color_scheme = "auto"`, the default |
| `dark_mode_toggle = false` | `color_scheme_toggle = false`        |

### The home page's old keys

Deprecated in 0.15, and gone in 1.0: `tagline`, `buttons`, `featured`, `cards`, `banner` and `logos` at the top level of the home page's front matter. The same parts are [blocks](blocks.md), which can go in any order and beside the other blocks. The build warns while a home page still has an old key. A home page with `blocks` already ignores the old keys.

Move each one under `blocks`, in the order they were drawn:

```yaml
# Before
tagline: We build things.
buttons:
  - { label: CONTACT US, link: /contact/ }
featured:
  heading: Our lab
  image: images/lab.jpg
cards:
  - { title: Design, text: What we draw., link: /design/ }
banner: Since 1994.
logos:
  - { name: A client, image: images/client.png }
```

```yaml
# After
blocks:
  - type: tagline
    text: We build things.
    buttons:
      - { label: CONTACT US, link: /contact/ }
  - type: cards
    featured:
      heading: Our lab
      image: images/lab.jpg
    cards:
      - { title: Design, text: What we draw., link: /design/ }
  - type: banner
    text: Since 1994.
  - type: logos
    logos:
      - { name: A client, image: images/client.png }
```

`tagline` and `banner` become `text`; the rest keep their names. `slides` stays where it is. A home page with these four parts, in this order, looks the same after the move.
