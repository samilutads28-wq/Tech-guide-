import React, { useEffect, useState } from 'react';
import { getPublishedArticles } from '../../lib/data/index';
import { Article } from '../../lib/data/types';
import { ArticleCard } from '../../components/site/ArticleCard';
import { Breadcrumbs } from '../../components/site/Breadcrumbs';
import { BookOpen } from 'lucide-react';

interface GuidesPageProps {
  onSelectArticle: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({ onSelectArticle, onNavigate }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getPublishedArticles({ type: 'guide' });
        setArticles(data);
        document.title = 'Practical Guides & Tutorials | Tech Guide Everyday';
      } catch (err) {
        console.error('Failed to load guides', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <Breadcrumbs items={[{ label: 'Guides' }]} onNavigate={onNavigate} />

      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] mb-4">
          <BookOpen className="w-4 h-4" />
          <span>Step-by-Step Tutorials</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4">
          Guides
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-2xl">
          Practical, jargon-free walkthroughs to help you configure devices, secure your accounts, and troubleshoot common issues.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="p-12 text-center bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--border)]">
          <p className="text-[var(--muted)]">No guides found at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} onSelectArticle={onSelectArticle} />
          ))}
        </div>
      )}
    </div>
  );
};
