import React from 'react';
import { Article } from '../../lib/data/types';
import { Clock, ArrowRight } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelectArticle: (slug: string) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelectArticle }) => {
  const typeBadgeColors = {
    news: 'bg-blue-50 text-blue-700 border-blue-200',
    guide: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'ai-tool': 'bg-purple-50 text-purple-700 border-purple-200',
    app: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <article className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group">
      {article.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden bg-[var(--bg)]">
          <img
            src={article.coverImage}
            alt=""
            loading="lazy"
            width={800}
            height={450}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border backdrop-blur-md bg-white/90 ${typeBadgeColors[article.type] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
              {article.type}
            </span>
          </div>
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 text-xs text-[var(--muted)] mb-3">
          {article.publishedAt && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(article.publishedAt)}
            </span>
          )}
          <span>&bull;</span>
          <span className="capitalize">{article.categorySlug.replace('-', ' ')}</span>
        </div>

        <h3 className="font-serif text-xl font-bold text-[var(--text)] mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors">
          <a
            href={`/article/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectArticle(article.slug);
            }}
            className="no-underline text-inherit focus:outline-none"
          >
            {article.title}
          </a>
        </h3>

        <p className="text-[var(--muted)] text-sm line-clamp-3 mb-6 flex-grow">
          {article.excerpt}
        </p>

        <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between">
          <a
            href={`/article/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectArticle(article.slug);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] group-hover:underline"
          >
            Read article
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="flex gap-1.5 flex-wrap">
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-[var(--bg)] rounded-md text-xs text-[var(--muted)] font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
