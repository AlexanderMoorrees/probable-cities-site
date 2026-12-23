// Copies a release from the private ProbableCities repository to this public one, and lists it on the download page:
//
//   npm run release -- 0.5.0 "What it brings, in one sentence."            shows what it would do
//   npm run release -- 0.5.0 "What it brings, in one sentence." --publish  does it
//
// Runs on your own machine with the GitHub command line (gh), signed in. It uses no Actions minutes.
// Afterwards: npm run import (for the docs and release notes), then commit and push.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { siteRepo } from '../site.config.mjs';

const from = 'AlexanderMoorrees/ProbableCities';
const publish = process.argv.includes('--publish');
const [version, summary] = process.argv.slice(2).filter(a => a !== '--publish');
if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) { console.error('Usage: npm run release -- <version> "<one sentence>" [--publish]'); process.exit(1); }
const gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

const tag = `v${version}`, dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-release-'));
const info = JSON.parse(gh('release', 'view', tag, '-R', from, '--json', 'publishedAt,isPrerelease'));
gh('release', 'download', tag, '-R', from, '-D', dir);
const sums = new Map(fs.readFileSync(path.join(dir, 'SHA256SUMS.txt'), 'utf8').trim().split(/\r?\n/).map(l => l.trim().split(/\s+/).reverse()));
const order = ['-setup.exe', '-x64.msi', '-windows-x64.zip', '-linux-x64.tar.gz'];
const list = JSON.parse(fs.readFileSync('src/data/releases.json', 'utf8'));
const old = list.find(r => r.version === version);
const files = [...sums].map(([name, sha256]) => {
  const data = fs.readFileSync(path.join(dir, name));
  if (createHash('sha256').update(data).digest('hex') !== sha256.toLowerCase()) throw new Error(`${name} doesn't match its checksum`);
  const note = old?.files.find(f => f.name === name)?.note;
  return { name, size: data.length, sha256: sha256.toLowerCase(), ...(note && { note }) };
}).sort((a, b) => order.findIndex(o => a.name.endsWith(o)) - order.findIndex(o => b.name.endsWith(o)));
const entry = { version, date: old?.date ?? info.publishedAt.slice(0, 10), summary: summary ?? old?.summary ?? '', files };

console.log(`${publish ? 'Publishing' : 'Would publish'} ${tag} to ${siteRepo}, all checksums matching:`);
for (const f of files) console.log(`  ${f.name}  ${(f.size / 1e6).toFixed(1)} MB`);
console.log('  SHA256SUMS.txt, TERMS.txt');
if (!publish) { console.log('Nothing changed. Add --publish to go ahead.'); process.exit(0); }
const notes = path.join(dir, 'notes.md');
const [owner, name] = siteRepo.split('/');
fs.writeFileSync(notes, `${entry.summary}\n\nInstall guide and release notes: https://${owner.toLowerCase()}.github.io/${name}/docs/release-notes/\n\nTerms of use: TERMS.txt, below.\n`);
gh('release', 'create', tag, ...files.map(f => path.join(dir, f.name)), path.join(dir, 'SHA256SUMS.txt'), 'TERMS.txt',
  '-R', siteRepo, '--title', `Probable Cities ${version}`, '--notes-file', notes, ...(info.isPrerelease ? ['--prerelease'] : []));
fs.writeFileSync('src/data/releases.json', JSON.stringify([entry, ...list.filter(r => r.version !== version)], null, 2) + '\n');
console.log('Done. src/data/releases.json is updated: run the import, then commit and push.');
