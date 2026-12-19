import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Play } from 'lucide-react';

interface ArticleBodyProps {
  content: string;
}

// YouTube helper component for click-to-load
const YouTubeEmbed: React.FC<{ url: string }> = ({ url }) => {
  const [loaded, setLoaded] = useState(false);

  const getYouTubeId = (rawUrl: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = rawUrl.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYouTubeId(url);

  if (!videoId) {
    return <a href={url} target="_blank" rel="nofollow noopener" className="text-[var(--accent)] underline">{url}</a>;
  }

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  if (!loaded) {
    return (
      <div className="my-6 relative aspect-video w-full rounded-[var(--radius)] overflow-hidden bg-black/95 group cursor-pointer shadow-md" onClick={() => setLoaded(true)}>
        <img
          src={thumbnailUrl}
          alt="YouTube video thumbnail"
          loading="lazy"
          className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 fill-white ml-1" />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/75 rounded text-xs text-white font-medium">
          Click to load YouTube video
        </div>
      </div>
    );
  }

  return (
    <div className="my-6 aspect-video w-full rounded-[var(--radius)] overflow-hidden shadow-md">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        className="w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export const ArticleBody: React.FC<ArticleBodyProps> = ({ content }) => {
  return (
    <div className="prose prose-lg max-w-none text-[var(--text)] font-sans space-y-6">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ node, children, ...props }) => {
            const text = String(children);
            const id = text
              .toLowerCase()
              .replace(/[^\w\s-]/g, '')
              .replace(/\s+/g, '-');
            return (
              <h2 id={id} className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text)] mt-10 mb-4" {...props}>
                {children}
              </h2>
            );
          },
          h3: ({ node, children, ...props }) => {
            const text = String(children);
            const id = text
              .toLowerCase()
              .replace(/[^\w\s-]/g, '')
              .replace(/\s+/g, '-');
            return (
              <h3 id={id} className="font-serif text-xl sm:text-2xl font-bold text-[var(--text)] mt-8 mb-3" {...props}>
                {children}
              </h3>
            );
          },
          p: ({ node, children, ...props }) => {
            // Check if paragraph contains only a YouTube URL
            if (
              React.Children.count(children) === 1 &&
              typeof children === 'string' &&
              (children.includes('youtube.com/watch') || children.includes('youtu.be/'))
            ) {
              return <YouTubeEmbed url={children.trim()} />;
            }
            return (
              <p className="text-base sm:text-lg text-[var(--text)]/90 leading-relaxed mb-4" {...props}>
                {children}
              </p>
            );
          },
          a: ({ node, href, children, ...props }) => {
            const isExternal = href && (href.startsWith('http://') || href.startsWith('https://'));
            return (
              <a
                href={href}
                {...(isExternal ? { target: '_blank', rel: 'nofollow noopener' } : {})}
                className="text-[var(--accent)] font-medium underline hover:text-[var(--accent-hover)] transition-colors"
                {...props}
              >
                {children}
              </a>
            );
          },
          img: ({ node, src, alt, ...props }) => (
            <div className="my-8 rounded-[var(--radius)] overflow-hidden bg-[var(--bg)] border border-[var(--border)]">
              <img
                src={src}
                alt={alt || ''}
                loading="lazy"
                className="w-full h-auto object-cover max-w-full"
                {...props}
              />
              {alt && (
                <p className="text-xs text-center text-[var(--muted)] py-2 bg-[var(--surface)] border-t border-[var(--border)]">
                  {alt}
                </p>
              )}
            </div>
          ),
          ul: ({ node, children, ...props }) => (
            <ul className="list-disc list-inside space-y-2 my-4 pl-4 text-[var(--text)]/90" {...props}>
              {children}
            </ul>
          ),
          ol: ({ node, children, ...props }) => (
            <ol className="list-decimal list-inside space-y-2 my-4 pl-4 text-[var(--text)]/90" {...props}>
              {children}
            </ol>
          ),
          blockquote: ({ node, children, ...props }) => (
            <blockquote className="border-l-4 border-[var(--accent)] pl-6 py-3 my-6 italic text-[var(--muted)] bg-[var(--surface)] rounded-r-[var(--radius)]" {...props}>
              {children}
            </blockquote>
          ),
          code: ({ node, className, children, ...props }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code className="px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded text-sm font-mono text-[var(--accent)]" {...props}>
                  {children}
                </code>
              );
            }
            return (
              <pre className="p-4 bg-[var(--text)] text-white rounded-[var(--radius)] overflow-x-auto my-6 font-mono text-sm">
                <code {...props}>{children}</code>
              </pre>
            );
          },
          table: ({ node, children, ...props }) => (
            <div className="overflow-x-auto my-6">
              <table className="w-full border-collapse border border-[var(--border)] bg-[var(--surface)] text-sm" {...props}>
                {children}
              </table>
            </div>
          ),
          th: ({ node, children, ...props }) => (
            <th className="border border-[var(--border)] px-4 py-2 bg-[var(--bg)] font-semibold text-left" {...props}>
              {children}
            </th>
          ),
          td: ({ node, children, ...props }) => (
            <td className="border border-[var(--border)] px-4 py-2" {...props}>
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
