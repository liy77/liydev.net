import Link from 'next/link'
import type { Metadata } from 'next'
import ProjectCard from '@/components/projects/ProjectCard'
import Button from '@/components/ui/Button'
import HeroBackground from '@/components/ui/HeroBackground'
import HeroStage from '@/components/ui/HeroStage'
import Reveal from '@/components/ui/Reveal'
import SocialLinks from '@/components/ui/SocialLinks'
import { getVercelPublicProjects } from '@/lib/publicCatalog'
import { SITE_NAME, SITE_ROLE_PT, SITE_SUMMARY_PT } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — Ciência da Computação`,
  },
  description: `${SITE_NAME}, ${SITE_ROLE_PT.toLowerCase()}. ${SITE_SUMMARY_PT}`,
}

export default async function HomePage() {
  const projects =
    process.env.VERCEL === '1'
      ? getVercelPublicProjects()
      : (await import('@/lib/projects')).getAllProjects()

  return (
    <main className="relative">
      <HeroStage>
        <HeroBackground />

        <div className="page-shell relative z-0 w-full pb-16 sm:pb-20 pt-24 sm:pt-28 hero-stage-content">
          <p className="section-label mb-5 sm:mb-6 text-on-bg animate-reveal" style={{ animationDelay: '40ms' }}>
            {SITE_ROLE_PT}
          </p>
          <h1
            className="font-display text-[clamp(2.85rem,10vw,5.75rem)] leading-[0.96] font-medium mb-6 sm:mb-7 text-on-bg text-theme-primary max-w-4xl animate-reveal"
            style={{ animationDelay: '120ms' }}
          >
            {SITE_NAME}
          </h1>
          <p
            className="font-display text-[clamp(1.2rem,2.6vw,1.7rem)] leading-[1.3] text-theme-primary max-w-xl mb-4 text-on-bg font-normal animate-reveal"
            style={{ animationDelay: '200ms' }}
          >
            Sistemas nativos — do parser ao pixel.
          </p>
          <p
            className="text-[0.975rem] sm:text-base text-theme-secondary max-w-md mb-8 sm:mb-9 text-on-bg leading-relaxed prose-measure animate-reveal"
            style={{ animationDelay: '280ms' }}
          >
            {SITE_SUMMARY_PT}
          </p>
          <div className="animate-reveal" style={{ animationDelay: '360ms' }}>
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
        </div>
      </HeroStage>

      <Reveal className="page-shell py-2">
        <hr className="film-gate" />
      </Reveal>

      <section id="projetos" className="scroll-mt-24 page-shell pb-20 sm:pb-28 pt-14 sm:pt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12 pb-6">
            <div className="flex-1">
              <p className="section-label mb-3">Portfólio</p>
              <h2 className="font-display text-[1.75rem] sm:text-[2.125rem] font-medium tracking-tight text-theme-primary">
                Projetos
              </h2>
              <p className="text-theme-muted mt-2 text-[0.9375rem] max-w-md leading-relaxed">
                Linguagem, toolkit de UI e engine — construídos de ponta a ponta.
              </p>
              <span className="film-rule mt-6 max-w-xs" aria-hidden="true" />
            </div>
            <Link href="/about" className="link-quiet text-sm font-medium self-start sm:self-auto">
              Sobre
            </Link>
          </div>
        </Reveal>

        {projects.length === 0 ? (
          <p className="text-theme-muted">Nenhum projeto cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
