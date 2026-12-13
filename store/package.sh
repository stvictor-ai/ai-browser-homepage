#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
version=$(node -p "require('./manifest.json').version")
mkdir -p dist
archive="dist/ai-browser-homepage-$version.zip"
temp=$(mktemp -d)
trap 'rm -f "$temp/extension.zip"; rmdir "$temp"' EXIT
node tests/core.cjs
for file in js/*.js; do node --check "$file"; done
zip -q -X "$temp/extension.zip" manifest.json index.html styles.css icons/*.png icons/dusk.webp icons/sites/*.svg icons/sites/*.txt js/*.js LICENSE PRIVACY.md
unzip -tq "$temp/extension.zip"
mv "$temp/extension.zip" "$archive"
shasum -a 256 "$archive" > "$archive.sha256"
cat "$archive.sha256"
