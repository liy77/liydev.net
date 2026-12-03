#!/usr/bin/env bash
# Regenerates public/media/hero-loop.mp4 from the Mocidad editor still (local, royalty-safe).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/public/uploads/thumbnails/mocidad-editor.png"
OUT_DIR="$ROOT/public/media"
mkdir -p "$OUT_DIR"
cp "$SRC" "$OUT_DIR/hero-poster.png"
ffmpeg -y -loop 1 -i "$SRC" \
  -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='min(1.0+0.00035*on,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1600x900:fps=24" \
  -t 8 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -an -movflags +faststart \
  "$OUT_DIR/hero-loop.mp4"
echo "Wrote $OUT_DIR/hero-loop.mp4"
