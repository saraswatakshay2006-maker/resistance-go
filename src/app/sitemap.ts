import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://resistance-go.vercel.app';

  // List of all clean, unique, and non-query-parameter URLs in the app
  const routes = [
    '',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/dashboard',
    '/analytics',
    '/break-resistance',
    '/calendar',
    '/check-in',
    '/history',
    '/profile',
    '/reflection',
    '/settings',
    '/timeline',
  ];

  const sitemapEntries = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Ensure uniqueness by creating a Set of URLs if there were duplicates
  const uniqueUrls = new Map(sitemapEntries.map(entry => [entry.url, entry]));

  return Array.from(uniqueUrls.values());
}
