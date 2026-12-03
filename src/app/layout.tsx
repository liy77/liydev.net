import type { Metadata, Viewport } from 'next'
import { Figtree, Newsreader } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/ui/Navbar'
import ThemeProvider from '@/components/ui/ThemeProvider'
import BackgroundMusic from '@/components/ui/BackgroundMusic'
import MediaCredits from '@/components/ui/MediaCredits'
import SocialLinks from '@/components/ui/SocialLinks'
import { SITE_NAME, SITE_ROLE_PT, SITE_SUMMARY_PT } from '@/lib/site'

const figtree = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Ciência da Computação`,
    template: `%s · ${SITE_NAME}`,
  },
  description: `${SITE_NAME}, ${SITE_ROLE_PT.toLowerCase()}. ${SITE_SUMMARY_PT}`,
  authors: [{ name: SITE_NAME, url: 'https://github.com/liy77' }],
  creator: SITE_NAME,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: [{ url: '/favicon.ico' }],
  },
  appleWebApp: {
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f1ed' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0d10' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  const saved = localStorage.getItem('theme')
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
                  const theme = saved || (prefersDark ? 'dark' : 'light')
                  document.documentElement.classList.toggle('dark', theme === 'dark')
                  document.documentElement.classList.toggle('light', theme === 'light')
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body
        className={`${figtree.variable} ${newsreader.variable} font-sans antialiased relative min-h-screen pt-14 sm:pt-16`}
      >
        <ThemeProvider>
          <div id="site-bg" aria-hidden="true" />
          <div className="site-atmosphere" aria-hidden="true" />
          <Navbar />
          {children}
          <BackgroundMusic />
          <footer className="relative z-10 mt-4 border-t hairline">
            <div className="page-shell py-10 sm:py-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between text-sm text-theme-muted">
              <div className="space-y-1">
                <p>© {new Date().getFullYear()} {SITE_NAME}</p>
                <p className="text-theme-muted/80">{SITE_ROLE_PT}</p>
              </div>
              <SocialLinks />
            </div>
            <div className="page-shell pb-8">
              <MediaCredits />
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
