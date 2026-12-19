import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-4 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium text-[var(--muted)] tracking-wide">Loading…</span>
      </div>
    </div>
  );
}
