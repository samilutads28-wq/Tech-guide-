import React from 'react';
import { Shield, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentRoute?: string;
  onNavigate?: (route: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute = 'home', onNavigate }) => {
  const handleNav = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.location.hash = route === 'home' ? '' : route;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNav(e, 'home')}
          className="flex items-center gap-3 group text-[var(--text)] no-underline"
        >
          <div className="w-10 h-10 rounded-[var(--radius)] bg-[var(--accent)] text-white flex items-center justify-center shadow-sm group-hover:bg-[var(--accent-hover)] transition-colors">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight block">Tech Guide Everyday</span>
            <span className="text-xs text-[var(--muted)] font-medium">Practical tech, explained simply</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a
            href="#home"
            onClick={(e) => handleNav(e, 'home')}
            className={`transition-colors hover:text-[var(--accent)] ${currentRoute === 'home' ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text)]'}`}
          >
            Home
          </a>
          <a
            href="#news"
            onClick={(e) => handleNav(e, 'news')}
            className="transition-colors hover:text-[var(--accent)] text-[var(--text)]"
          >
            News
          </a>
          <a
            href="#guides"
            onClick={(e) => handleNav(e, 'guides')}
            className="transition-colors hover:text-[var(--accent)] text-[var(--text)]"
          >
            Guides
          </a>
          <a
            href="#about"
            onClick={(e) => handleNav(e, 'about')}
            className="transition-colors hover:text-[var(--accent)] text-[var(--text)]"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNav(e, 'contact')}
            className="transition-colors hover:text-[var(--accent)] text-[var(--text)]"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg)] border border-[var(--border)] text-xs font-medium text-[var(--muted)]">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            Phase 1 Edition
          </span>
        </div>
      </div>
    </header>
  );
};
