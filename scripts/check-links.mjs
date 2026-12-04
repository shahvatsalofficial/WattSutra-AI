// Fails on any broken local link or missing anchor in the built documentation site.
import fs from 'node:fs';
import path from 'node:path';

const site = path.resolve(import.meta.dirname, '../documents/html');
const pages = fs.readdirSync(site).filter(f => f.endsWith('.html'));
const ids = new Map();
const idsOf = file => {
  if (!ids.has(file)) ids.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  return ids.get(file);
};
const broken = [];
let checked = 0;
for (const page of pages) {
  const html = fs.readFileSync(path.join(site, page), 'utf8');
  for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(?:https?:|mailto:|data:)/.test(link)) continue;
    checked++;
    const [file, anchor] = link.split('#');
    const target = file ? path.resolve(site, file) : path.join(site, page);
    if (!target.startsWith(site) || !fs.existsSync(target)) broken.push(`${page}: ${link}`);
    else if (anchor && target.endsWith('.html') && !idsOf(target).has(anchor)) broken.push(`${page}: missing anchor ${link}`);
  }
}
if (!pages.length || broken.length) { console.error(broken.join('\n') || 'no pages found'); process.exit(1); }
console.log(`links ok: ${checked} local links on ${pages.length} pages`);
