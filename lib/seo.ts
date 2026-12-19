export interface SeoConfig {
  title?: string;
  description?: string;
  noindex?: boolean;
}

export function generateSeoMeta(config: SeoConfig) {
  const siteTitle = 'Tech Guide Everyday';
  const titleTemplate = config.title ? `${config.title} | ${siteTitle}` : `${siteTitle} — Practical tech, explained simply`;
  const description = config.description || 'Practical technology guides, news, and AI tool reviews explained simply.';
  const noindex = config.noindex !== undefined ? config.noindex : true; // LOCKED noindex requirement in Phase 1

  return {
    title: titleTemplate,
    description,
    robots: noindex ? 'noindex, nofollow' : 'index, follow'
  };
}
