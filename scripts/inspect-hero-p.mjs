import { readFileSync } from 'fs';
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const key = src.indexOf('"credit-resources": {');
const htmlIdx = src.indexOf("html: '", key);
let p = htmlIdx + 7, esc = false;
while (p < src.length) {
  const c = src[p];
  if (esc) { esc = false; p++; continue; }
  if (c === '\\') { esc = true; p++; continue; }
  if (c === "'") break;
  p++;
}
const raw = src.slice(htmlIdx + 7, p);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
// Find the hero paragraph
const idx = html.indexOf('Explore credit restoration');
if (idx === -1) { console.log('NOT FOUND'); process.exit(0); }
// Print 400 chars of context
console.log(html.slice(Math.max(0, idx - 200), idx + 300));
