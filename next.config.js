/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep better-sqlite3 external, but force-trace the native binary into every
    // serverless function that may open the DB (Vercel temp/local builds omit it otherwise).
    serverComponentsExternalPackages: ['better-sqlite3'],
    outputFileTracingIncludes: {
      '/': [
        './node_modules/better-sqlite3/**/*',
        './node_modules/bindings/**/*',
        './node_modules/file-uri-to-path/**/*',
      ],
      '/about': ['./node_modules/better-sqlite3/**/*'],
      '/admin': ['./node_modules/better-sqlite3/**/*'],
      '/admin/login': ['./node_modules/better-sqlite3/**/*'],
      '/admin/projects': ['./node_modules/better-sqlite3/**/*'],
      '/admin/projects/new': ['./node_modules/better-sqlite3/**/*'],
      '/admin/projects/[id]/edit': ['./node_modules/better-sqlite3/**/*'],
      '/admin/settings': ['./node_modules/better-sqlite3/**/*'],
      '/api/auth/login': ['./node_modules/better-sqlite3/**/*'],
      '/api/auth/logout': ['./node_modules/better-sqlite3/**/*'],
      '/api/auth/me': ['./node_modules/better-sqlite3/**/*'],
      '/api/projects': ['./node_modules/better-sqlite3/**/*'],
      '/api/projects/[id]': ['./node_modules/better-sqlite3/**/*'],
      '/api/projects/reorder': ['./node_modules/better-sqlite3/**/*'],
      '/api/settings': ['./node_modules/better-sqlite3/**/*'],
      '/api/theme-presets': ['./node_modules/better-sqlite3/**/*'],
      '/api/upload': ['./node_modules/better-sqlite3/**/*'],
      '/projects/[slug]': ['./node_modules/better-sqlite3/**/*'],
    },
  },
  images: {
    formats: ['image/webp'],
  },
}

module.exports = nextConfig
