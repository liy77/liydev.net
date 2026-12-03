/**
 * Upserts the admin user from ADMIN_EMAIL / ADMIN_PASSWORD in .env.local.
 * Never prints the password. Optionally writes a local-only credentials file
 * when --write-local-hint is passed (gitignored under .local/).
 */
import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim()
  const password = process.env.ADMIN_PASSWORD

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env.local')
  }
  if (password.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters')
  }

  const { getDatabase, initializeDatabase } = await import('../src/lib/db')
  const { hashPassword } = await import('../src/lib/auth')

  initializeDatabase()
  const db = getDatabase()
  const hash = await hashPassword(password)

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as
    | { id: number }
    | undefined

  if (existing) {
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, existing.id)
    console.log(`Admin password updated for ${email}`)
  } else {
    db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, hash)
    console.log(`Admin user created for ${email}`)
  }

  if (process.argv.includes('--write-local-hint')) {
    const dir = path.join(process.cwd(), '.local')
    fs.mkdirSync(dir, { recursive: true })
    const hintPath = path.join(dir, 'admin-login.txt')
    fs.writeFileSync(
      hintPath,
      [
        'liy.dev admin login (local only — do not commit)',
        `URL: http://127.0.0.1:3010/admin/login`,
        `Email: ${email}`,
        `Password: ${password}`,
        '',
        'Change the password by editing ADMIN_PASSWORD in .env.local,',
        'then run: npm run ensure-admin',
        '',
      ].join('\n'),
      { encoding: 'utf8', mode: 0o600 }
    )
    console.log(`Local login hint written to ${hintPath}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
