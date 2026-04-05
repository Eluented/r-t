import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://rosalindstuition.com'
  const host = 'rosalindstuition.com'
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/api/*'],
      },
    ],
    host,
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
