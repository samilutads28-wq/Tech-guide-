import React, { useEffect, useState } from 'react';
import { getPublishedArticles } from '../../lib/data/index';
import { Article } from '../../lib/data/types';
import { ArticleCard } from '../../components/site/ArticleCard';
import { Breadcrumbs } from '../../components/site/Breadcrumbs';
import { Search, Sparkles } from 'lucide-react';

interface SearchPageProps {
  onSelectArticle: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ onSelectArticle, onNavigate }) => {
  const [query, setQuery] = useState<string>('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Parse query param ?q= from URL hash or search
    const parseQueryFromUrl = () => {
      const fullUrl = window.location.href;
      const qIndex = fullUrl.indexOf('q=');
      if (qIndex !== -1) {
        const rawQuery = decodeURIComponent(fullUrl.substring(qIndex + 2).split('&')[0]);
        return rawQuery;
      }
      return '';
    };

    const initialQ = parseQueryFromUrl();
    setQuery(initialQ);

    async function searchArticles(searchTerm: string) {
      setLoading(true);
      try {
        const allPublished = await getPublishedArticles();
        if (!searchTerm.trim()) {
          setArticles(allPublished);
        } else {
          const q = searchTerm.toLowerCase();
          const filtered = allPublished.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.excerpt.toLowerCase().includes(q) ||
              a.tags.some((t) => t.toLowerCase().includes(q)) ||
              a.body.toLowerCase().includes(q)
          );
          setArticles(filtered);
        }
      } catch (err) {
        console.error('Search error', err);
      } finally {
        setLoading(false);
      }
    }

    searchArticles(initialQ);
    document.title = initialQ ? `Search: ${initialQ} | Tech Guide Everyday` : 'Search Articles | Tech Guide Everyday';

    // Ensure noindex robots meta for search
    let robotMeta = document.querySelector('meta[name="robots"]');
    if (robotMeta) {
      robotMeta.setAttribute('content', 'noindex, nofollow');
    }
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.hash = `search?q=${encodeURIComponent(query)}`;
    // Trigger reload/filter
    getPublishedArticles().then((all) => {
      const q = query.toLowerCase();
      const filtered = all.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
      setArticles(filtered);
    });
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <Breadcrumbs items={[{ label: 'Search' }]} onNavigate={onNavigate} />

      <header className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)] mb-6">
          Search Articles
        </h1>
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <label htmlFor="search-input" className="sr-only">Search technical guides and news</label>
          <Search className="absolute left-4 w-5 h-5 text-[var(--muted)]" />
          <input
            id="search-input"
            type="text"
            aria-label="Search articles"
            placeholder="Search by topic, keyword, or tag..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-28 py-3.5 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] text-base text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] shadow-sm"
          />
          <button
            type="submit"
            className="absolute right-2 px-5 py-2 bg-[var(--accent)] text-white rounded-md font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Search
          </button>
        </form>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="p-16 text-center bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--border)] max-w-xl mx-auto">
          <h3 className="font-serif text-2xl font-bold mb-2">No results for &apos;{query}&apos;</h3>
          <p className="text-[var(--muted)] text-sm mb-6">Try checking your spelling or searching with broader keywords.</p>
          <button
            onClick={() => {
              setQuery('');
              getPublishedArticles().then(setArticles);
            }}
            className="px-4 py-2 bg-[var(--accent)] text-white rounded-[var(--radius)] text-sm font-medium"
          >
            View All Articles
          </button>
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
