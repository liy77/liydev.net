import Link from 'next/link'
import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import SkillIcon from '@/components/ui/SkillIcon'
import SocialLinks from '@/components/ui/SocialLinks'
import { SITE_NAME, SITE_ROLE_PT, SITE_SUMMARY_PT, socialLinks } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sobre',
  description: `${SITE_NAME}, ${SITE_ROLE_PT.toLowerCase()}. ${SITE_SUMMARY_PT}`,
}

const strengths = [
  {
    title: 'Linguagens e toolchains',
    body: 'Parsers, transpile, interpretadores e DX — do AST ao binário, com feedback rápido no ciclo de desenvolvimento.',
  },
  {
    title: 'UI nativa',
    body: 'Interfaces sem stack web: C/SDL3, bindings em Rust e UI declarativa (MUI) para editores e aplicações desktop.',
  },
  {
    title: 'Engines e runtime',
    body: 'Renderização nativa, hot-reload, input e editor integrados — Metal, Direct3D e Vulkan via SDL3.',
  },
]

const skills = [
  'Rust',
  'C',
  'C++',
  'TypeScript',
  'Compilers',
  'SDL3',
  'Game Engines',
  'UI Toolkits',
]

const featured = [
  {
    href: '/projects/mikasa',
    title: 'Mikasa',
    blurb: 'Linguagem com transpile para Rust e interpretador Astra',
  },
  {
    href: '/projects/mocida',
    title: 'Mocida',
    blurb: 'Toolkit de UI nativo em C e SDL3',
  },
  {
    href: '/projects/mocidad',
    title: 'Mocidad',
    blurb: 'Engine 2D com editor nativo integrado',
  },
]

export default function AboutPage() {
  return (
    <main className="page-shell py-12 sm:py-16 lg:py-20">
      <Reveal>
        <header className="max-w-3xl mb-14 sm:mb-16 pb-10">
          <p className="section-label mb-4">Perfil profissional</p>
          <h1 className="font-display text-[clamp(2.25rem,5.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-theme-primary mb-5">
            {SITE_NAME}
          </h1>
          <p className="text-theme-secondary text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
            {SITE_ROLE_PT}. Trabalho em software de sistemas: toolchains, toolkits sem browser e
            runtimes de jogo — da sintaxe ao frame na tela.
          </p>
          <SocialLinks />
          <span className="film-rule mt-10" aria-hidden="true" />
        </header>
      </Reveal>

      <Reveal delay={60}>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary mb-4">
              Como trabalho
            </h2>
            <div className="space-y-4 text-theme-secondary leading-relaxed text-[0.975rem]">
              <p>
                Prefiro abstrações finas e ownership explícito. Quando o problema exige velocidade,
                previsibilidade e portabilidade, construo a camada nativa em vez de encapsular uma
                stack web.
              </p>
              <p>
                Os projetos formam um ecossistema coerente: Mikasa para expressar lógica, Mocida para
                interface e Mocidad para o produto final do jogo.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5 lg:pl-6 lg:border-l hairline">
            <p className="font-display text-lg font-medium text-theme-primary">{SITE_NAME}</p>
            <p className="text-theme-muted text-sm mt-1 mb-4">{SITE_ROLE_PT}</p>
            <p className="text-theme-secondary text-sm leading-relaxed mb-5">
              Rust, C, C++ e TypeScript no dia a dia. SDL3 na renderização. Ênfase em desempenho sem
              sacrificar a experiência de desenvolvimento.
            </p>
            <SocialLinks variant="stack" />
          </aside>
        </section>
      </Reveal>

      <section className="mb-14 sm:mb-16">
        <Reveal>
          <div className="mb-6 pb-4">
            <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
              Áreas de foco
            </h2>
            <span className="film-rule mt-4 max-w-sm" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {strengths.map((item, i) => (
            <Reveal key={item.title} delay={i * 90} className={i > 0 ? 'md:border-l md:pl-6 hairline' : ''}>
              <h3 className="text-sm font-semibold tracking-tight text-theme-primary mb-2">
                {item.title}
              </h3>
              <p className="text-theme-muted text-sm leading-relaxed">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="mb-14 sm:mb-16">
          <div className="mb-6 pb-4">
            <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
              Stack
            </h2>
            <span className="film-rule mt-4 max-w-sm" aria-hidden="true" />
          </div>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border hairline text-theme-secondary text-sm"
              >
                <SkillIcon name={skill} />
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <section className="mb-14 sm:mb-16">
        <Reveal>
          <div className="mb-6 pb-4">
            <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
              Projetos em destaque
            </h2>
            <span className="film-rule mt-4 max-w-sm" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x hairline border hairline rounded-md overflow-hidden">
          {featured.map((item, i) => (
            <Reveal key={item.href} delay={i * 80}>
              <Link
                href={item.href}
                className="group block p-5 sm:p-6 hover:bg-theme-surface transition-colors h-full"
              >
                <h3 className="font-display text-lg font-medium text-theme-primary mb-1.5">
                  {item.title}
                </h3>
                <p className="text-theme-muted text-sm leading-snug">{item.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="pt-2 pb-4">
          <div className="mb-5 pb-4">
            <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
              Contato
            </h2>
            <span className="film-rule mt-4 max-w-sm" aria-hidden="true" />
          </div>
          <p className="text-theme-secondary mb-6 max-w-xl text-[0.975rem] leading-relaxed">
            Disponível para conversas sobre linguagens, engines nativas e toolkits desktop.
          </p>
          <div className="flex flex-col xs:flex-row flex-wrap gap-3">
            {socialLinks.map((link, i) => (
              <Button key={link.href} asChild variant={i === 0 ? 'primary' : 'secondary'} className="min-h-11">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </Button>
            ))}
            <Button variant="secondary" asChild className="min-h-11">
              <Link href="/#projetos">Ver projetos</Link>
            </Button>
          </div>
        </section>
      </Reveal>
    </main>
  )
}
