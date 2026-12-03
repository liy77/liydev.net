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
        className="border-b backdrop-blur-md"
        style={{
          background: 'color-mix(in srgb, var(--background-start) 78%, transparent)',
          borderColor: 'color-mix(in srgb, var(--text-primary) 10%, transparent)',
        }}
      >
        <div className="max-w-6xl mx-auto h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-theme-primary hover:opacity-90 transition-opacity"
            onClick={() => setOpen(false)}
          >
            liy.dev
          </Link>

          <nav className="hidden sm:flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-theme-secondary hover:text-theme-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-sm text-theme-muted hover:text-theme-primary transition-colors"
            >
              Admin
            </Link>
            <ThemeToggle />
          </nav>

          <div className="flex sm:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border text-theme-primary"
              style={{ borderColor: 'color-mix(in srgb, var(--text-primary) 14%, transparent)' }}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {open ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            className="sm:hidden border-t px-4 py-3 flex flex-col gap-1"
            style={{ borderColor: 'color-mix(in srgb, var(--text-primary) 10%, transparent)' }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 text-base text-theme-secondary hover:text-theme-primary"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="py-2.5 text-base text-theme-muted hover:text-theme-primary"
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
