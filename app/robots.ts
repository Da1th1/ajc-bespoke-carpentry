import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/studio/', '/admin/'],
    },
    sitemap: 'https://ajcbespokecarpentry.com/sitemap.xml',
  }
}
