import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    // The wildcard permits search, user-fetch and training crawlers on public pages.
    // Keep /api/ disallowed for every crawler. Training access remains Joe's decision;
    // CDN policies are separate and must be reviewed in Cloudflare, not bypassed here.
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://www.yourofficespace.au/sitemap.xml',
  }
}
