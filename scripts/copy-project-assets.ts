import fs from 'fs/promises'
import os from 'os'
import path from 'path'

const home = os.homedir()

const ASSETS = [
  {
    src: path.join(home, 'Projects', 'mikasa', 'assets', 'mikasa.png'),
    dest: 'thumbnails/mikasa.png',
  },
  {
    src: path.join(home, 'Projects', 'mikasa', 'assets', 'mikasa-icon.png'),
    dest: 'thumbnails/mikasa-icon.png',
  },
  {
    src: path.join(home, 'Documents', 'mocidad', 'assets', 'mocidad-logo.png'),
    dest: 'thumbnails/mocidad-logo.png',
  },
  {
    src: path.join(home, 'Documents', 'mocidad', '.github', 'readme', 'editor.png'),
    dest: 'thumbnails/mocidad-editor.png',
  },
  {
    src: path.join(home, 'Documents', 'mocida', 'mocida', 'assets', 'banner.svg'),
    dest: 'thumbnails/mocida.svg',
    optional: true,
  },
]

async function copy() {
  const uploadDir = path.join(process.cwd(), 'public/uploads')
  await fs.mkdir(path.join(uploadDir, 'thumbnails'), { recursive: true })

  for (const asset of ASSETS) {
    try {
      await fs.copyFile(asset.src, path.join(uploadDir, asset.dest))
      console.log(`Copied ${asset.dest}`)
    } catch (err) {
      if ('optional' in asset && asset.optional) {
        console.warn(`Optional asset skipped (${asset.dest})`)
      } else {
        console.warn(`Failed to copy ${asset.dest}:`, err)
      }
    }
  }
}

copy().catch(console.error)
