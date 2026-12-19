import React, { useState, useEffect } from 'react';
import { Layout } from '../app/layout';
import { HomePage } from '../app/page';
import { ArticlePage } from '../app/article/[slug]/page';
import { NewsPage } from '../app/news/page';
import { GuidesPage } from '../app/guides/page';
import { CategoryPage } from '../app/category/[slug]/page';
import { SearchPage } from '../app/search/page';
import { AboutPage } from '../app/about/page';
import { ContactPage } from '../app/contact/page';
import { NotFound } from '../app/not-found';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [routeParam, setRouteParam] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash || hash === 'home') {
        setCurrentRoute('home');
        setRouteParam(null);
      } else if (hash.startsWith('article/')) {
        const slug = hash.replace('article/', '').split('?')[0];
        setCurrentRoute('article');
        setRouteParam(slug);
      } else if (hash.startsWith('category/')) {
        const slug = hash.replace('category/', '').split('?')[0];
        setCurrentRoute('category');
        setRouteParam(slug);
      } else if (hash === 'news') {
        setCurrentRoute('news');
        setRouteParam(null);
      } else if (hash === 'guides') {
        setCurrentRoute('guides');
        setRouteParam(null);
      } else if (hash.startsWith('search')) {
        setCurrentRoute('search');
        setRouteParam(hash);
      } else if (hash === 'about') {
        setCurrentRoute('about');
        setRouteParam(null);
      } else if (hash === 'contact') {
        setCurrentRoute('contact');
        setRouteParam(null);
      } else {
        setCurrentRoute('not-found');
        setRouteParam(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    if (window.location.hash) {
      handleHashChange();
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: string) => {
    window.location.hash = route === 'home' ? '' : route;
    setCurrentRoute(route.split('/')[0]);
    if (route.startsWith('article/')) {
      setCurrentRoute('article');
      setRouteParam(route.replace('article/', ''));
    } else if (route.startsWith('category/')) {
      setCurrentRoute('category');
      setRouteParam(route.replace('category/', ''));
    } else {
      setRouteParam(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (slug: string) => {
    handleNavigate(`article/${slug}`);
  };

  const handleSelectCategory = (categorySlug: string) => {
    handleNavigate(`category/${categorySlug}`);
  };

  return (
    <Layout currentRoute={currentRoute} onNavigate={handleNavigate}>
      {currentRoute === 'home' && <HomePage onSelectArticle={handleSelectArticle} />}
      {currentRoute === 'article' && routeParam && (
        <ArticlePage slug={routeParam} onNavigate={handleNavigate} onSelectCategory={handleSelectCategory} />
      )}
      {currentRoute === 'news' && <NewsPage onSelectArticle={handleSelectArticle} onNavigate={handleNavigate} />}
      {currentRoute === 'guides' && <GuidesPage onSelectArticle={handleSelectArticle} onNavigate={handleNavigate} />}
      {currentRoute === 'category' && routeParam && (
        <CategoryPage slug={routeParam} onSelectArticle={handleSelectArticle} onNavigate={handleNavigate} />
      )}
      {currentRoute === 'search' && <SearchPage onSelectArticle={handleSelectArticle} onNavigate={handleNavigate} />}
      {currentRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {currentRoute === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      {currentRoute === 'not-found' && <NotFound onGoHome={() => handleNavigate('home')} />}
    </Layout>
  );
}
