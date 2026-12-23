// Checks every internal link, anchor and image in dist/ after a build.
import fs from 'node:fs';
import path from 'node:path';
import { base, site } from '../site.config.mjs';

const root = 'dist', prefix = base.replace(/\/$/, '');
const pages = fs.readdirSync(root, { recursive: true }).map(String).filter(f => f.endsWith('.html'));
const html = new Map(pages.map(p => [p.replaceAll(path.sep, '/'), fs.readFileSync(path.join(root, p), 'utf8')]));
const ids = new Map([...html].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));
let bad = 0, n = 0;
for (const [page, h] of html) {
  if (page === '404.html') continue;
  const from = new URL(`${site}${prefix}/${page.replace(/index\.html$/, '')}`);
  for (const [, raw] of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(mailto:|data:|javascript:)/.test(raw)) continue;
    const u = new URL(raw.replaceAll('&amp;', '&'), from);
    if (u.origin !== new URL(site).origin) continue;
    n++;
    let p = decodeURIComponent(u.pathname);
    const say = why => { bad++; console.log(`${page}: ${raw} (${why})`); };
    if (!p.startsWith(prefix + '/')) { say('outside the site'); continue; }
    p = p.slice(prefix.length + 1);
    if (p === '' || p.endsWith('/')) p += 'index.html';
    if (!fs.existsSync(path.join(root, p))) { say('missing'); continue; }
    if (u.hash && u.hash !== '#_top' && ids.has(p) && !ids.get(p).has(decodeURIComponent(u.hash.slice(1)))) say('no such heading');
  }
}
console.log(`${n} internal links on ${html.size} pages, ${bad} broken.`);
process.exit(bad ? 1 : 0);
