// Shared by the import scripts: turns the private repository's working notes into public prose.

/** Exact replacements for passages the general rules can't tidy. Checked: an entry that no longer matches is reported. */
import { edits } from './edits.mjs';

const used = new Set();

export function clean(md) {
  let s = md.replace(/\r\n/g, '\n');
  for (const [from, to] of edits) if (s.includes(from)) { s = s.split(from).join(to); used.add(from); }
  // Decision (D12) and phase references.
  const D = 'D\\d{1,3}(?:[–-]D?\\d{1,3})?';
  const ref = `(?:${D}|Phases? \\d+(?:'s exit| and \\d+)?|0\\.\\d)`;
  s = s.replace(new RegExp(`\\s*\\((?:see )?${ref}(?:, ${ref}| and ${ref})*\\)`, 'g'), '');
  s = s.replace(new RegExp(`\\((?:${ref}(?:, | and |; |: ))+`, 'g'), '(');
  s = s.replace(new RegExp(`(?:[,;:] ?${ref})+\\)`, 'g'), ')');
  s = s.replace(new RegExp(`(?:, ${ref})+(?=[,;.])`, 'g'), '');
  s = s.replace(/Since Phase \d+, (\S)/g, (_, c) => c === '`' ? c : c.toUpperCase());
  s = s.replace(/ of Phase \d+(?=[\s,.:])/g, '').replace(/\bthe Phase \d+ /g, 'the ').replace(/\bby the Phase \d+ /g, 'by the ');
  s = s.replace(/ \([HML]\d(?: in part)?(?:, [HML]\d(?: in part)?)*\)/g, '').replace(/ \(Phase \d+'s [a-z]+\)/g, '');
  // Test notes: what was checked, and in which file.
  s = s.split(/\n{2,}/).filter(p => !/^(Checked|Checks)\b/.test(p.trim())).join('\n\n');
  s = s.replace(/ Written by `crates\/[^`]*`\./g, '');
  // Wiki links to plain text.
  s = s.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1').replace(/\[\[([^\]]*)\]\]/g, '$1');
  return s.trim() + '\n';
}

export function leftovers(name, s) {
  const out = [];
  for (const l of s.split('\n')) {
    const m = l.match(/.{0,70}(?:\bD\d{2,3}\b|\bPhase \d+|crates\/|\byour (?:own )?machine\b|\bcargo |\.rs\b|docs\/|\[\[|2-core).{0,70}/g);
    if (m) for (const x of m) out.push(`${name}: ${x}`);
  }
  return out;
}

export const unusedEdits = () => edits.map(e => e[0]).filter(f => !used.has(f));

/** Split at headings of a level, outside code fences: [{title, body}], the text before the first under ''. */
export function sections(md, level) {
  const mark = '#'.repeat(level) + ' ', out = [{ title: '', body: [] }];
  let code = false;
  for (const l of md.split('\n')) {
    if (l.startsWith('```')) code = !code;
    if (!code && l.startsWith(mark)) out.push({ title: l.slice(mark.length).trim(), body: [] });
    else out.at(-1).body.push(l);
  }
  return out.map(s => ({ title: s.title, body: s.body.join('\n').replace(/^\s*---\s*$/gm, '').trim() }));
}

export const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const yaml = s => JSON.stringify(s);
