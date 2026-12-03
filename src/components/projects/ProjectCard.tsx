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
      <GlassCard className="h-full relative overflow-hidden transition-transform duration-400 hover:-translate-y-0.5">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              'linear-gradient(145deg, color-mix(in srgb, var(--accent-blue) 10%, transparent), transparent 55%, color-mix(in srgb, var(--accent-purple) 8%, transparent))',
          }}
        />

        <div className="relative aspect-[16/10] sm:aspect-video mb-4 overflow-hidden rounded-lg bg-theme-surface">
          <Image
            src={project.image_path}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        <div className="relative">
          <h3 className="font-display text-xl font-semibold mb-2 text-theme-primary group-hover:text-gradient transition-all duration-300">
            {project.title}
          </h3>
          <p className="text-theme-secondary text-sm leading-relaxed line-clamp-2">
            {project.short_description}
          </p>
          <div
            className="mt-4 inline-flex items-center text-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transform sm:translate-y-1 sm:group-hover:translate-y-0 transition-all duration-300"
            style={{ color: 'var(--accent-blue)' }}
          >
            Ver detalhes
            <svg
              className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </GlassCard>
    </Link>
  )
}
