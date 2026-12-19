import React, { useState } from 'react';
import { ListTree, ChevronDown, ChevronUp } from 'lucide-react';

interface TOCProps {
  body: string;
}

interface HeadingItem {
  id: string;
  text: string;
}

export const TOC: React.FC<TOCProps> = ({ body }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  // Extract H2 headings from markdown
  const extractHeadings = (markdown: string): HeadingItem[] => {
    const lines = markdown.split('\n');
    const headings: HeadingItem[] = [];
    for (const line of lines) {
      if (line.startsWith('### ') || line.startsWith('## ')) {
        const text = line.replace(/^###?\s+/, '').trim();
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
        headings.push({ id, text });
      }
    }
    return headings;
  };

  const headings = extractHeadings(body);

  if (headings.length === 0) return null;

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside aria-label="Table of contents" className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-5 mb-8 shadow-xs">
      <div className="flex items-center justify-between cursor-pointer" onClick={() => setCollapsed(!collapsed)}>
        <div className="flex items-center gap-2 font-serif font-bold text-base text-[var(--text)]">
          <ListTree className="w-4 h-4 text-[var(--accent)]" />
          <span>Table of Contents</span>
        </div>
        <button aria-label="Toggle table of contents" className="text-[var(--muted)] hover:text-[var(--text)] md:hidden">
          {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      <nav className={`mt-4 transition-all ${collapsed ? 'hidden md:block' : 'block'}`}>
        <ul className="space-y-2 text-sm">
          {headings.map((h, i) => (
            <li key={i}>
              <button
                onClick={() => scrollToHeading(h.id)}
                className="text-left text-[var(--muted)] hover:text-[var(--accent)] transition-colors line-clamp-1 w-full focus:outline-none focus:underline"
              >
                <span className="text-[var(--accent)] font-semibold mr-2">{i + 1}.</span>
                {h.text}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
