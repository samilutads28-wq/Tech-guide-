import React, { useEffect, useState } from 'react';
import { getArticleBySlug } from '../../lib/data/index';
import { Article } from '../../lib/data/types';
import { ArrowLeft, Clock, Share2, Bookmark, CheckCircle2 } from 'lucide-react';

interface ArticleDetailProps {
  slug: string;
  onBack: () => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({ slug, onBack }) => {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    async function loadArticle() {
      try {
        const data = await getArticleBySlug(slug);
        setArticle(data);
      } catch (err) {
        console.error('Failed to load article', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-8 bg-[var(--border)] rounded w-3/4 mb-6" />
        <div className="aspect-video bg-[var(--border)] rounded-[var(--radius)] mb-8" />
        <div className="space-y-4">
          <div className="h-4 bg-[var(--border)] rounded w-full" />
          <div className="h-4 bg-[var(--border)] rounded w-5/6" />
          <div className="h-4 bg-[var(--border)] rounded w-4/6" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold mb-4">Article Not Found</h1>
        <p className="text-[var(--muted)] mb-8">The article you requested could not be found or is not published.</p>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-white rounded-[var(--radius)] font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <article className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent)] mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to articles
      </button>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="px-3 py-1 bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 rounded-full text-xs font-semibold uppercase tracking-wider">
          {article.type}
        </span>
        <span className="text-sm text-[var(--muted)] capitalize">
          {article.categorySlug.replace('-', ' ')}
        </span>
        {article.publishedAt && (
          <>
            <span className="text-[var(--muted)]">&bull;</span>
            <span className="text-sm text-[var(--muted)] flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {new Date(article.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </>
        )}
      </div>

      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] mb-6 leading-tight">
        {article.title}
      </h1>

      <p className="text-xl text-[var(--muted)] leading-relaxed mb-8 font-serif italic border-l-4 border-[var(--accent)] pl-6 py-1">
        {article.excerpt}
      </p>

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

      <div className="flex items-center justify-between py-4 border-y border-[var(--border)] mb-10 text-sm text-[var(--muted)]">
        <div className="flex items-center gap-2">
          <span>Tags:</span>
          {article.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded-md text-xs font-medium text-[var(--text)]">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)] font-medium transition-colors"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Link Copied' : 'Share'}
          </button>
        </div>
      </div>

      {/* Article Body Content */}
      <div className="prose prose-lg max-w-none text-[var(--text)] leading-relaxed space-y-6 font-sans">
        {article.body.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={idx} className="font-serif text-2xl font-bold text-[var(--text)] mt-8 mb-4">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          return (
            <p key={idx} className="text-base sm:text-lg text-[var(--text)]/90 leading-relaxed">
              {paragraph}
            </p>
          );
        })}
      </div>

      {article.seo?.focusQuestion && (
        <div className="mt-12 p-6 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)]">
          <h4 className="font-serif font-bold text-lg mb-2 text-[var(--accent)]">Key Question Answered</h4>
          <p className="text-sm text-[var(--muted)]">{article.seo.focusQuestion}</p>
        </div>
      )}
    </article>
  );
};
