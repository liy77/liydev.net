import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <article className="h-full flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-theme-surface border hairline mb-4">
          <Image
            src={project.image_path}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-[filter] duration-300 group-hover:brightness-[1.04]"
          />
        </div>

        <div className="flex flex-col flex-1">
          <h3 className="font-display text-xl font-medium tracking-tight text-theme-primary mb-2 group-hover:text-theme-secondary transition-colors">
            {project.title}
          </h3>
          <p className="text-theme-muted text-[0.875rem] leading-relaxed line-clamp-2 mb-4">
            {project.short_description}
          </p>
          <span
            className="mt-auto text-[0.8125rem] font-medium tracking-wide"
            style={{ color: 'var(--accent-blue)' }}
          >
            Detalhes
          </span>
        </div>
      </article>
    </Link>
  )
}
