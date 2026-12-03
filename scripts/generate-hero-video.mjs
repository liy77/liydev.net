import { spawnSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const root = process.cwd()
const src = path.join(root, 'public/uploads/thumbnails/mocidad-editor.png')
const outDir = path.join(root, 'public/media')
const poster = path.join(outDir, 'hero-poster.png')
const out = path.join(outDir, 'hero-loop.mp4')

fs.mkdirSync(outDir, { recursive: true })
fs.copyFileSync(src, poster)

const args = [
  '-y',
  '-loop',
  '1',
  '-i',
  src,
  '-vf',
  "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='min(1.0+0.00035*on,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1600x900:fps=24",
  '-t',
  '8',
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
