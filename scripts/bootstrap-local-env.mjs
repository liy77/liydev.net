/**
 * Creates .env.local once with ADMIN_EMAIL / ADMIN_PASSWORD / JWT_SECRET.
 * Does not overwrite an existing .env.local.
 */
import fs from 'fs'
import crypto from 'crypto'
import path from 'path'

const envPath = path.join(process.cwd(), '.env.local')
if (fs.existsSync(envPath) && !process.argv.includes('--force')) {
  console.log('.env.local already exists — skipping (pass --force to regenerate)')
  process.exit(0)
}

const email = process.env.ADMIN_EMAIL_OVERRIDE || 'hcsbrian4056@gmail.com'
const password = crypto.randomBytes(18).toString('base64url')
const jwt = crypto.randomBytes(32).toString('hex')

const env = [
  `ADMIN_EMAIL=${email}`,
  `ADMIN_PASSWORD=${password}`,
  `JWT_SECRET=${jwt}`,
  'DATABASE_URL=data/portfolio.db',
  '',
].join('\n')

fs.writeFileSync(envPath, env)
console.log(`Wrote .env.local for ${email} (password not printed)`)
console.log('Next: npm run ensure-admin -- --write-local-hint')
