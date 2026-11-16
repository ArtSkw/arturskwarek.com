#!/usr/bin/env bash
# Downloads every media file of the current Framer site into archive/framer/<page>/
# so nothing is lost when the Framer subscription ends. Source list: scripts/framer-media.tsv
# (page<TAB>url, collected from the live HTML on 2026-11-16). Re-run safe: skips existing files.
set -euo pipefail
cd "$(dirname "$0")/.."
while IFS=$'\t' read -r page url; do
  [ -z "$url" ] && continue
  dir="archive/framer/$page"; mkdir -p "$dir"
  file="$dir/$(basename "$url")"
  [ -s "$file" ] && continue
  curl -fsSL "$url" -o "$file" && echo "ok   $file" || echo "FAIL $url" >&2
done < scripts/framer-media.tsv
echo "Done: $(find archive/framer -type f | wc -l | tr -d ' ') files in archive/framer"
