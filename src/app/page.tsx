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
      <section className="relative min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-6rem)] flex items-center overflow-hidden">
        <div className="hero-visual-plane" aria-hidden="true" />

        <div className="absolute inset-0 -z-[1]" aria-hidden="true">
          <Image
            src={featuredVisual}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.22] sm:opacity-[0.28] scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, color-mix(in srgb, var(--background-start) 92%, transparent) 0%, color-mix(in srgb, var(--background-mid) 55%, transparent) 45%, color-mix(in srgb, var(--background-end) 78%, transparent) 100%)',
            }}
          />
        </div>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <h1 className="font-display text-[clamp(2.75rem,12vw,6.5rem)] leading-[0.92] font-bold mb-6 sm:mb-8 animate-reveal text-on-bg">
            <span className="text-gradient">liy.dev</span>
          </h1>

          <p
            className="font-display text-[clamp(1.35rem,3.6vw,2.35rem)] leading-tight text-theme-primary max-w-2xl mb-4 sm:mb-5 animate-slide-up text-on-bg"
            style={{ animationDelay: '80ms' }}
          >
            Sistemas nativos, do parser ao pixel.
          </p>

          <p
            className="text-base sm:text-lg md:text-xl text-theme-secondary max-w-xl mb-8 sm:mb-10 animate-slide-up text-on-bg leading-relaxed"
            style={{ animationDelay: '160ms' }}
          >
            Linguagens, toolkits de UI e engines de jogos — software de baixo nível com DX de alto nível.
          </p>

          <div
            className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 animate-slide-up"
            style={{ animationDelay: '240ms' }}
          >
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
        className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 pt-6 sm:pt-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="section-label mb-2 text-on-bg">Trabalho</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-theme-primary text-on-bg">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
