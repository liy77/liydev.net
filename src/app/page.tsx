import Link from 'next/link'
import type { Metadata } from 'next'
import ProjectCard from '@/components/projects/ProjectCard'
import Button from '@/components/ui/Button'
import HeroBackground from '@/components/ui/HeroBackground'
import SocialLinks from '@/components/ui/SocialLinks'
import { getAllProjects } from '@/lib/projects'
import { SITE_NAME, SITE_ROLE_PT, SITE_SUMMARY_PT } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — Ciência da Computação`,
  },
  description: `${SITE_NAME}, ${SITE_ROLE_PT.toLowerCase()}. ${SITE_SUMMARY_PT}`,
}

export default function HomePage() {
  const projects = getAllProjects()

  return (
    <main className="relative">
      <section className="relative min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] flex items-end overflow-hidden">
        <HeroBackground />

        <div className="page-shell relative z-0 w-full pb-16 sm:pb-20 pt-24 sm:pt-28">
          <p className="section-label mb-5 sm:mb-6 text-on-bg">{SITE_ROLE_PT}</p>
          <h1 className="font-display text-[clamp(2.85rem,10vw,5.75rem)] leading-[0.96] font-medium mb-6 sm:mb-7 animate-reveal text-on-bg text-theme-primary max-w-4xl">
            {SITE_NAME}
          </h1>
          <p className="font-display text-[clamp(1.2rem,2.6vw,1.7rem)] leading-[1.3] text-theme-primary max-w-xl mb-4 text-on-bg font-normal">
            Sistemas nativos — do parser ao pixel.
          </p>
          <p className="text-[0.975rem] sm:text-base text-theme-secondary max-w-md mb-8 sm:mb-9 text-on-bg leading-relaxed prose-measure">
            {SITE_SUMMARY_PT}
          </p>
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 mb-7">
            <Button asChild className="min-h-11">
              <Link href="#projetos">Ver projetos</Link>
            </Button>
            <Button variant="secondary" asChild className="min-h-11">
              <Link href="/about">Perfil profissional</Link>
            </Button>
          </div>
          <SocialLinks className="text-on-bg" linkClassName="link-quiet text-sm font-medium text-on-bg" />
        </div>
      </section>

      <section id="projetos" className="scroll-mt-24 page-shell pb-20 sm:pb-28 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12 pb-6 border-b hairline">
          <div>
            <p className="section-label mb-3">Portfólio</p>
            <h2 className="font-display text-[1.75rem] sm:text-[2.125rem] font-medium tracking-tight text-theme-primary">
              Projetos
            </h2>
            <p className="text-theme-muted mt-2 text-[0.9375rem] max-w-md leading-relaxed">
              Linguagem, toolkit de UI e engine — construídos de ponta a ponta.
            </p>
          </div>
          <Link href="/about" className="link-quiet text-sm font-medium self-start sm:self-auto">
            Sobre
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
