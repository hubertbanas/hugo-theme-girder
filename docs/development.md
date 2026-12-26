# Working on the theme

For working on Girder itself: the demo site, the checks CI runs, and publishing the demo.

The demo site in `exampleSite/` uses the theme from the repo itself. With [Docker](https://docs.docker.com/get-docker/) and its Compose plugin, nothing else is needed:

```bash
./site.sh start     # preview at http://localhost:1313, live reload
./site.sh stop
./site.sh build     # production build into exampleSite/public/
./site.sh build-minimal # the test site, with no settings, into tests/minimal/public/
./site.sh build-cases # the test site for single cases, into tests/cases/public/, and its checks (needs Node 22+)
./site.sh build-min # the demo and test site built with the oldest Hugo the theme supports
./site.sh compare   # how the demo built from your working tree differs from main's
./site.sh test      # browser and accessibility tests on the demo's last build (needs Node 22+)
./site.sh check     # what CI runs (needs Node 22+): format, lint, spelling, private terms, builds, build checks, browser tests, minimum Hugo
```

Another port: `PORT=1314 ./site.sh start`, or `PORT=1314` in a `.env` file. Without Docker, with Hugo and Dart Sass installed: `hugo server --source exampleSite --themesDir ../..` from the repo root (the clone's folder must be called `hugo-theme-girder`).

The oldest Hugo the theme supports is stated in three places, `hugo.toml`'s `[module.hugoVersion] min`, `theme.toml`'s `min_version` and the README's Requirements, and `npm run check` fails unless they agree. `./site.sh build-min` builds the demo and the test site with Hugo's image for that version, and fails on any error or warning: raise the minimum, in all three, when the theme starts using something newer.

The build check (`npm run check:build`) builds under a sub-path (`https://example.org/hugo-theme-girder/` by default) and fails on any link, image, script or stylesheet that would break there, and on anything [Hugo's site audit](https://gohugo.io/troubleshooting/audit/) looks for, such as an address the templates refused to write (`#ZgotmplZ`).

The demo turns on nearly every optional part of the theme. The test site in `tests/minimal/` sets none of the theme's settings, so it's the build with them all off: `./site.sh build-minimal` fails on any warning, and CI checks its build as it does the demo's (`SITE_DIR=tests/minimal npm run check:build`).

`tests/cases/` is a third site, in two languages with their own colors and fonts, for single cases that the demo doesn't have: links and images to files of a page's bundle, or large numbers in a chart's data. `./site.sh build-cases` builds it, and `scripts/check-cases.mjs` checks what each came out as. A fixed template bug gets a case there.

## Browser tests

`tests/browser/` opens the demo's build in Chromium, at a desktop and a phone size, with [Playwright](https://playwright.dev/):

- `scripts.spec.mjs`: what each script does (menu, carousel, color scheme button, search, project buttons, photo viewer, map, countdown), and that no page is wider than the window.
- `accessibility.spec.mjs`: [axe](https://github.com/dequelabs/axe-core)'s WCAG 2.2 A and AA rules on a page of each kind, in the light and dark schemes. It catches contrast, names and structure, not everything: a new part still needs trying with the keyboard and a screen reader.

An error in a page's scripts, or a file a page can't load, fails any of them. Nothing is fetched from other sites. They run on the last build, so build first:

```bash
./site.sh build && ./site.sh test
./site.sh test -g carousel   # only the tests with this in their name
```

They follow the demo's content, so renaming a page or menu entry there can mean changing a test. A new script, or a new kind of page, gets a test here.

## Seeing what a change does to the pages

`./site.sh compare` builds the demo twice, from `main` and from your working tree (uncommitted changes included), the way `./site.sh build` does, and shows what differs: the files added or removed, and a diff of each changed page, stylesheet or script. `./site.sh compare v0.13.0` compares with another commit, branch or tag. For a change meant to leave the pages as they are, such as moving code into a partial, "The builds are the same" is the check; for one meant to change them, the diff is what to review. Hashes in file names and `integrity` values are masked, so a changed stylesheet shows as one changed file rather than a change to every page, and minified files are split into lines first.

A site that uses the theme can be checked the same way with `scripts/compare-builds.mjs`, which compares any two builds:

1. Build the site with the theme release it uses, and keep a copy of its `public/` (say in `/tmp/before`).
2. Build it again with your Girder checkout: as a Hugo Module, with `HUGO_MODULE_REPLACEMENTS="github.com/hubertbanas/hugo-theme-girder -> /path/to/hugo-theme-girder"`; as a theme in `themes/`, with that folder pointing at the checkout.
3. `node scripts/compare-builds.mjs /tmp/before /path/to/site/public` (from this repo): it exits 0 when the two are the same, 1 when they differ.

## Vendored libraries

Leaflet, GLightbox and Bootstrap Icons are copied into `assets/third-party/` (and their licenses into `static/third-party/`), so a site needs no npm and loads nothing from other hosts. `assets/third-party/versions.json` lists, for each, its version, its npm package, every file it has here with the file in the release it's copied from (`files`), and the places that state the version (`mentions`). Renovate watches it: a new release gets its own pull request that changes the version there and nothing else. Two checks then fail on it until the update is done, so it can't be merged half done:

- `npm run check:third-party` (part of `npm run check`): every file in the library's folders is in `files`, and every place in `mentions` states the version.
- `npm run check:vendored` (CI and `./site.sh check` run it; it needs the network): the same, then it downloads each release from the npm registry, checks it against the registry's integrity hash, and fails unless every file in `files` is the release's file, byte for byte. A file that wasn't replaced fails, even one that doesn't state its version, such as Bootstrap Icons' sprite. When a release didn't change a file (Bootstrap Icons 1.13.2's sprite is 1.13.1's), there's nothing to replace and it passes.

To update one:

1. Copy each file in its `files` from the new release (`npm pack <package>@<version>` downloads it; its files are under `package/`). If the release adds, moves or drops a file the theme uses, change `files` to match.
2. Update each place in its `mentions` (the library's row in `CREDITS.md`, a comment in a template), and anything else the release notes call for, such as a renamed option or a changed icon.
3. `./site.sh check`, and try the part that uses it in the preview: the contact page's map, the gallery's photo viewer, or the icons.

The fonts aren't watched: they rarely change.

## Keeping private data out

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
