import { socialLinks } from '@/lib/site'

type SocialLinksProps = {
  className?: string
  linkClassName?: string
  /** Quieter text links (hero/footer) vs. denser contact row */
  variant?: 'inline' | 'stack'
}

export default function SocialLinks({
  className = '',
  linkClassName = 'link-quiet text-sm font-medium',
  variant = 'inline',
}: SocialLinksProps) {
  return (
    <ul
      className={
        variant === 'inline'
          ? `flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`
          : `flex flex-col gap-2 ${className}`
      }
    >
      {socialLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
