'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion'

type HeroStageProps = {
  children: ReactNode
  className?: string
}

/**
 * Filmic hero shell: subtle media parallax + letterbox bars as the section exits.
 * Disabled entirely when prefers-reduced-motion is set.
 */
export default function HeroStage({ children, className = '' }: HeroStageProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      el.style.setProperty('--hero-shift', '0px')
      el.style.setProperty('--hero-fade', '1')
      el.style.setProperty('--letterbox', '0px')
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const height = Math.max(rect.height, 1)
      const scrolled = Math.min(Math.max(-rect.top, 0), height)
      const progress = scrolled / height

      el.style.setProperty('--hero-shift', `${(progress * height * 0.18).toFixed(1)}px`)
      el.style.setProperty('--hero-fade', `${(1 - progress * 0.55).toFixed(3)}`)
      el.style.setProperty('--letterbox', `${(progress * 3.25).toFixed(2)}vh`)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <section
      ref={ref}
      className={`hero-stage relative min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] flex items-end overflow-hidden ${className}`.trim()}
    >
      <div className="film-letterbox film-letterbox--top" aria-hidden="true" />
      <div className="film-letterbox film-letterbox--bottom" aria-hidden="true" />
      {children}
    </section>
  )
}
