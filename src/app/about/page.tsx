import Link from 'next/link'
import type { Metadata } from 'next'
import GlassCard from '@/components/ui/GlassCard'
import Button from '@/components/ui/Button'
import SkillIcon from '@/components/ui/SkillIcon'

export const metadata: Metadata = {
  title: 'Sobre | liy.dev',
  description:
    'Desenvolvedor de sistemas: linguagens, UI nativa e engines de jogos. Mikasa, Mocida e Mocidad.',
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

const socialLinks = [{ name: 'GitHub', url: 'https://github.com/liy77' }]

export default function AboutPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 py-10 sm:py-14 max-w-5xl mx-auto">
      <section className="mb-10 sm:mb-14 max-w-3xl">
        <p className="section-label mb-3 animate-fade-in text-on-bg">Perfil</p>
        <h1 className="font-display text-[clamp(2.2rem,6vw,3.75rem)] font-bold leading-[1.05] mb-4 sm:mb-5 animate-slide-up text-on-bg">
          <span className="text-gradient">liy.dev</span>
        </h1>
        <p
          className="font-display text-xl sm:text-2xl text-theme-primary leading-snug mb-4 animate-slide-up text-on-bg"
          style={{ animationDelay: '60ms' }}
        >
          Desenvolvedor de sistemas — linguagens, UI nativa e engines.
        </p>
        <p
          className="text-theme-secondary text-base sm:text-lg leading-relaxed animate-slide-up text-on-bg max-w-2xl"
          style={{ animationDelay: '120ms' }}
        >
          Foco em software que controla a máquina de verdade: toolchains, toolkits sem browser e
          runtimes de jogo. Cada projeto cobre a pilha inteira — da sintaxe ao frame na tela.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.85fr] gap-4 sm:gap-6 mb-8 sm:mb-10">
        <GlassCard className="animate-slide-up">
          <h2 className="font-display text-xl font-semibold mb-4 text-theme-primary">Como trabalho</h2>
          <p className="text-theme-secondary leading-relaxed mb-4">
            Prefiro abstrações finas e ownership claro. Se algo precisa ser rápido, previsível e
            portátil, construo a camada — não embrulho uma stack web e chamo de nativo.
          </p>
          <p className="text-theme-secondary leading-relaxed">
            O fio condutor dos projetos é o mesmo: Mikasa para expressar lógica, Mocida para
            interface, Mocidad para o produto final do jogo. Três peças, um ecossistema.
          </p>
        </GlassCard>

        <GlassCard
          className="animate-slide-up flex flex-col justify-center"
          style={{ animationDelay: '80ms' }}
        >
          <div
            className="relative w-20 h-20 mb-4 rounded-2xl overflow-hidden flex items-center justify-center text-3xl font-display font-bold text-white"
            style={{
              background:
                'linear-gradient(145deg, color-mix(in srgb, var(--accent-blue) 85%, #0f172a), color-mix(in srgb, var(--accent-purple) 75%, #0f172a))',
            }}
          >
            L
          </div>
          <h3 className="font-display text-lg font-semibold text-theme-primary">liy</h3>
          <p className="text-theme-muted text-sm mt-1">Systems · languages · native UI</p>
          <p className="text-theme-secondary text-sm mt-4 leading-relaxed">
            Rust, C e TypeScript no dia a dia. SDL3 na renderização. DX que não sacrifica
            performance.
          </p>
        </GlassCard>
      </div>

      <section className="mb-8 sm:mb-10">
        <h2 className="font-display text-2xl font-semibold mb-4 sm:mb-5 text-theme-primary text-on-bg">
          Forças
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {strengths.map((item, index) => (
            <GlassCard
              key={item.title}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <h3 className="font-display text-base font-semibold mb-2 text-theme-primary">
                {item.title}
              </h3>
              <p className="text-theme-secondary text-sm leading-relaxed">{item.body}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <GlassCard className="mb-8 sm:mb-10 animate-slide-up" style={{ animationDelay: '120ms' }}>
        <h2 className="font-display text-xl font-semibold mb-5 text-theme-primary">
          Stack & interesses
        </h2>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-theme-surface border border-theme-border text-theme-secondary text-sm hover:border-theme-secondary transition-colors"
            >
              <SkillIcon name={skill} />
              {skill}
            </span>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mb-8 sm:mb-10 animate-slide-up" style={{ animationDelay: '160ms' }}>
        <h2 className="font-display text-xl font-semibold mb-4 text-theme-primary">Em destaque</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {featured.map((item) => (
            <Link key={item.href} href={item.href} className="group block">
              <div className="p-4 rounded-xl bg-theme-surface border border-theme-border hover:border-theme-secondary transition-colors h-full">
                <h3 className="font-display font-semibold text-theme-primary group-hover:text-gradient transition-all">
                  {item.title}
                </h3>
                <p className="text-theme-muted text-sm mt-1.5 leading-snug">{item.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        <h2 className="font-display text-xl font-semibold mb-3 text-theme-primary">Contato</h2>
        <p className="text-theme-secondary mb-6 max-w-xl">
          Aberto a conversas sobre linguagens, engines nativas e toolkits sem web stack.
        </p>
        <div className="flex flex-col xs:flex-row flex-wrap gap-3">
          {socialLinks.map((link) => (
            <Button key={link.name} asChild className="min-h-11">
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.name}
              </a>
            </Button>
          ))}
          <Button variant="secondary" asChild className="min-h-11">
            <Link href="/">Ver projetos</Link>
          </Button>
        </div>
      </GlassCard>
    </main>
  )
}
