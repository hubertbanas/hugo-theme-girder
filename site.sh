#!/usr/bin/env bash
# Preview and build the theme's demo site (exampleSite/) with Hugo in Docker.
# Usage: ./site.sh {start|stop|restart|status|logs|build|build-minimal|build-cases|build-min|compare|test|check|help}
set -euo pipefail
cd "$(dirname "$0")"

HOST_UID="$(id -u)"
HOST_GID="$(id -g)"
export HOST_UID HOST_GID
# Optional .env (also read by docker compose), e.g. PORT=1314
if [ -z "${PORT:-}" ] && [ -f .env ]; then PORT="$(sed -n 's/^PORT=//p' .env)"; fi
export PORT="${PORT:-1313}"
URL="http://localhost:${PORT}"
compose() { docker compose "$@"; }
running() { [ -n "$(compose ps -q --status running hugo 2>/dev/null)" ]; }
# The host port the running container is published on, which can differ from
# $PORT when it was started with another PORT=.
running_port() {
  docker inspect -f '{{range $p, $b := .NetworkSettings.Ports}}{{range $b}}{{.HostPort}} {{end}}{{end}}' \
    "$(compose ps -q hugo)" 2>/dev/null | awk '{print $1}'
}

# The address a build is for. The default has a sub-path, as a GitHub Pages
# project site does, so the build check catches links that ignore it.
SITE_URL="${SITE_URL:-https://example.org/hugo-theme-girder/}"

check_port() {
  if ! running && (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; then
    echo "Port $PORT is already in use by something else." >&2
    echo "Stop that, or pick another port:  PORT=$((PORT + 1)) ./site.sh ${1:-start}" >&2
    exit 1
  fi
}

wait_ready() {
  printf 'Waiting for Hugo'
  for _ in $(seq 1 60); do
    if curl -fsS -o /dev/null "$URL/" 2>/dev/null; then
      printf ' ready.\n'
      return 0
    fi
    # A template or content error stops the server: show it instead of waiting.
    if ! running; then break; fi
    printf '.'
    sleep 1
  done
  printf '\nHugo did not come up. Recent logs:\n'
  compose logs --tail 30 hugo
  return 1
}

urls() {
  local port="$PORT"
  if running; then port="$(running_port)"; fi
  echo "  Demo site: http://localhost:${port:-$PORT}/"
}

build() {
  # Production build into exampleSite/public/, as CI does it.
  rm -rf exampleSite/public
  compose run --rm --no-deps hugo --gc --minify --baseURL "$SITE_URL"
}

build_minimal() {
  # The test site in tests/minimal/, which sets none of the theme's settings
  # and so turns on none of its optional parts (the demo turns on nearly
  # all of them). Any warning fails it. Into tests/minimal/public/.
  rm -rf tests/minimal/public
  compose run --rm --no-deps -w /work/hugo-theme-girder/tests/minimal hugo \
    --gc --minify --panicOnWarning --baseURL "$SITE_URL"
}

build_cases() {
  # The test site in tests/cases/: single cases that the demo doesn't have.
  # Any warning fails it. Into tests/cases/public/, where
  # scripts/check-cases.mjs checks what each came out as.
  rm -rf tests/cases/public
  compose run --rm --no-deps -w /work/hugo-theme-girder/tests/cases hugo \
    --gc --minify --panicOnWarning --baseURL "$SITE_URL"
  SITE_URL="$SITE_URL" SITE_DIR=tests/cases npm run check:build
  SITE_URL="$SITE_URL" npm run check:cases
}

build_min() {
  # The demo and the test sites built with the oldest Hugo the theme
  # supports, hugo.toml's [module.hugoVersion] min, from Hugo's official
  # image for that version. Any error or warning fails it, such as a
  # template function that Hugo didn't have yet. The output and resized
  # images stay in the container, so public/ and resources/ are left as
  # they are.
  local min site
  min="$(sed -nE 's/^[[:space:]]*min[[:space:]]*=[[:space:]]*"([0-9.]+)".*/\1/p' hugo.toml)"
  [ -n "$min" ] || { echo "No [module.hugoVersion] min in hugo.toml." >&2; exit 1; }
  for site in exampleSite tests/minimal tests/cases; do
    echo "Building $site with Hugo $min, the minimum"
    docker run --rm -u "$HOST_UID:$HOST_GID" -e HOME=/tmp -e HUGO_CACHEDIR=/tmp/hugo_cache -e HUGO_RESOURCEDIR=/tmp/resources \
      -v "$PWD:/work/hugo-theme-girder" -w "/work/hugo-theme-girder/$site" \
      --entrypoint hugo "ghcr.io/gohugoio/hugo:v$min" \
      --minify --panicOnWarning --baseURL "$SITE_URL" --destination /tmp/public
  done
}

compare() {
  # The demo built from a commit (default: main) and from the working tree,
  # with compose.yaml's Hugo, as ./site.sh build makes it; then
  # scripts/compare-builds.mjs shows what changed between them. Nothing in
  # the working tree changes but exampleSite/resources/ (resized images).
  local ref="${1:-main}" image tmp
  git rev-parse -q --verify "$ref^{commit}" >/dev/null || { echo "No commit $ref." >&2; exit 1; }
  command -v node >/dev/null || { echo "node not found (Node 22+ is needed)." >&2; exit 1; }
  image="$(compose config --images | head -n 1)"
  tmp="$(mktemp -d)"
  # shellcheck disable=SC2064 # $tmp is meant to be expanded now
  trap "rm -rf '$tmp'" EXIT
  mkdir -p "$tmp/tree/hugo-theme-girder" "$tmp/before" "$tmp/after"
  git archive "$ref" | tar -x -C "$tmp/tree/hugo-theme-girder"
  # Resized images are named by a hash of the photo and the settings, so the
  # working tree's are good for the other build too, and save making them.
  if [ -d exampleSite/resources ]; then cp -r exampleSite/resources "$tmp/tree/hugo-theme-girder/exampleSite/"; fi
  local side tree
  for side in before after; do
    tree="$PWD"
    if [ "$side" = before ]; then tree="$tmp/tree/hugo-theme-girder"; fi
    echo "Building the demo from $([ "$side" = before ] && echo "$ref" || echo "the working tree")"
    docker run --rm -u "$HOST_UID:$HOST_GID" -e HOME=/tmp -e HUGO_CACHEDIR=/tmp/hugo_cache \
      -v "$tree:/work/hugo-theme-girder" -v "$tmp/$side:/out" -w /work/hugo-theme-girder/exampleSite \
      --entrypoint hugo "$image" --quiet --minify --baseURL "$SITE_URL" --destination /out
  done
  node scripts/compare-builds.mjs "$tmp/before" "$tmp/after"
}

browser_tests() {
  # tests/browser/: the demo's build (exampleSite/public/) in Chromium. The
  # browser is Playwright's own, downloaded once into its cache, which other
  # projects share: without the variable, installing could delete theirs.
  [ -f exampleSite/public/index.html ] || { echo "No build yet: ./site.sh build" >&2; exit 1; }
  [ -d node_modules ] || npm ci --no-audit --no-fund
  PLAYWRIGHT_SKIP_BROWSER_GC=1 npx playwright install --only-shell chromium
  SITE_URL="$SITE_URL" npm run test:browser -- "$@"
}

case "${1:-help}" in
  start)
    if running; then
      echo "Already running."
      urls
      exit 0
    fi
    check_port start
    compose up -d
    wait_ready && urls
    ;;
  stop)
    compose down
    ;;
  restart)
    compose down
    check_port restart
    compose up -d
    wait_ready && urls
    ;;
  status)
    if running; then
      echo "Running:"
      urls
    else
      echo "Not running."
    fi
    ;;
  logs)
    compose logs -f --tail 50 hugo
    ;;
  build)
    build
    echo "Built into ./exampleSite/public/ for $SITE_URL"
    ;;
  build-minimal)
    build_minimal
    echo "Built into ./tests/minimal/public/ for $SITE_URL"
    ;;
  build-cases)
    build_cases
    ;;
  build-min)
    build_min
    echo "Builds with the minimum Hugo."
    ;;
  compare)
    compare "${2:-}"
    ;;
  test)
    shift
    browser_tests "$@"
    ;;
  check)
    # What CI runs: format, lint, spelling, the private-terms scan, the
    # vendored libraries against their releases (needs the network), then
    # the demo's and the test sites' builds and the checks on their output,
    # the browser tests, and the builds with the minimum Hugo. Needs Node 22+ for the tools.
    command -v npm >/dev/null || { echo "npm not found (Node 22+ is needed)." >&2; exit 1; }
    [ -d node_modules ] || npm ci --no-audit --no-fund
    npm run check
    npm run check:private
    npm run check:vendored
    build
    SITE_URL="$SITE_URL" npm run check:build
    build_minimal
    SITE_URL="$SITE_URL" SITE_DIR=tests/minimal npm run check:build
    build_cases
    browser_tests
    build_min
    echo "All checks passed."
    ;;
  help | -h | --help)
    sed -n '2,3p' "$0" | sed 's/^# \{0,1\}//'
    cat <<HELP

  start          Start the preview server in the background (live reload)
  stop           Stop and remove the preview container
  restart        Stop, then start
  status         Show whether the preview server is running
  logs           Follow the Hugo server logs (Ctrl+C to exit)
  build          Production build into ./exampleSite/public/
  build-minimal  Build the test site with no settings into ./tests/minimal/public/
  build-cases    Build the test site for single cases into ./tests/cases/public/, and check it
  build-min      Build the demo and test sites with the oldest Hugo the theme supports (hugo.toml's min)
  compare [ref]  Show how the demo built from the working tree differs from ref's (default main)
  test [args]    Browser and accessibility tests on the demo's last build (args go to playwright test)
  check          Run CI's checks: format, lint, spelling, private terms, vendored files, builds, build checks, browser tests, minimum Hugo

Env: PORT=1314 ./site.sh start    (default port 1313)
     SITE_URL=https://example.org/ ./site.sh build    (default has a sub-path)
HELP
    ;;
  *)
    echo "Unknown command: $1 (try ./site.sh help)" >&2
    exit 1
    ;;
esac
