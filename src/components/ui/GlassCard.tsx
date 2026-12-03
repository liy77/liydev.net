import { ReactNode, CSSProperties } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export default function GlassCard({ children, className = '', style }: GlassCardProps) {
  const hasPadding = /\bp-[\w[\]/.-]+/.test(className)
  return (
    <div className={`glass-card ${hasPadding ? '' : 'p-5 sm:p-6'} ${className}`.trim()} style={style}>
      {children}
    </div>
  )
}
