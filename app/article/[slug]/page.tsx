import React, { useEffect, useState } from 'react';
import { getArticleBySlug, getCategories } from '../../../lib/data/index';
import { Article, Category } from '../../../lib/data/types';
import { Breadcrumbs } from '../../../components/site/Breadcrumbs';
import { ArticleBody } from '../../../components/site/ArticleBody';
import { TOC } from '../../../components/site/TOC';
import { Clock, RefreshCw, User, Share2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { NotFound } from '../../not-found';

interface ArticlePageProps {
  slug: string;
  onNavigate: (route: string) => void;
  onSelectCategory: (categorySlug: string) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ slug, onNavigate, onSelectCategory }) => {
  const [article, setArticle] = useState<Article | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    async function load() {
      try {
        const art = await getArticleBySlug(slug);
        if (!art) {
          setArticle(null);
          setLoading(false);
          return;
        }
        setArticle(art);

        const cats = await getCategories();
        const cat = cats.find((c) => c.slug === art.categorySlug) || null;
        setCategory(cat);

        // Update document metadata & JSON-LD
        document.title = `${art.seo.metaTitle ?? art.title} | Tech Guide Everyday`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', art.seo.metaDescription ?? art.excerpt);
        }

        // Inject JSON-LD schema
        const existingScript = document.getElementById('article-json-ld');
        if (existingScript) existingScript.remove();

        const script = document.createElement('script');
        script.id = 'article-json-ld';
        script.type = 'application/ld+json';
        const schemaType = art.type === 'news' ? 'NewsArticle' : 'Article';
        const schema = {
          '@context': 'https://schema.org',
          '@type': schemaType,
          headline: art.title,
          description: art.excerpt,
          image: art.coverImage || '',
          datePublished: art.publishedAt || new Date().toISOString(),
          dateModified: art.updatedAt || art.publishedAt || new Date().toISOString(),
          author: {
            '@type': 'Person',
            name: 'Editorial Team',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Tech Guide Everyday',
            logo: {
              '@type': 'ImageObject',
              url: 'https://techguideeveryday.com/logo.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': window.location.href,
          },
        };
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
      } catch (err) {
        console.error('Error loading article page', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-6 bg-[var(--border)] rounded w-1/3 mb-6" />
        <div className="h-10 bg-[var(--border)] rounded w-3/4 mb-6" />
        <div className="aspect-video bg-[var(--border)] rounded-[var(--radius)] mb-8" />
        <div className="space-y-4">
          <div className="h-4 bg-[var(--border)] rounded w-full" />
          <div className="h-4 bg-[var(--border)] rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (!article) {
    return <NotFound onGoHome={() => onNavigate('home')} />;
  }

  const typeBadgeColors = {
    news: 'bg-blue-50 text-blue-700 border-blue-200',
    guide: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'ai-tool': 'bg-purple-50 text-purple-700 border-purple-200',
    app: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <article className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Breadcrumbs
        items={[
          { label: category?.name || article.categorySlug, href: `category/${article.categorySlug}` },
          { label: article.title },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${typeBadgeColors[article.type] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
          {article.type}
        </span>
        <button
          onClick={() => onSelectCategory(article.categorySlug)}
          className="text-sm font-medium text-[var(--accent)] hover:underline capitalize"
        >
          {category?.name || article.categorySlug}
        </button>
      </div>

      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] mb-6 leading-tight">
        {article.title}
      </h1>

      <p className="text-xl text-[var(--muted)] leading-relaxed mb-8 font-serif italic border-l-4 border-[var(--accent)] pl-6 py-1">
        {article.excerpt}
      </p>

      {/* Article metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border)] mb-8 text-sm text-[var(--muted)]">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5 font-medium text-[var(--text)]">
            <User className="w-4 h-4 text-[var(--accent)]" />
            Editorial Team {/* TODO: author placeholder */}
          </span>
          {article.publishedAt && (
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Published: {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          )}
          {article.updatedAt && (
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Updated: {new Date(article.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          )}
        </div>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)] font-medium transition-colors"
        >
          {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          {copied ? 'Copied' : 'Share'}
        </button>
      </div>

      {article.coverImage && (
        <div className="aspect-video w-full rounded-[var(--radius)] overflow-hidden mb-10 shadow-md bg-[var(--bg)]">
          <img
            src={article.coverImage}
            alt=""
            loading="lazy"
            width={1200}
            height={675}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Table of Contents */}
      <TOC body={article.body} />

      {/* Article Body */}
      <ArticleBody content={article.body} />

      {/* Tags footer */}
      <div className="mt-12 pt-6 border-t border-[var(--border)] flex items-center gap-2 flex-wrap">
        <span className="text-sm font-semibold text-[var(--muted)] mr-2">Tags:</span>
        {article.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 bg-[var(--surface)] border border-[var(--border)] rounded-md text-xs font-medium text-[var(--text)]">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
};
