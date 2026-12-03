import type { Project } from '@/types'
import { DEFAULT_PROJECTS } from './defaultProjects'

/**
 * Public project list for rendering.
 * On Vercel, avoid better-sqlite3 (native module tracing is unreliable for
 * temporary/local builds) and serve the seeded catalog instead.
 */
export function getPublicProjects(): Project[] {
  if (process.env.VERCEL === '1') {
    return DEFAULT_PROJECTS.map((project, index) => ({
      id: index + 1,
      title: project.title,
      slug: project.slug,
      short_description: project.short_description,
      description: project.description,
      image_path: project.image_path,
      github_url: project.github_url,
      website_url: project.website_url || null,
      display_order: project.display_order,
      created_at: new Date(0).toISOString(),
      updated_at: new Date(0).toISOString(),
    }))
  }

  // Local / non-Vercel: read from SQLite.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { getAllProjects } = require('./projects') as typeof import('./projects')
  return getAllProjects()
}
