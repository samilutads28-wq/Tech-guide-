import { mockArticles, mockCategories } from '../lib/data/mock';

export interface SitemapEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export default async function sitemap(): Promise<SitemapEntry[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const staticRoutes: SitemapEntry[] = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/news`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/guides`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const categoryRoutes: SitemapEntry[] = mockCategories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // PUBLISHED articles only, drafts NOT included
  const publishedArticles = mockArticles.filter((art) => art.status === 'published');
  const articleRoutes: SitemapEntry[] = publishedArticles.map((art) => ({
    url: `${baseUrl}/article/${art.slug}`,
    lastModified: art.updatedAt || art.publishedAt || new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
