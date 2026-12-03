import type { Metadata, Viewport } from 'next'
import { Figtree, Newsreader } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/ui/Navbar'
import ThemeProvider from '@/components/ui/ThemeProvider'
import BackgroundMusic from '@/components/ui/BackgroundMusic'
import MediaCredits from '@/components/ui/MediaCredits'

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
    default: 'Brian Rhudy — liy.dev',
    template: '%s · Brian Rhudy',
  },
  description:
    'Brian Rhudy, estudante de Ciência da Computação. Linguagens, toolkits nativos e engines construídos do zero.',
  authors: [{ name: 'Brian Rhudy', url: 'https://liy.dev' }],
  creator: 'Brian Rhudy',
  icons: {
    icon: '/favicon.svg',
  },
  appleWebApp: {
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
            <div className="page-shell py-10 sm:py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-theme-muted">
              <p>© {new Date().getFullYear()} Brian Rhudy · liy.dev</p>
              <p className="text-theme-muted/80">Ciência da Computação — do parser ao pixel.</p>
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
