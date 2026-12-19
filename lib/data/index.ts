import { Article, Category, ContentType } from './types';
import { mockArticles, mockCategories } from './mock';

export interface GetArticlesOptions {
  categorySlug?: string;
  type?: ContentType;
  tag?: string;
  limit?: number;
}

export async function getPublishedArticles(opts?: GetArticlesOptions): Promise<Article[]> {
  // Simulate async delay
  await new Promise((resolve) => setTimeout(resolve, 20));

  let results = mockArticles.filter((article) => article.status === 'published');

  if (opts?.categorySlug) {
    results = results.filter((a) => a.categorySlug === opts.categorySlug);
  }

  if (opts?.type) {
    results = results.filter((a) => a.type === opts.type);
  }

  if (opts?.tag) {
    results = results.filter((a) => a.tags.map(t => t.toLowerCase()).includes(opts.tag!.toLowerCase()));
  }

  // Sort by publishedAt descending
  results.sort((a, b) => {
    const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return timeB - timeA;
  });

  if (opts?.limit && opts.limit > 0) {
    results = results.slice(0, opts.limit);
  }

  return results;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  await new Promise((resolve) => setTimeout(resolve, 20));
  const article = mockArticles.find((a) => a.slug === slug);
  if (!article) return null;
  return article;
}

export async function getCategories(): Promise<Category[]> {
  await new Promise((resolve) => setTimeout(resolve, 20));
  return mockCategories;
}
