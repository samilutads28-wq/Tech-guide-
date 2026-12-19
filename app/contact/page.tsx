import React, { useEffect, useState } from 'react';
import { Breadcrumbs } from '../../components/site/Breadcrumbs';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Contact Us | Tech Guide Everyday';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Breadcrumbs items={[{ label: 'Contact' }]} onNavigate={onNavigate} />

      <header className="mb-10 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-xl mx-auto">
          Have questions about our guides or suggestions for future technology topics? We would love to hear from you.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Section 2: WhatsApp Click-to-Chat */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-[var(--radius)] bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg mb-2">WhatsApp Chat</h3>
            <p className="text-sm text-[var(--muted)] mb-4">Chat with our editorial team directly on WhatsApp for quick inquiries.</p>
          </div>
          {/* TODO: replace with wa.me/<number> */}
          <a
            href="#whatsapp"
            onClick={(e) => { e.preventDefault(); alert('TODO: replace with wa.me/<number>'); }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[var(--radius)] text-sm font-medium transition-colors"
          >
            Open WhatsApp
          </a>
        </div>

        {/* Section 3: Email Contact */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-[var(--radius)] bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg mb-2">Email Us</h3>
            <p className="text-sm text-[var(--muted)] mb-4">Send us a detailed message via email anytime.</p>
          </div>
          {/* TODO: replace with owner email */}
          <a
            href="mailto:contact@techguideeveryday.com"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-[var(--radius)] text-sm font-medium transition-colors"
          >
            contact@techguideeveryday.com
          </a>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-[var(--radius)] bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
              <Send className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg mb-2">Community & Tips</h3>
            <p className="text-sm text-[var(--muted)] mb-4">Share feedback or suggest device walkthroughs for our team.</p>
          </div>
          <span className="text-xs text-[var(--muted)] italic">TODO: active feedback monitoring</span>
        </div>
      </div>

      {/* Section 1: Contact Form Placeholder */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-8 sm:p-10 shadow-xs">
        <h3 className="font-serif text-2xl font-bold mb-2">Send Us a Message</h3>
        <p className="text-sm text-[var(--muted)] mb-6">TODO: Contact form (placeholder only, no backend submission yet).</p>

        {submitted ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-[var(--radius)] text-emerald-800 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <p className="text-sm font-medium">Thank you! Your message has been simulated successfully (TODO: connect backend endpoint when ready).</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius)] text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="w-full px-4 py-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius)] text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">Message</label>
              <textarea
                rows={4}
                required
                placeholder="How can we help you today?"
                className="w-full px-4 py-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius)] text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-[var(--radius)] font-medium text-sm transition-colors shadow-sm"
            >
              Send Message (Placeholder)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
