import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { getVercelPublicProjects } from '@/lib/publicCatalog'
import type { Project } from '@/types'

export const dynamic = 'force-dynamic'

async function loadProjects(): Promise<Project[]> {
  if (process.env.VERCEL === '1') return getVercelPublicProjects()
  const { getAllProjects } = await import('@/lib/projects')
  return getAllProjects()
}

async function loadProject(slug: string): Promise<Project | undefined> {
  if (process.env.VERCEL === '1') {
    return getVercelPublicProjects().find((project) => project.slug === slug)
  }
  const { getProjectBySlug } = await import('@/lib/projects')
  return getProjectBySlug(slug)
}

export async function generateStaticParams() {
  const projects = await loadProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await loadProject(params.slug)
  if (!project) {
    return { title: 'Projeto não encontrado' }
  }
  return {
    title: project.title,
    description: project.short_description || project.description,
  }
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await loadProject(params.slug)
  if (!project) notFound()

  return (
    <main className="page-shell py-10 sm:py-14 lg:py-16 max-w-4xl">
      <Reveal>
        <Link href="/#projetos" className="link-quiet inline-flex text-sm font-medium mb-8 sm:mb-10">
          ← Projetos
        </Link>
      </Reveal>

      <Reveal delay={80}>
        <div className="relative aspect-[16/9] sm:aspect-[2/1] mb-8 sm:mb-10 overflow-hidden rounded-md bg-theme-surface border hairline">
          <Image
            src={project.image_path}
            alt={project.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>
      </Reveal>

      <Reveal delay={140}>
        <p className="section-label mb-3">Projeto</p>
        <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium tracking-tight text-theme-primary mb-3 leading-[1.1]">
          {project.title}
        </h1>
        {project.short_description && (
          <p className="text-theme-secondary text-base sm:text-lg mb-6 leading-relaxed max-w-2xl">
            {project.short_description}
          </p>
        )}
        <span className="film-rule mb-6 max-w-md" aria-hidden="true" />
      </Reveal>

      <Reveal delay={200}>
        <div className="pt-2 mb-8">
          <p className="text-theme-secondary text-[0.975rem] sm:text-base leading-relaxed whitespace-pre-line max-w-2xl">
            {project.description}
          </p>
        </div>
      </Reveal>

      <Reveal delay={260}>
        <div className="flex flex-col xs:flex-row flex-wrap gap-3">
          <Button asChild className="min-h-11">
            <a href={project.github_url} target="_blank" rel="noopener noreferrer">
              Ver no GitHub
            </a>
          </Button>
          {project.website_url && (
            <Button asChild variant="secondary" className="min-h-11">
              <a href={project.website_url} target="_blank" rel="noopener noreferrer">
                Site do projeto
              </a>
            </Button>
          )}
        </div>
      </Reveal>
    </main>
  )
}
