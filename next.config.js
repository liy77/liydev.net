/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['better-sqlite3'],
    outputFileTracingIncludes: {
      '/*': ['./node_modules/better-sqlite3/**/*'],
      '/api/**/*': ['./node_modules/better-sqlite3/**/*'],
      '/projects/**/*': ['./node_modules/better-sqlite3/**/*'],
      '/admin/**/*': ['./node_modules/better-sqlite3/**/*'],
    },
  },
  images: {
    formats: ['image/webp'],
  },
}

module.exports = nextConfig
