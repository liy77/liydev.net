import Link from 'next/link'
import Image from 'next/image'
import GlassCard from '@/components/ui/GlassCard'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="block group h-full">
      <GlassCard className="h-full relative">
        <div className="relative aspect-[16/10] sm:aspect-video mb-4 overflow-hidden rounded-md bg-theme-surface">
          <Image
            src={project.image_path}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>

        <div className="relative">
          <h3 className="font-display text-xl font-semibold mb-2 text-theme-primary">
            {project.title}
          </h3>
          <p className="text-theme-secondary text-sm leading-relaxed line-clamp-2">
            {project.short_description}
          </p>
          <p className="mt-4 text-sm" style={{ color: 'var(--accent-blue)' }}>
            Ver detalhes →
          </p>
        </div>
      </GlassCard>
    </Link>
  )
}
