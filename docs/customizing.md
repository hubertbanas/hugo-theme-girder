# Customizing

Colors, your own CSS and templates, texts and translations, more than one language, and icons.

- **Colors:** `[params.colors]` and `[params.colors_dark]`. Check the contrast of your own colors in both schemes: text and links at least 4.5:1 on their background, white text on `primary` too.
- **Your own CSS:** create `assets/scss/_custom.scss` in your site. It's loaded last, and `@use 'variables' as *;` gives you the theme's colors (CSS custom properties, so they follow the scheme) and fonts, and `@include dark { … }` inside a rule styles it for the dark scheme only. These variables are meant for your styles, and keep their names and meaning:
  - `$color-primary`, `$color-primary-dark`, `$color-link`, `$color-text`, `$color-muted`, `$color-background`, `$color-surface` and `$color-dark`: the [colors you can set](settings.md#colors)
  - `$color-link-hover`, a link under the pointer, and `$color-border`, thin lines
  - `$font-heading` and `$font-body`

  The others in the theme's `_variables.scss` are its own, and may change in any release.

- **Templates:** copy any file from the theme's `layouts/` into your site's `layouts/` at the same path and change it there. The theme's partials are all under `layouts/_partials/girder/`, in folders by what they draw (`header/`, `page/`, `blocks/`, `blog/`, `helpers/` and so on), so a partial of your site's with a common name (`logo.html`, `header.html`) can't replace one by accident. To change one on purpose, copy it to the same path under `girder/`; but its name, its parameters and the partials it calls may change from one release to the next, so check your copy against the theme's when you update. The hooks below are the parts meant for your own HTML, and stay where they are.
- **Your own HTML in every page:** `layouts/_partials/hooks/head-end.html` in your site goes at the end of `<head>` (analytics, verification tags), `layouts/_partials/hooks/body-end.html` at the end of `<body>` (a script, a chat widget). The theme's copies are empty.
- **Texts and translations:** every text the theme prints (the MENU button, the skip link, screen-reader labels, the 404 page, "Quick facts", the charts' "Data") is in [`i18n/en.yaml`](../i18n/en.yaml). To change one, or to translate the theme, put the same keys in your site's `i18n/<language>.yaml` (`i18n/en.yaml`, `i18n/de.yaml`): yours win, and a key you leave out stays in English.
- **The language of a site in one language:** `defaultContentLanguage = "de"` picks the texts (`i18n/de.yaml`), and `locale = "de-DE"` is what the pages say they're in, for screen readers and search engines (without it, the language's code).

## Languages

A site in more than one language ([Hugo's multilingual mode](https://gohugo.io/content-management/multilingual/): `[languages.<code>]` in the config, each with its own `params`, `menus` and pages) gets:

- Links to the other languages in the top bar (each to this page's translation, else that language's home page; the current one marked), unless `language_switcher = false`. Each language is named by its `label`.
- `<link rel="alternate" hreflang>` on translated pages, for search engines.
- Right to left, for a language with `direction = "rtl"`: `<html dir="rtl">`, and the layout mirrored: the menu, the logo and the boxes beside it, the sidebar (its `left` and `right` become the start and end sides), the breadcrumb's arrows, the carousel's arrows and the way its slides move. Phone numbers in the contact details stay left to right. In your own text, put a number between the Unicode marks `\u2066` and `\u2069` so it isn't reordered. The bundled fonts have no Arabic or Hebrew letters; browsers use a system font for them, or add one with `[params.fonts]`.

The theme's texts come in English; give each other language its own `i18n/<code>.yaml`. The demo has [an Arabic version](../exampleSite/i18n/ar.yaml) of the home, About, Values, Contact and Search pages (`*.ar.md`, and `[languages.ar]` in [its config](../exampleSite/hugo.toml)).

## Icons

Wherever a setting takes an `icon`, it can be:

- any of the 2,000 [Bootstrap Icons](https://icons.getbootstrap.com/) by name (`telephone`, `geo-alt`, `envelope-at`, `whatsapp`, `bluesky`). The theme carries the whole set, but pages carry only the icons they use, drawn inline in the text color.
- your own SVG file under `assets/`, by path (`images/icons/crane.svg`). Draw it in `currentColor` to follow the text color. Its width, height and class are dropped, so it's sized like the theme's icons.

An unknown name prints a build warning and no icon; a missing file stops the build.
