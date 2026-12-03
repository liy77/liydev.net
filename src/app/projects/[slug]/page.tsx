import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProjects, getProjectBySlug } from '@/lib/projects'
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
    <main className="page-shell py-10 sm:py-14 lg:py-16 max-w-4xl">
      <Link href="/#projetos" className="link-quiet inline-flex text-sm font-medium mb-8 sm:mb-10">
        ← Projetos
      </Link>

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

      <p className="section-label mb-3">Projeto</p>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium tracking-tight text-theme-primary mb-3 leading-[1.1]">
        {project.title}
      </h1>
      {project.short_description && (
        <p className="text-theme-secondary text-base sm:text-lg mb-6 leading-relaxed max-w-2xl">
          {project.short_description}
        </p>
      )}
      <div className="border-t hairline pt-6 mb-8">
        <p className="text-theme-secondary text-[0.975rem] sm:text-base leading-relaxed whitespace-pre-line max-w-2xl">
          {project.description}
        </p>
      </div>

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
    </main>
  )
}
