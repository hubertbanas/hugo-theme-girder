# Working on the theme

For working on Girder itself: the demo site, the checks CI runs, and publishing the demo.

The demo site in `exampleSite/` uses the theme from the repo itself. With [Docker](https://docs.docker.com/get-docker/) and its Compose plugin, nothing else is needed:

```bash
./site.sh start     # preview at http://localhost:1313, live reload
./site.sh stop
./site.sh build     # production build into exampleSite/public/
./site.sh build-minimal # the test site, with no settings, into tests/minimal/public/
./site.sh build-min # the demo and test site built with the oldest Hugo the theme supports
./site.sh compare   # how the demo built from your working tree differs from main's
./site.sh check     # what CI runs (needs Node 22+): format, lint, spelling, private terms, builds, build checks, minimum Hugo
```

Another port: `PORT=1314 ./site.sh start`, or `PORT=1314` in a `.env` file. Without Docker, with Hugo extended and Dart Sass installed: `hugo server --source exampleSite --themesDir ../..` from the repo root (the clone's folder must be called `hugo-theme-girder`).

The oldest Hugo the theme supports is stated in three places, `hugo.toml`'s `[module.hugoVersion] min`, `theme.toml`'s `min_version` and the README's Requirements, and `npm run check` fails unless they agree. `./site.sh build-min` builds the demo and the test site with Hugo's image for that version, and fails on any error or warning: raise the minimum, in all three, when the theme starts using something newer.

The build check (`npm run check:build`) builds under a sub-path (`https://example.org/hugo-theme-girder/` by default) and fails on any link, image, script or stylesheet that would break there.

The demo turns on nearly every optional part of the theme. The test site in `tests/minimal/` sets none of the theme's settings, so it's the build with them all off: `./site.sh build-minimal` fails on any warning, and CI checks its build as it does the demo's (`SITE_DIR=tests/minimal npm run check:build`).

## Seeing what a change does to the pages

`./site.sh compare` builds the demo twice, from `main` and from your working tree (uncommitted changes included), the way `./site.sh build` does, and shows what differs: the files added or removed, and a diff of each changed page, stylesheet or script. `./site.sh compare v0.13.0` compares with another commit, branch or tag. For a change meant to leave the pages as they are, such as moving code into a partial, "The builds are the same" is the check; for one meant to change them, the diff is what to review. Hashes in file names and `integrity` values are masked, so a changed stylesheet shows as one changed file rather than a change to every page, and minified files are split into lines first.

A site that uses the theme can be checked the same way with `scripts/compare-builds.mjs`, which compares any two builds:

1. Build the site with the theme release it uses, and keep a copy of its `public/` (say in `/tmp/before`).
2. Build it again with your Girder checkout: as a Hugo Module, with `HUGO_MODULE_REPLACEMENTS="github.com/hubertbanas/hugo-theme-girder -> /path/to/hugo-theme-girder"`; as a theme in `themes/`, with that folder pointing at the checkout.
3. `node scripts/compare-builds.mjs /tmp/before /path/to/site/public` (from this repo): it exits 0 when the two are the same, 1 when they differ.

## Vendored libraries

Leaflet, GLightbox and Bootstrap Icons are copied into `assets/third-party/` (and their licenses into `static/third-party/`), so a site needs no npm and loads nothing from other hosts. Their versions are listed in `assets/third-party/versions.json`, which Renovate watches: a new release gets its own pull request that changes the version there and nothing else. `npm run check:third-party` (part of `npm run check`) then fails on it until the update is done, so it can't be merged half done:

1. Replace the library's files under `assets/third-party/<library>/` (and `static/third-party/<library>/`: its license, and Leaflet's marker images) with the new release's, under the same names. `npm pack <package>@<version>` downloads the release (the package names are in `versions.json`); its files are under `package/`: `dist/` for Leaflet and GLightbox, `bootstrap-icons.svg` for Bootstrap Icons.
2. Update each place `versions.json`'s `mentions` names (the library's row in `CREDITS.md`, a comment in a template), and anything else the release notes call for, such as a renamed option or a changed icon.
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
