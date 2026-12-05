import type { MetadataRoute } from 'next';
import { CANONICAL_DOMAIN } from '@/lib/seo';
import { LOCATIONS } from '@/lib/config/location-data';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    '',
    '/pricing',
    '/trainers',
    '/gallery',
    '/free-trial',
    '/transformations',
    '/about',
    '/faq',
    '/contact',
    '/locations',
    '/blog',
    '/privacy',
    '/terms',
    '/disclaimer',
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${CANONICAL_DOMAIN}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/free-trial' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/free-trial' || route === '/pricing' ? 0.9 : 0.7,
  }));

  for (const loc of LOCATIONS) {
    entries.push({
      url: `${CANONICAL_DOMAIN}/locations/${loc.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  for (const post of BLOG_ARTICLES) {
    entries.push({
      url: `${CANONICAL_DOMAIN}/blog/${post.slug}`,
      lastModified: new Date(post.publishedDateIso),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
