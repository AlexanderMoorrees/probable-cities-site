import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { site, base, siteRepo } from './site.config.mjs';
import nodes from './src/data/nodes.json' with { type: 'json' };

const nodeGroup = g => ({ label: g.label, collapsed: true, items: g.items.map(n => ({ label: n.title, slug: `docs/nodes/${n.page}` })) });

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Probable Cities',
      description: 'A desktop app for modelling the range of futures a city could have.',
      logo: { src: './src/assets/icon.png', alt: '' },
      favicon: '/favicon.ico',
      customCss: ['@fontsource-variable/ubuntu-sans/wght.css', '@fontsource-variable/ubuntu-sans-mono/wght.css', './src/styles/site.css'],
      components: { PageTitle: './src/components/PageTitle.astro', Header: './src/components/Header.astro', Footer: './src/components/Footer.astro', MobileMenuFooter: './src/components/MobileMenuFooter.astro', ThemeProvider: './src/components/ThemeProvider.astro' },
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: `${site}${base.replace(/\/$/, '')}/og.png` } }],
      editLink: { baseUrl: `https://github.com/${siteRepo}/edit/main/` },
      pagination: true,
      sidebar: [
        { label: 'Start here', items: ['docs', 'docs/start/install', 'docs/start/first-run'] },
        { label: 'Tutorials', items: ['docs/tutorials/first-graph', 'docs/tutorials/compare-a-policy', 'docs/tutorials/samples'] },
        { label: 'User guide', items: [
          ...['interface', 'canvas', 'simulations', 'inspector', 'uncertainty', 'running', 'map', 'views', 'policies', 'resolution', 'region-presets', 'files', 'settings', 'automation'].map(p => `docs/guide/${p}`),
        ] },
        { label: 'Node reference', items: [
          'docs/nodes',
          { label: 'Models', items: nodes.groups.filter(g => g.category === 'model').map(nodeGroup) },
          ...nodes.groups.filter(g => g.category !== 'model').map(nodeGroup),
        ] },
        'docs/release-notes',
      ],
    }),
  ],
});
