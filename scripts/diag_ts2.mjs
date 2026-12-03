import { readFileSync } from 'fs';
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const key = src.indexOf('"tax-services": {');
const cssIdx = src.indexOf('css:', key);
const closeIdx = src.indexOf('\n  },', cssIdx);
const entry = src.slice(key, closeIdx + 5);
const htmlIdx = entry.indexOf("html: '");
let p = htmlIdx + 7, esc = false;
while (p < entry.length) {
  const c = entry[p];
  if (esc) { esc = false; p++; continue; }
  if (c === '\\') { esc = true; p++; continue; }
  if (c === "'") break;
  p++;
}
const raw = entry.slice(htmlIdx + 7, p);
const mainOpen = (raw.match(/<main/g) || []).length;
const mainClose = (raw.match(/<\/main>/g) || []).length;
const footerClose = (raw.match(/<\/footer>/g) || []).length;
console.log('raw <main> count:', mainOpen);
console.log('raw </main> count:', mainClose);
console.log('raw </footer> count:', footerClose);
console.log('raw length:', raw.length);
console.log('RAW LAST 400:', raw.slice(-400));
