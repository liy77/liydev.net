import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-3 xs:px-4 sm:px-6 py-3 sm:py-4 pointer-events-auto">
      <div className="max-w-6xl mx-auto relative">
        <div className="glass-card px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 pointer-events-auto">
          <Link
            href="/"
            className="font-display text-lg sm:text-xl font-bold text-gradient pointer-events-auto relative z-10 shrink-0 tracking-tight"
          >
            liy.dev
          </Link>

          <div className="flex items-center gap-2.5 xs:gap-3 sm:gap-6 pointer-events-auto relative z-10">
            <Link
              href="/#projetos"
              className="text-sm text-theme-secondary hover:text-theme-primary transition-colors pointer-events-auto"
            >
              Projetos
            </Link>
            <Link
              href="/about"
              className="text-sm text-theme-secondary hover:text-theme-primary transition-colors pointer-events-auto"
            >
              Sobre
            </Link>
            <Link
              href="/admin"
              className="hidden xs:inline-flex text-sm px-2.5 sm:px-3 py-1.5 rounded-lg bg-theme-surface border border-theme-border text-theme-secondary hover:text-theme-primary transition-colors pointer-events-auto"
            >
              Admin
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
