import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const PROJECTS = [
  {
    title: 'Mikasa',
    slug: 'mikasa',
    short_description:
      'Linguagem de alto nível que transpila para Rust, com interpretador Astra para iteração imediata.',
    description: `Mikasa (antes Copper) é uma linguagem de alto nível que transpila para Rust. Mantém a performance do Rust com sintaxe moderna: interpolação de strings, optional chaining, ternários e formas de loop/match/closure no estilo de scripting.

O toolchain mikasa (antes cforge) cuida de build e execução. O interpretador Astra roda .mika na hora — sem passo de compile — ideal para prototipar. Extensões recomendadas: .mika (fonte), .ast (bytecode Astra).`,
    image_path: '/uploads/thumbnails/mikasa.png',
    github_url: 'https://github.com/liy77/mikasa',
    website_url: '',
    display_order: 0,
    legacy_slugs: ['copper-lang'],
  },
  {
    title: 'Mocida',
    slug: 'mocida',
    short_description:
      'Toolkit de UI nativo em C sobre SDL3, com bindings idiomáticos em Rust e MUI declarativo.',
    description: `Mocida é um toolkit de UI modular escrito em C sobre SDL3. O monorepo inclui a biblioteca C, bindings Rust (mocida-sys + mocida idiomático) e um orquestrador de build em Python que compila tudo em um comando cross-platform.

Foi pensada para ser leve e nativa — sem stack web. O MUI (MocidaUI) descreve interfaces de forma declarativa e alimenta editores e apps como o Mocidad.`,
    image_path: '/uploads/thumbnails/mocida.webp',
    github_url: 'https://github.com/liy77/mocida',
    website_url: '',
    display_order: 1,
    legacy_slugs: [] as string[],
  },
  {
    title: 'Mocidad',
    slug: 'mocidad',
    short_description:
      'Engine de jogos 2D nativa + editor, construída com Mocida e a linguagem Mikasa.',
    description: `Mocidad (antes OndaEngine) é uma engine de jogos 2D com editor completo. Renderização nativa Metal / Direct3D / Vulkan via SDL3 — sem Electron, sem web stack. O editor traz hierarchy, scene view, inspector, code editor com Mikasa, input map, asset store e hot-reload.

O host é Rust; a lógica da engine e do editor é escrita em Mikasa (.mika) e MUI. Projetada para macOS, Windows e Linux.`,
    image_path: '/uploads/thumbnails/mocidad-editor.png',
    github_url: 'https://github.com/liy77/OndaEngine',
    website_url: '',
    display_order: 2,
    legacy_slugs: ['ondaengine', 'onda-engine'],
  },
]

async function seed() {
  const { getDatabase, initializeDatabase } = await import('../src/lib/db')
  const { hashPassword } = await import('../src/lib/auth')
  const { createProject, getProjectBySlug, updateProject } = await import('../src/lib/projects')

  initializeDatabase()
  const db = getDatabase()

  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set')
  }

  // Always sync admin password from env so local login stays usable after rotates.
  const hash = await hashPassword(password)
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as
    | { id: number }
    | undefined
  if (existing) {
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, existing.id)
    console.log('Admin password synced from env')
  } else {
    db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, hash)
    console.log('Admin user created')
  }

  for (const project of PROJECTS) {
    const { legacy_slugs, ...payload } = project
    let row = getProjectBySlug(payload.slug)

    if (!row) {
      for (const legacy of legacy_slugs) {
        const old = getProjectBySlug(legacy)
        if (old) {
          updateProject(old.id, payload)
          console.log(`Renamed project ${legacy} → ${payload.slug}`)
          row = getProjectBySlug(payload.slug)
          break
        }
      }
    }

    if (row) {
      updateProject(row.id, payload)
      console.log(`Updated project ${payload.slug}`)
    } else {
      createProject(payload)
      console.log(`Created project ${payload.slug}`)
    }
  }

  console.log('Projects seeded / refreshed')
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
