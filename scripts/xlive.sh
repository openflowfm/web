#!/usr/bin/env bash
# Builds xlive[flow]'s web app into dist/xlive/app, so it is served at openflow.fm/xlive/app/ (the product page is dist/xlive/index.html).
# It builds the latest published release of openflowfm/xlive (main until there is one), so
# the page matches the app people download. XLIVE_REF overrides it (a tag, branch or sha).
set -euo pipefail
cd "$(dirname "$0")/.."
ref="${XLIVE_REF:-$(gh release view -R openflowfm/xlive --json tagName -q .tagName 2>/dev/null || echo main)}"
echo "Building xlive[flow] at $ref"
rm -rf .xlive dist/xlive/app
git clone -q --depth 1 --branch "$ref" https://github.com/openflowfm/xlive.git .xlive
(cd .xlive && npm ci --no-audit --no-fund && npm run build)
mkdir -p dist/xlive && cp -R .xlive/dist dist/xlive/app
rm -rf .xlive
