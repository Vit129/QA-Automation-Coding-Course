#!/bin/bash
# Publish the course to GitHub Pages from this machine: build, commit dist/ to the gh-pages branch, push,
# then wait until the live site serves this commit. The checkout and its index are not touched.
# Usage: scripts/deploy-pages.sh   (clean tree, HEAD already on origin/main)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
SITE_URL="https://vit129.github.io/QA-Automation-Coding-Course"

[[ -z "$(git status --porcelain)" ]] || { echo "Deploy requires a clean working tree." >&2; exit 1; }
git fetch origin main
SOURCE_SHA="$(git rev-parse HEAD)"
[[ "$SOURCE_SHA" == "$(git rev-parse origin/main)" ]] || { echo "Deploy requires HEAD to match origin/main." >&2; exit 1; }
VERSION="$(node -p "require('./package.json').version")"
BUILD="$(node -p "require('./version.json').version")"

npm run build
touch dist/.nojekyll
printf '{"commit":"%s","version":"%s","build":%s}\n' "$SOURCE_SHA" "$VERSION" "$BUILD" > dist/deploy-info.json

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
GIT_INDEX_FILE="$TMP/index" git --work-tree=dist add --all --force .
TREE="$(GIT_INDEX_FILE="$TMP/index" git write-tree)"
PARENT="$(git ls-remote origin refs/heads/gh-pages | cut -f1)"
if [[ -n "$PARENT" ]]; then
  git fetch origin refs/heads/gh-pages
  SITE_SHA="$(git commit-tree "$TREE" -p "$PARENT" -m "deploy: $SOURCE_SHA")"
else
  SITE_SHA="$(git commit-tree "$TREE" -m "deploy: $SOURCE_SHA")"
fi
git push origin "$SITE_SHA:refs/heads/gh-pages"

for _ in {1..30}; do
  live="$(curl -fsSL "$SITE_URL/deploy-info.json?nocache=$(date +%s)" 2>/dev/null || true)"
  if [[ "$live" == "$(cat dist/deploy-info.json)" ]]; then
    echo "Pages is serving $SOURCE_SHA (v$VERSION, build $BUILD) at $SITE_URL"
    exit 0
  fi
  sleep 10
done
echo "gh-pages is pushed, but $SITE_URL does not serve $SOURCE_SHA yet (live: ${live:-no marker}). Rerun this script." >&2
exit 1
