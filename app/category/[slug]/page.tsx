import React, { useEffect, useState } from 'react';
import { getCategories, getPublishedArticles } from '../../../lib/data/index';
import { Article, Category } from '../../../lib/data/types';
import { ArticleCard } from '../../../components/site/ArticleCard';
import { Breadcrumbs } from '../../../components/site/Breadcrumbs';
import { Folder } from 'lucide-react';
import { NotFound } from '../../not-found';

interface CategoryPageProps {
  slug: string;
  onSelectArticle: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ slug, onSelectArticle, onNavigate }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        const cats = await getCategories();
        const found = cats.find((c) => c.slug === slug);
        if (!found) {
          setCategory(null);
          setLoading(false);
          return;
        }
        setCategory(found);

        const arts = await getPublishedArticles({ categorySlug: slug });
        setArticles(arts);

        document.title = `${found.name} Articles | Tech Guide Everyday`;
      } catch (err) {
        console.error('Failed to load category', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-8 bg-[var(--border)] rounded w-1/3 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)]" />
          ))}
        </div>
      </div>
    );
  }

  if (!category) {
    return <NotFound onGoHome={() => onNavigate('home')} />;
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <Breadcrumbs items={[{ label: category.name }]} onNavigate={onNavigate} />

      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] mb-4">
          <Folder className="w-4 h-4" />
          <span>Category</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4">
          {category.name}
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-2xl">
          {category.description}
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="p-12 text-center bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--border)]">
          <p className="text-[var(--muted)]">No articles found in this category yet.</p>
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
