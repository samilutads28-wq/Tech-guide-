import React from 'react';
import { Shield, Github, Twitter, Rss } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[var(--radius)] bg-[var(--accent)] text-white flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-serif font-bold text-lg text-[var(--text)]">Tech Guide Everyday</span>
          </div>

          <p className="text-sm text-[var(--muted)] text-center md:text-left">
            &copy; {new Date().getFullYear()} Tech Guide Everyday. Practical technology guides and news. All rights reserved.
          </p>

          {/* Space reserved for social links later */}
          <div className="flex items-center gap-4 text-[var(--muted)]">
            <span className="text-xs uppercase tracking-wider font-semibold text-[var(--muted)]/70">Connect:</span>
            <a href="#social" aria-label="Twitter" onClick={(e) => e.preventDefault()} className="hover:text-[var(--accent)] transition-colors p-2 rounded-[var(--radius)] hover:bg-[var(--bg)]">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#social" aria-label="GitHub" onClick={(e) => e.preventDefault()} className="hover:text-[var(--accent)] transition-colors p-2 rounded-[var(--radius)] hover:bg-[var(--bg)]">
              <Github className="w-4 h-4" />
            </a>
            <a href="#social" aria-label="RSS Feed" onClick={(e) => e.preventDefault()} className="hover:text-[var(--accent)] transition-colors p-2 rounded-[var(--radius)] hover:bg-[var(--bg)]">
              <Rss className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
