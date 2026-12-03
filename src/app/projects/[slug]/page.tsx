import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProjects, getProjectBySlug } from '@/lib/projects'
import GlassCard from '@/components/ui/GlassCard'
import Button from '@/components/ui/Button'

export const dynamic = 'force-dynamic'

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  if (!project) {
    return { title: 'Projeto não encontrado | liy.dev' }
  }
  return {
    title: `${project.title} | liy.dev`,
    description: project.short_description || project.description,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  return (
    <main className="min-h-screen px-4 sm:px-6 py-10 sm:py-12 max-w-4xl mx-auto">
      <Link
        href="/#projetos"
        className="text-theme-secondary hover:text-theme-primary transition-colors mb-6 sm:mb-8 inline-block text-sm"
      >
        ← Projetos
      </Link>

      <GlassCard className="animate-slide-up">
        <div className="relative aspect-[16/10] sm:aspect-video mb-6 sm:mb-8 overflow-hidden rounded-xl bg-theme-surface">
          <Image
            src={project.image_path}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>

        <p className="section-label mb-2">Projeto</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 leading-tight">
          {project.title}
        </h1>
        <p className="text-theme-secondary text-base sm:text-lg mb-8 leading-relaxed whitespace-pre-line">
          {project.description}
        </p>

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
      </GlassCard>
    </main>
  )
}
