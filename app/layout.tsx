import React from 'react';
import { Header } from '../components/site/Header';
import { Footer } from '../components/site/Footer';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute?: string;
  onNavigate?: (route: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute = 'home', onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white">
      {/* Skip-to-content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent)] focus:text-white focus:rounded-[var(--radius)] focus:shadow-md"
      >
        Skip to main content
      </a>

      <Header currentRoute={currentRoute} onNavigate={onNavigate} />

      <main id="main-content" className="flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
};
