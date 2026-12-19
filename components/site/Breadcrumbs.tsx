import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate?: (href: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  const handleClick = (e: React.MouseEvent, href?: string) => {
    if (!href) return;
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.hash = href;
    }
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm text-[var(--muted)] flex-wrap">
        <li className="flex items-center gap-2">
          <a
            href="#home"
            onClick={(e) => handleClick(e, 'home')}
            className="hover:text-[var(--accent)] flex items-center gap-1 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-[var(--muted)]/60" />
              {isLast || !item.href ? (
                <span className="text-[var(--text)] font-medium truncate max-w-[240px] sm:max-w-xs" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <a
                  href={`#${item.href}`}
                  onClick={(e) => handleClick(e, item.href)}
                  className="hover:text-[var(--accent)] transition-colors truncate max-w-[200px]"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
