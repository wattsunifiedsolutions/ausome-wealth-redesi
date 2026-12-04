import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const idx = src.indexOf('index:');
const htmlStart = src.indexOf("html: '", idx);
const htmlQuoteStart = htmlStart + 7;
let i = htmlQuoteStart;
while (i < src.length) {
  if (src[i] === '\\') { i += 2; continue; }
  if (src[i] === "'") break;
  i++;
}
const htmlRaw = src.slice(htmlQuoteStart, i);
const html = htmlRaw.replace(/\\(.)/g, (m, c) => (c === 'n' ? '\n' : c === 't' ? '\t' : c));
fs.writeFileSync('scripts/home_decoded.html', html);
// search for resource-related terms
const terms = ['Resource', 'resource', 'library', 'Library', 'books', 'Books', 'Explore'];
for (const t of terms) {
  let pos = 0;
  const hits = [];
  while ((pos = html.indexOf(t, pos)) !== -1) { hits.push(pos); pos += t.length; }
  console.log(t, '->', hits.length, hits.slice(0, 8));
}
