import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import ProjectCard from '@/components/projects/ProjectCard'
import Button from '@/components/ui/Button'
import { getAllProjects } from '@/lib/projects'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'liy.dev — Linguagens, UI nativa e engines',
  description:
    'Portfolio de sistemas: Mikasa, Mocida e Mocidad — linguagens, toolkits e engines construídos do zero.',
}

export default function HomePage() {
  const projects = getAllProjects()
  const featuredVisual =
    projects.find((p) => p.slug === 'mocidad')?.image_path ||
    projects[0]?.image_path ||
    '/uploads/thumbnails/mocidad-editor.png'

  return (
    <main className="relative">
      <section className="relative min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-6rem)] flex items-end sm:items-center overflow-hidden">
        <div className="absolute inset-0 -z-[1]" aria-hidden="true">
          <Image
            src={featuredVisual}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40 sm:opacity-45"
          />
          {/* Filmic letterbox / contrast framing */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(90deg, color-mix(in srgb, var(--background-start) 88%, transparent) 0%, color-mix(in srgb, var(--background-start) 35%, transparent) 42%, color-mix(in srgb, var(--background-end) 55%, transparent) 100%),
                linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 28%, transparent 62%, color-mix(in srgb, var(--background-end) 92%, transparent) 100%)
              `,
            }}
          />
        </div>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 pt-20 sm:py-24">
          <h1 className="font-display text-[clamp(3rem,11vw,6.25rem)] leading-[0.94] font-semibold mb-5 sm:mb-7 animate-reveal text-on-bg">
            <span className="text-gradient">liy.dev</span>
          </h1>

          <p className="font-display text-[clamp(1.35rem,3.2vw,2.15rem)] leading-snug text-theme-primary max-w-2xl mb-4 text-on-bg">
            Sistemas nativos, do parser ao pixel.
          </p>

          <p className="text-base sm:text-lg text-theme-secondary max-w-lg mb-8 sm:mb-10 text-on-bg leading-relaxed">
            Linguagens, toolkits de UI e engines de jogos — software de baixo nível com DX de alto nível.
          </p>

          <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
            <Button asChild className="min-h-11 px-5">
              <Link href="#projetos">Ver projetos</Link>
            </Button>
            <Button variant="secondary" asChild className="min-h-11 px-5">
              <Link href="/about">Sobre o trabalho</Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="projetos"
        className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 pt-10 sm:pt-14"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="section-label mb-2 text-on-bg">Trabalho</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-theme-primary text-on-bg">
              Projetos
            </h2>
            <p className="text-theme-muted mt-2 text-on-bg max-w-md">
              Ferramentas construídas de ponta a ponta — linguagem, UI e engine.
            </p>
          </div>
          <Link
            href="/about"
            className="text-sm text-theme-muted hover:text-theme-primary transition-colors self-start sm:self-auto"
          >
            Perfil →
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-theme-muted">Nenhum projeto cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
