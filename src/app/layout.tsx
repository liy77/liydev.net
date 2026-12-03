import type { Metadata, Viewport } from 'next'
import { Figtree, Syne } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import Navbar from '@/components/ui/Navbar'
import ThemeProvider from '@/components/ui/ThemeProvider'
import BackgroundMusic from '@/components/ui/BackgroundMusic'
import MediaCredits from '@/components/ui/MediaCredits'

const figtree = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'liy.dev — Portfolio',
  description:
    'Linguagens, toolkits nativos e engines de jogos — projetos de sistemas construídos do zero.',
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
    { media: '(prefers-color-scheme: light)', color: '#e8eef2' },
    { media: '(prefers-color-scheme: dark)', color: '#06120c' },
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
        className={`${figtree.variable} ${syne.variable} font-sans antialiased relative min-h-screen pt-[4.5rem] sm:pt-24`}
      >
        <ThemeProvider>
          <div id="site-bg" aria-hidden="true" />
          <div className="site-atmosphere" aria-hidden="true" />
          <AnimatedBackground />
          <Navbar />
          {children}
          <BackgroundMusic />
          <footer className="relative z-10 px-4 sm:px-6 py-10 text-center text-sm text-theme-muted">
            <p>© {new Date().getFullYear()} liy.dev — sistemas nativos, do parser ao pixel.</p>
            <MediaCredits />
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
