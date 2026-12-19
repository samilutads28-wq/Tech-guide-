import React, { useEffect } from 'react';
import { Breadcrumbs } from '../../components/site/Breadcrumbs';
import { Shield, Sparkles } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (route: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'About Us | Tech Guide Everyday';
  }, []);

  // TODO: owner to replace with final text
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Breadcrumbs items={[{ label: 'About' }]} onNavigate={onNavigate} />

      <header className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] mb-4">
          <Shield className="w-4 h-4" />
          <span>About Our Publication</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] mb-4">
          Tech Guide Everyday
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto">
          Practical technology guidance, honest news, and straightforward tutorials for everyday digital life.
        </p>
      </header>

      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-8 sm:p-12 shadow-xs space-y-6 text-[var(--text)]/90 text-base sm:text-lg leading-relaxed font-sans">
        {/* TODO: owner to replace with final text */}
        <p>
          Technology should empower you, not frustrate you. Yet every day, users are bombarded with confusing jargon, overly complex software updates, and security alerts that raise anxiety without offering clear solutions.
        </p>
        <p>
          Tech Guide Everyday was founded to cut through the noise. We break down smartphones, data connectivity, privacy settings, and modern AI tools into plain, actionable advice that anyone can follow in minutes.
        </p>
        <p>
          Our mission is to provide independent, unbiased, and reliable resources that help you master your digital devices with confidence and peace of mind.
        </p>
        <div className="pt-6 border-t border-[var(--border)] text-xs text-[var(--muted)] italic">
          &ldquo;TODO: owner to replace with final text&rdquo;
        </div>
      </div>
    </div>
  );
};
