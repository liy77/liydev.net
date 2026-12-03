import Link from 'next/link'
import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import SkillIcon from '@/components/ui/SkillIcon'

export const metadata: Metadata = {
  title: 'Sobre',
  description:
    'Brian Rhudy, estudante de Ciência da Computação — linguagens, UI nativa e engines. Mikasa, Mocida e Mocidad.',
}

const strengths = [
  {
    title: 'Linguagens & toolchains',
    body: 'Parser, transpile, interpretador e DX — do AST ao binário, com feedback rápido no loop de desenvolvimento.',
  },
  {
    title: 'UI nativa',
    body: 'Interfaces sem web stack: C/SDL3, bindings Rust e UI declarativa (MUI) para editores e apps desktop.',
  },
  {
    title: 'Engines & runtime',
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
    blurb: 'Linguagem → Rust + interpretador Astra',
  },
  {
    href: '/projects/mocida',
    title: 'Mocida',
    blurb: 'Toolkit de UI nativo em C/SDL3',
  },
  {
    href: '/projects/mocidad',
    title: 'Mocidad',
    blurb: 'Engine 2D + editor nativo',
  },
]

export default function AboutPage() {
  return (
    <main className="page-shell py-12 sm:py-16 lg:py-20">
      <header className="max-w-3xl mb-14 sm:mb-16 pb-10 border-b hairline">
        <p className="section-label mb-4">Perfil · liy.dev</p>
        <h1 className="font-display text-[clamp(2.25rem,5.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-theme-primary mb-5">
          Brian Rhudy
        </h1>
        <p className="text-theme-secondary text-base sm:text-lg leading-relaxed max-w-2xl">
          Estudante de Ciência da Computação e desenvolvedor de sistemas. Foco em software que
          controla a máquina de verdade: toolchains, toolkits sem browser e runtimes de jogo.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14 sm:mb-16">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary mb-4">
            Como trabalho
          </h2>
          <div className="space-y-4 text-theme-secondary leading-relaxed text-[0.975rem]">
            <p>
              Prefiro abstrações finas e ownership claro. Se algo precisa ser rápido, previsível e
              portátil, construo a camada — não embrulho uma stack web e chamo de nativo.
            </p>
            <p>
              O fio condutor dos projetos é o mesmo: Mikasa para expressar lógica, Mocida para
              interface, Mocidad para o produto final do jogo. Três peças, um ecossistema.
            </p>
          </div>
        </div>
        <aside className="lg:col-span-5 lg:pl-6 lg:border-l hairline">
          <p className="font-display text-lg font-medium text-theme-primary">Brian Rhudy</p>
          <p className="text-theme-muted text-sm mt-1 mb-4">
            Ciência da Computação · liy.dev
          </p>
          <p className="text-theme-secondary text-sm leading-relaxed">
            Estudante e desenvolvedor. Rust, C e TypeScript no dia a dia. SDL3 na renderização.
            DX que não sacrifica performance.
          </p>
        </aside>
      </section>

      <section className="mb-14 sm:mb-16">
        <div className="mb-6 pb-4 border-b hairline">
          <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
            Forças
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {strengths.map((item, i) => (
            <div key={item.title} className={i > 0 ? 'md:border-l md:pl-6 hairline' : ''}>
              <h3 className="text-sm font-semibold tracking-tight text-theme-primary mb-2">
                {item.title}
              </h3>
              <p className="text-theme-muted text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 sm:mb-16">
        <div className="mb-6 pb-4 border-b hairline">
          <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
            Stack
          </h2>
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

      <section className="mb-14 sm:mb-16">
        <div className="mb-6 pb-4 border-b hairline">
          <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
            Em destaque
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x hairline border hairline rounded-md overflow-hidden">
          {featured.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block p-5 sm:p-6 hover:bg-theme-surface transition-colors"
            >
              <h3 className="font-display text-lg font-medium text-theme-primary mb-1.5">
                {item.title}
              </h3>
              <p className="text-theme-muted text-sm leading-snug">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-2 pb-4">
        <div className="mb-5 pb-4 border-b hairline">
          <h2 className="font-display text-2xl font-medium tracking-tight text-theme-primary">
            Contato
          </h2>
        </div>
        <p className="text-theme-secondary mb-6 max-w-xl text-[0.975rem] leading-relaxed">
          Aberto a conversas sobre linguagens, engines nativas e toolkits sem web stack.
        </p>
        <div className="flex flex-col xs:flex-row flex-wrap gap-3">
          <Button asChild className="min-h-11">
            <a href="https://github.com/liy77" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
          <Button variant="secondary" asChild className="min-h-11">
            <Link href="/">Ver projetos</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
