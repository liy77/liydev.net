import type { Project } from '@/types'
import { DEFAULT_PROJECTS } from './defaultProjects'

/** Static catalog used on Vercel where better-sqlite3 is not reliably available. */
export function getVercelPublicProjects(): Project[] {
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
