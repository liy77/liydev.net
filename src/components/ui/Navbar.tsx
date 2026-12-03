'use client'

import { useState } from 'react'
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '/#projetos', label: 'Projetos' },
  { href: '/about', label: 'Sobre' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className="border-b backdrop-blur-xl"
        style={{
          background: 'color-mix(in srgb, var(--background-start) 82%, transparent)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <div className="page-shell h-14 sm:h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-[1.05rem] sm:text-lg font-medium tracking-tight text-theme-primary"
            onClick={() => setOpen(false)}
          >
            Brian Rhudy
          </Link>

          <nav className="hidden sm:flex items-center gap-8" aria-label="Principal">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.8125rem] font-medium tracking-wide text-theme-secondary hover:text-theme-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <span className="h-4 w-px bg-theme-border/80" aria-hidden="true" />
            <Link
              href="/admin"
              className="text-[0.75rem] font-medium tracking-wide text-theme-muted hover:text-theme-secondary transition-colors"
            >
              Admin
            </Link>
            <ThemeToggle />
          </nav>

          <div className="flex sm:hidden items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-theme-primary"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                {open ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            className="sm:hidden border-t page-shell py-3 flex flex-col"
            style={{ borderColor: 'var(--glass-border)' }}
            aria-label="Mobile"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-[0.9375rem] font-medium text-theme-secondary hover:text-theme-primary border-b hairline last:border-0"
                style={{ borderColor: 'var(--glass-border)' }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="py-3 text-[0.875rem] text-theme-muted hover:text-theme-secondary"
              onClick={() => setOpen(false)}
            >
              Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
