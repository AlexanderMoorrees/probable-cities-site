// Rebuilds the generated documentation from a clone of the private ProbableCities repository:
//
//   npm run import -- C:\Users\you\ProbableCities\ProbableCities [--pc path\to\pc.exe]
//
// - src/content/docs/docs/guide/      from docs/desktop-app.md and docs/automation.md
// - src/content/docs/docs/nodes/      from the app's own node types (asked of `pc mcp`), with docs/models.md's notes
// - src/content/docs/docs/tutorials/samples.md   from the packages' samples and examples/README.md
//
// Don't edit those by hand: change the source and run this again. Internal references (decision
// numbers, phases, source files) are removed; anything it isn't sure about is listed at the end.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { spawn } from 'node:child_process';
import { clean, leftovers, unusedEdits, sections, slug, yaml } from './lib.mjs';
import { modelGroups, guidePages } from './structure.mjs';

const args = process.argv.slice(2);
const pcAt = args.indexOf('--pc');
const pc = pcAt >= 0 ? args.splice(pcAt, 2)[1] : 'pc';
const repo = args[0];
if (!repo || !fs.existsSync(path.join(repo, 'docs/models.md'))) {
  console.error('Usage: npm run import -- <ProbableCities folder> [--pc <pc program>]');
  process.exit(1);
}
const read = f => fs.readFileSync(path.join(repo, f), 'utf8');
const out = 'src/content/docs/docs';
const warn = [];
const dropped = [];

// The node types, from the app.
async function nodeTypes() {
  const p = spawn(pc, ['mcp'], { stdio: ['pipe', 'pipe', 'ignore'] });
  p.on('error', () => { console.error(`Can't run '${pc}'. Install the release, or name the program with --pc.`); process.exit(1); });
  const waiting = new Map();
  let id = 0;
  readline.createInterface({ input: p.stdout }).on('line', l => { const m = JSON.parse(l); waiting.get(m.id)?.(m); });
  const send = m => p.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
  const call = (method, params) => new Promise(r => { waiting.set(++id, r); send({ id, method, params }); });
  const tool = async (name, a) => {
    const { result: r } = await call('tools/call', { name, arguments: a });
    return r.structuredContent ?? JSON.parse(r.content[0].text);
  };
  const init = await call('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'site', version: '1' } });
  send({ method: 'notifications/initialized' });
  const list = [];
  for (const t of (await tool('types_search', { query: '' })).types) list.push(await tool('types_describe', { type: t.type }));
  p.kill();
  return { version: init.result.serverInfo.version, list };
}
const { version, list } = await nodeTypes();
const byId = new Map(list.map(n => [n.type, n]));
const pageOf = id => slug(id);

// Text helpers.
const internal = /`(?:examples\/)?(?:melbourne|greater|kensington|victoria|city_of|land_use_scales|surface_heat|clue|tarneit)[a-z_]*\.ron`|crates\/|\bdocs\/|\.rs\b|\bD\d{2,3}\b|\bPhase \d+|\[\[|your (?:own )?machine|2-core|\bcargo /;
/** Drops sentences that point inside the private repository, outside tables and code, with the table or list one introduced. */
function publicSentences(md) {
  let code = false, orphan = false;
  return md.split('\n').map(l => {
    if (l.startsWith('```')) code = !code;
    if (code) return l;
    if (orphan && /^(\||\s*[-*] )/.test(l)) return '';
    if (l.trim()) orphan = false;
    if (l.startsWith('|') || !internal.test(l)) return l;
    const lead = l.match(/^(\s*(?:[-*]|\d+\.)\s+)?/)[0];
    const all = l.slice(lead.length).split(/(?<=[.!?:]\**)\s+(?=[A-Z*`[(])/);
    const kept = all.filter(s => !internal.test(s));
    dropped.push(...all.filter(s => internal.test(s)));
    orphan = all.at(-1).endsWith(':') && internal.test(all.at(-1));
    return kept.length ? lead + kept.join(' ') : '';
  }).join('\n').replace(/\n{3,}/g, '\n\n');
}
/** Links `kind/variant` code spans to their pages, from a page `up` levels below docs/. */
const linkNodes = (s, up, self) => s.split(/(```[\s\S]*?```)/).map((part, i) => i % 2 ? part :
  part.replace(/(?<!\[)`([a-z_]+\/[a-z_]+)`(?!\])/g, (m, id) => byId.has(id) && id !== self ? `[\`${id}\`](${up}nodes/${pageOf(id)}/)` : m)).join('');
const esc = s => s.replace(/([*_<~\\[\]])/g, '\\$1');
/** The app's plain-text docs: quoted names become code. */
function prose(s) {
  s = publicSentences(clean(s).trim());
  return s.split(/((?<![\w)])'[a-zA-Z_][\w:/.]*'(?!\w)|(?<![\w)])'[^'\s][^']{0,60}[=|;*][^']{0,60}'(?!\w))/).map((x, i) => i % 2 ? '`' + x.slice(1, -1) + '`' : esc(x)).join('');
}
const cell = s => s.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|');
const write = (f, front, body) => {
  const p = path.join(out, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `---\n${Object.entries(front).map(([k, v]) => `${k}: ${typeof v === 'string' ? yaml(v) : JSON.stringify(v)}`).join('\n')}\n---\n\n${body.trim()}\n`);
  warn.push(...leftovers(f, body));
};
const firstSentence = s => (s.match(/^.*?[.!?](?=\s|$)/s)?.[0] ?? s).replace(/\s+/g, ' ');

const short = s => s.length <= 200 ? s : s.slice(0, 200).replace(/[\s,;:(]+\S*$/, '') + '…';

// Notes on how models work, by node type.
const notes = new Map();
for (const s of sections(clean(read('docs/models.md')), 2)) {
  if (/^What the /.test(s.title)) continue;
  for (const [i, t] of sections(s.body, 3).entries()) {
    const title = i ? t.title : s.title;
    for (const [, id] of title.matchAll(/`([a-z_]+\/[a-z_]+)`/g)) if (byId.has(id) && t.body)
      notes.set(id, (notes.has(id) ? notes.get(id) + '\n\n' : '') + t.body);
  }
}

// Node pages.
const groups = [];
const cats = [['policy', 'Policies'], ['source', 'Sources'], ['generator', 'Generators'], ['adapter', 'Adapters'], ['output', 'Outputs'], ['view', 'Views']];
const placed = new Set();
for (const [label, kinds] of modelGroups) {
  const items = list.filter(n => n.category === 'model' && kinds.includes(n.type.split('/')[0]));
  items.forEach(n => placed.add(n.type));
  groups.push({ label, category: 'model', items });
}
const lost = list.filter(n => n.category === 'model' && !placed.has(n.type));
if (lost.length) { warn.push(`models in no group (scripts/structure.mjs): ${lost.map(n => n.type).join(', ')}`); groups.push({ label: 'Other models', category: 'model', items: lost }); }
for (const [c, label] of cats) groups.push({ label, category: c, items: list.filter(n => n.category === c) });
for (const g of groups) g.items.sort((a, b) => a.title.localeCompare(b.title));

fs.rmSync(path.join(out, 'nodes'), { recursive: true, force: true });
const uncertainNote = / May be uncertain: .*$/s;
const typeName = p => p.kind === 'layer' ? (['Any', undefined].includes(p.role) ? 'layer' : `${p.role.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()} layer`) : p.kind === 'field' ? `${p.type} on ${p.layer}` : p.kind;
const ports = (ps, up) => `| Port | Carries | |\n|---|---|---|\n` + ps.map(p => `| \`${p.name}\` | ${cell(esc(typeName(p)))} | ${cell(linkNodes(prose(p.doc ?? ''), up))} |`).join('\n');
function value(d) {
  if (d === '' || d === null || d === undefined) return '';
  if (typeof d === 'object') { const e = Object.entries(d); return e.length === 1 && typeof e[0][1] === 'number' ? `${e[0][1]} ${e[0][1] === 1 ? e[0][0].replace(/s$/, '') : e[0][0]}` : e.length ? '`' + JSON.stringify(d) + '`' : ''; }
  if (typeof d === 'boolean') return d ? 'on' : 'off';
  if (typeof d === 'number') return String(d);
  return d.length > 48 ? 'see the app' : '`' + d.replace(/`/g, "'") + '`';
}
for (const n of list) {
  const up = '../../', doc = linkNodes(prose(n.doc), up, n.type);
  const parts = [`\`${n.type}\``, doc];
  const how = notes.get(n.type);
  if (how) parts.push('## How it works', linkNodes(publicSentences(how), up, n.type));
  if (n.inputs.length) parts.push('## Inputs', ports(n.inputs, up));
  if (n.outputs.length) parts.push('## Outputs', ports(n.outputs, up));
  const ps = Object.entries(n.params);
  if (ps.length) parts.push('## Parameters', `| Parameter | Default | |\n|---|---|---|\n` + ps.map(([k, p]) => {
    let d = p.description.replace(uncertainNote, '');
    const range = p.enum ? ` One of ${p.enum.map(e => '`' + e + '`').join(', ')}.` : '';
    return `| \`${k}\`${p.uncertain ? ' <abbr title="Can be uncertain: give it a distribution">~</abbr>' : ''} | ${cell(value(p.default))} | ${cell(linkNodes(prose(d), up) + range)} |`;
  }).join('\n'), ps.some(([, p]) => p.uncertain) ? 'Parameters marked **~** can hold a distribution instead of one value. Each replication then draws its own.' : '');
  write(`nodes/${pageOf(n.type)}.md`, { title: n.title, description: short(firstSentence(clean(n.doc))), editUrl: false }, parts.filter(Boolean).join('\n\n'));
}
write('nodes/index.md', { title: 'Node reference', description: `Every node type in Probable Cities ${version}: what it does, its ports and its parameters.`, editUrl: false },
  `Probable Cities ${version} has ${list.length} node types: ${list.filter(n => n.category === 'model').length} models, and the nodes that feed, connect, steer and record them. Each page lists the node's ports and parameters as the app has them.\n\nA default value is a starting point, not a calibration. Many defaults describe Victoria or Australia, and the inspector says where each one comes from. See [Region presets](../guide/region-presets/).\n\n` +
  groups.map(g => `## ${g.label}\n\n| Node | |\n|---|---|\n` + g.items.map(n => `| [${esc(n.title)}](${pageOf(n.type)}/) | ${cell(linkNodes(prose(firstSentence(clean(n.doc).trim())), '../'))} |`).join('\n')).join('\n\n'));
fs.writeFileSync('src/data/nodes.json', JSON.stringify({ version, total: list.length, groups: groups.map(g => ({ label: g.label, category: g.category, items: g.items.map(n => ({ title: n.title, page: pageOf(n.type) })) })) }, null, 1));

// The user guide.
const app = new Map(sections(clean(read('docs/desktop-app.md')), 2).map(s => [s.title, s.body]));
app.set('Automation', sections(clean(read('docs/automation.md')), 1)[1].body);
for (const [i, [title, page]] of guidePages.entries()) {
  if (!app.has(title)) { warn.push(`desktop-app.md has no '${title}' section`); continue; }
  const body = linkNodes(publicSentences((page.intro ? page.intro + '\n\n' : '') + app.get(title)), '../../');
  write(`guide/${page.file}.md`, { title: page.title, description: page.description, sidebar: { order: i + 1 }, editUrl: false }, body);
  app.delete(title);
}
for (const t of app.keys()) if (t) warn.push(`desktop-app.md's '${t}' section isn't on the site (scripts/structure.mjs)`);

// The samples that ship.
const shipped = read('packaging/samples.txt').split(/\r?\n/).filter(l => l.endsWith('.ron') && !l.includes('/'));
const rows = new Map(clean(read('examples/README.md')).split('\n').filter(l => l.startsWith('| `')).map(l => { const c = l.split(/(?<!\\)\|/); return [c[1].trim().replace(/`/g, ''), c[2].trim()]; }));
write('tutorials/samples.md', { title: 'Sample projects', description: 'The sample projects that come with every package and run without downloading any data.', sidebar: { order: 3 }, editUrl: false },
  `Every package has these ${shipped.length} projects in its \`examples\` folder. They need no downloads. Open one with **File → Open**, or run it from the command line with \`pc run\`.\n\nMost run on the same generated city of about 50,000 people. It is made up, following the statistics of real places, so the results show how the platform behaves. They aren't findings about a real city.\n\n` +
  shipped.map(f => { if (!rows.has(f)) warn.push(`examples/README.md has no row for ${f}`); return `## ${f.replace('.ron', '').replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()).replace(/\bca\b/i, 'CA')}\n\n\`${f}\`\n\n${linkNodes(publicSentences(rows.get(f) ?? ''), '../../')}`; }).join('\n\n'));

// Release notes, for the versions the site offers.
const offered = JSON.parse(fs.readFileSync('src/data/releases.json', 'utf8'));
const log = new Map(sections(clean(read('CHANGELOG.md')), 2).map(s => [s.title, s.body]));
write('release-notes.md', { title: 'Release notes', description: 'What each release of Probable Cities brought.', editUrl: false }, offered.map(r => {
  if (!log.has(r.version)) warn.push(`CHANGELOG.md has no section for ${r.version}`);
  return `## ${r.version}\n\n${linkNodes(publicSentences((log.get(r.version) ?? '').replace(/^\*\*([^*]+)\*\*$/gm, '### $1')), '../')}`;
}).join('\n\n'));

for (const u of unusedEdits()) warn.push(`edit no longer matches: ${u.slice(0, 80)}…`);
if (process.argv.includes('--dropped')) console.log('Sentences left out:\n' + [...new Set(dropped)].join('\n') + '\n');
console.log(`${list.length} node pages (${notes.size} with notes), ${guidePages.length} guide pages, ${shipped.length} samples, from ${version}.`);
if (warn.length) console.log(`\nTo look at (${warn.length}):\n` + [...new Set(warn)].join('\n'));
