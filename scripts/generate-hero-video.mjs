/**
 * Re-encodes a local source MP4 into public/media/hero-loop.mp4 for the hero.
 *
 * Current asset (do not re-download blindly without checking license):
 * Pexels #13522186 — Raddy — Pexels License
 * https://www.pexels.com/video/a-programmer-working-on-a-laptop-computer-13522186/
 *
 * Usage:
 *   node scripts/generate-hero-video.mjs [path/to/source.mp4]
 */
import { spawnSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const root = process.cwd()
const outDir = path.join(root, 'public/media')
const out = path.join(outDir, 'hero-loop.mp4')
const src = process.argv[2]

if (!src || !fs.existsSync(src)) {
  console.error('Usage: node scripts/generate-hero-video.mjs <source.mp4>')
  console.error('See public/media/ATTRIBUTION.md for the licensed source.')
  process.exit(1)
}

fs.mkdirSync(outDir, { recursive: true })

const args = [
  '-y',
  '-i',
  src,
  '-vf',
  'scale=1280:-2',
  '-c:v',
  'libx264',
  '-preset',
  'slow',
  '-crf',
  '28',
  '-pix_fmt',
  'yuv420p',
  '-an',
  '-movflags',
  '+faststart',
  out,
]

const result = spawnSync('ffmpeg', args, { stdio: 'inherit' })
if (result.status !== 0) process.exit(result.status || 1)
console.log(`Wrote ${out}`)
