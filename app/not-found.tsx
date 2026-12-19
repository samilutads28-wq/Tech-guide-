import React from 'react';
import { FileQuestion, Home } from 'lucide-react';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md bg-[var(--surface)] p-8 sm:p-12 rounded-[var(--radius)] border border-[var(--border)] shadow-xs">
        <div className="w-16 h-16 bg-[var(--bg)] text-[var(--accent)] rounded-full flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[var(--text)] mb-3">Page Not Found</h1>
        <p className="text-[var(--muted)] text-sm mb-8 leading-relaxed">
          The page or article you are looking for does not exist, has been moved, or is currently in draft mode.
        </p>
        <button
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-[var(--radius)] font-medium text-sm transition-colors shadow-sm"
        >
          <Home className="w-4 h-4" />
          Return to Home
        </button>
      </div>
    </div>
  );
};
