# Working on the theme

For working on Girder itself: the demo site, the checks CI runs, and publishing the demo.

The demo site in `exampleSite/` uses the theme from the repo itself. With [Docker](https://docs.docker.com/get-docker/) and its Compose plugin, nothing else is needed:

```bash
./site.sh start     # preview at http://localhost:1313, live reload
./site.sh stop
./site.sh build     # production build into exampleSite/public/
./site.sh build-min # a build with the oldest Hugo the theme supports
./site.sh check     # what CI runs (needs Node 22+): format, lint, spelling, private terms, build, build check, minimum Hugo
```

Another port: `PORT=1314 ./site.sh start`, or `PORT=1314` in a `.env` file. Without Docker, with Hugo extended and Dart Sass installed: `hugo server --source exampleSite --themesDir ../..` from the repo root (the clone's folder must be called `hugo-theme-girder`).

The oldest Hugo the theme supports is stated in three places, `hugo.toml`'s `[module.hugoVersion] min`, `theme.toml`'s `min_version` and the README's Requirements, and `npm run check` fails unless they agree. `./site.sh build-min` builds the demo with Hugo's image for that version, and fails on any error or warning: raise the minimum, in all three, when the theme starts using something newer.

The build check (`npm run check:build`) builds under a sub-path (`https://example.org/hugo-theme-girder/` by default) and fails on any link, image, script or stylesheet that would break there.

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
