import { createProject, getAllProjects, getProjectBySlug } from './projects'

export const DEFAULT_PROJECTS = [
  {
    title: 'Mikasa',
    slug: 'mikasa',
    short_description:
      'Linguagem de alto nível que transpila para Rust, com interpretador Astra para iteração imediata.',
    description:
      'Mikasa é uma linguagem de alto nível que transpila para Rust, com interpretador Astra para prototipagem rápida.',
    image_path: '/uploads/thumbnails/mikasa.png',
    github_url: 'https://github.com/liy77/mikasa',
    website_url: '',
    display_order: 0,
  },
  {
    title: 'Mocida',
    slug: 'mocida',
    short_description:
      'Toolkit de UI nativo em C sobre SDL3, com bindings idiomáticos em Rust e MUI declarativo.',
    description:
      'Mocida é um toolkit de UI modular escrito em C sobre SDL3, com bindings Rust e MUI declarativo.',
    image_path: '/uploads/thumbnails/mocida.webp',
    github_url: 'https://github.com/liy77/mocida',
    website_url: '',
    display_order: 1,
  },
  {
    title: 'Mocidad',
    slug: 'mocidad',
    short_description:
      'Engine de jogos 2D nativa + editor, construída com Mocida e a linguagem Mikasa.',
    description:
      'Mocidad é uma engine de jogos 2D com editor nativo, renderização via SDL3 e scripting Mikasa.',
    image_path: '/uploads/thumbnails/mocidad-editor.png',
    github_url: 'https://github.com/liy77/OndaEngine',
    website_url: '',
    display_order: 2,
  },
] as const

/** Ensure catalog rows exist (useful on ephemeral Vercel SQLite). */
export function ensureDefaultProjects(): void {
  if (getAllProjects().length > 0) return
  for (const project of DEFAULT_PROJECTS) {
    if (!getProjectBySlug(project.slug)) {
      createProject({ ...project })
    }
  }
}
