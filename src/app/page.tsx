import Link from 'next/link'
import type { Metadata } from 'next'
import ProjectCard from '@/components/projects/ProjectCard'
import Button from '@/components/ui/Button'
import HeroBackground from '@/components/ui/HeroBackground'
import { getAllProjects } from '@/lib/projects'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'Brian Rhudy — liy.dev',
  },
  description:
    'Brian Rhudy, estudante de Ciência da Computação. Linguagens, UI nativa e engines — Mikasa, Mocida e Mocidad.',
}

export default function HomePage() {
  const projects = getAllProjects()

  return (
    <main className="relative">
      <section className="relative min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] flex items-end overflow-hidden">
        <HeroBackground />

        <div className="page-shell relative z-0 w-full pb-16 sm:pb-20 pt-24 sm:pt-28">
          <p className="section-label mb-5 sm:mb-6 text-on-bg">
            Brian Rhudy · Ciência da Computação
          </p>
          <h1 className="font-display text-[clamp(2.85rem,10vw,5.75rem)] leading-[0.96] font-medium mb-6 sm:mb-7 animate-reveal text-on-bg text-theme-primary max-w-4xl">
            liy.dev
          </h1>
          <p className="font-display text-[clamp(1.25rem,2.8vw,1.85rem)] leading-[1.25] text-theme-primary max-w-xl mb-4 text-on-bg font-normal">
            Sistemas nativos, do parser ao pixel.
          </p>
          <p className="text-[0.975rem] sm:text-base text-theme-secondary max-w-md mb-9 sm:mb-10 text-on-bg leading-relaxed prose-measure">
            Estudante e desenvolvedor — linguagens, UI nativa e engines com DX de alto nível.
          </p>
          <div className="flex flex-col xs:flex-row flex-wrap gap-3">
            <Button asChild className="min-h-11">
              <Link href="#projetos">Ver projetos</Link>
            </Button>
            <Button variant="secondary" asChild className="min-h-11">
              <Link href="/about">Sobre Brian</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="projetos" className="scroll-mt-24 page-shell pb-20 sm:pb-28 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12 pb-6 border-b hairline">
          <div>
            <p className="section-label mb-3">Seleção</p>
            <h2 className="font-display text-[1.75rem] sm:text-[2.125rem] font-medium tracking-tight text-theme-primary">
              Projetos
            </h2>
            <p className="text-theme-muted mt-2 text-[0.9375rem] max-w-md leading-relaxed">
              Ferramentas construídas de ponta a ponta — linguagem, UI e engine.
            </p>
          </div>
          <Link href="/about" className="link-quiet text-sm font-medium self-start sm:self-auto">
            Perfil
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-theme-muted">Nenhum projeto cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
