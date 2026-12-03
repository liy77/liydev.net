#!/usr/bin/env bash
# Re-encode a local source into public/media/hero-loop.mp4
# See public/media/ATTRIBUTION.md for the Pexels-licensed people clip.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-}"
if [[ -z "$SRC" || ! -f "$SRC" ]]; then
  echo "Usage: $0 <source.mp4>" >&2
  exit 1
fi
mkdir -p "$ROOT/public/media"
ffmpeg -y -i "$SRC" -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 28 \
  -pix_fmt yuv420p -an -movflags +faststart "$ROOT/public/media/hero-loop.mp4"
echo "Wrote $ROOT/public/media/hero-loop.mp4"
