import { base, links, siteRepo } from '../../site.config.mjs';

/** A path on this site, with the base it is served under. */
export const at = (p: string) => base.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

export const nav = [
  { label: 'Overview', href: at('overview/') },
  { label: 'Docs', href: at('docs/') },
  { label: 'Download', href: at('download/') },
  { label: 'FAQ', href: at('faq/') },
];

export const repoUrl = `https://github.com/${siteRepo}`;
export const issuesUrl = `${repoUrl}/issues`;
export const contact = links as { source: string | null; instagram: string | null; email: string | null };
