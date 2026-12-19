export type ContentType = "news" | "guide" | "ai-tool" | "app";
export type Status = "draft" | "published" | "archived";

export interface ArticleSeo {
  metaTitle?: string;
  metaDescription?: string;
  focusQuestion?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  status: Status;
  excerpt: string;
  body: string;
  coverImage?: string;
  categorySlug: string;
  tags: string[];
  seo: ArticleSeo;
  publishedAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
}
