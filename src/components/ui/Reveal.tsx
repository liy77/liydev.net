'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Extra delay in ms once visible */
  delay?: number
  /** Keep visible after first reveal */
  once?: boolean
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (reduced) {
      node.classList.add('is-visible')
      return
    }

    const markVisible = () => node.classList.add('is-visible')

    // Avoid a blank flash for elements already in view on mount.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      markVisible()
      if (once) return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markVisible()
          if (once) observer.unobserve(node)
        } else if (!once) {
          node.classList.remove('is-visible')
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once, reduced])

  const style = delay
    ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties)
    : undefined

  return (
    <div ref={ref} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  )
}
