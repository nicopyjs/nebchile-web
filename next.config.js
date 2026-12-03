/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: se genera en la carpeta "out" (para Cloudflare Pages / Netlify)
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '*.hubspotusercontent-na1.net' },
      { protocol: 'https', hostname: '*.hs-sites.com' }
    ],
  },
}
module.exports = nextConfig
