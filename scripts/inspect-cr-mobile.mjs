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
console.log('=== HTML length:', html.length);
const stepsIdx = html.indexOf('dra-diy-steps');
const tail = html.slice(Math.max(0, stepsIdx - 300));
console.log('=== sections from DIY steps onward ===');
const sectionMatches = [...tail.matchAll(/<section\b[^>]*>/g)].map(m => m[0].slice(0, 200));
console.log(sectionMatches.join('\n---\n'));
console.log('=== media queries present ===');
const medias = [...html.matchAll(/@media[^{]*/g)].map(m => m[0].trim());
console.log([...new Set(medias)].join('\n'));
console.log('=== last 600 chars ===');
console.log(html.slice(-600));
