import React, { useEffect, useState } from 'react';
import { getPublishedArticles, getCategories } from '../lib/data/index';
import { Article, Category, ContentType } from '../lib/data/types';
import { ArticleCard } from '../components/site/ArticleCard';
import { Sparkles, Filter, Search, BookOpen, Newspaper } from 'lucide-react';

interface HomePageProps {
  onSelectArticle: (slug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectArticle }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<ContentType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function loadData() {
      try {
        const [cats, arts] = await Promise.all([
          getCategories(),
          getPublishedArticles({
            categorySlug: selectedCategory === 'all' ? undefined : selectedCategory,
            type: selectedType === 'all' ? undefined : selectedType,
          }),
        ]);
        setCategories(cats);
        // Filter by search query if any
        let filtered = arts;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          filtered = arts.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.excerpt.toLowerCase().includes(q) ||
              a.tags.some((t) => t.toLowerCase().includes(q))
          );
        }
        setArticles(filtered);
      } catch (err) {
        console.error('Failed to load articles', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedCategory, selectedType, searchQuery]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="mb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] mb-6 shadow-xs">
          <Sparkles className="w-4 h-4" />
          <span>Independent Technology Insights</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)] mb-6">
          Practical tech, explained simply
        </h1>
        <p className="text-lg sm:text-xl text-[var(--muted)] leading-relaxed">
          Straightforward guides, honest news, and expert tips to help you master your devices, protect your digital privacy, and use technology with confidence.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="mb-10 bg-[var(--surface)] p-4 sm:p-6 rounded-[var(--radius)] border border-[var(--border)] shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setSelectedType('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedType === 'all' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--border)]/50'}`}
          >
            All Types
          </button>
          <button
            onClick={() => setSelectedType('guide')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1 ${selectedType === 'guide' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--border)]/50'}`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Guides
          </button>
          <button
            onClick={() => setSelectedType('news')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1 ${selectedType === 'news' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--border)]/50'}`}
          >
            <Newspaper className="w-3.5 h-3.5" /> News
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius)] text-sm text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
      </section>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-8 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-[var(--radius)] text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'all' ? 'bg-[var(--text)] text-white' : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'}`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-4 py-2 rounded-[var(--radius)] text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.slug ? 'bg-[var(--text)] text-white' : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Article Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] h-96 animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-20 bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--border)] p-8">
          <h3 className="font-serif text-2xl font-bold mb-2">No articles found</h3>
          <p className="text-[var(--muted)] mb-6">Try adjusting your filters or search query.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedType('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-[var(--accent)] text-white rounded-[var(--radius)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Reset Filters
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
