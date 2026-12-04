import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
// Find the index entry: line starting with "  index: {"
const idx = src.indexOf('\n  index: {');
if (idx === -1) { console.log('no index entry'); process.exit(0); }
const hs = src.indexOf("html: '", idx);
const q = hs + 7;
let i = q;
while (i < src.length) {
  if (src[i] === '\\') { i += 2; continue; }
  if (src[i] === "'") break;
  i++;
}
const raw = src.slice(q, i);
const html = raw.replace(/\\(.)/g, (m, c) => (c === 'n' ? '\n' : c === 't' ? '\t' : c));
fs.writeFileSync('scripts/home_decoded.html', html);
console.log('index html length:', html.length);
// find resource-band section markup (not CSS rule)
const sec = html.indexOf('<section class="resource-band"');
console.log('section resource-band at:', sec);
const concept = html.indexOf('concept-resources');
console.log('concept-resources at:', concept);
const explore = html.indexOf('Explore the Resource');
console.log('Explore at:', explore);
if (sec !== -1) {
  const end = html.indexOf('</section>', sec);
  console.log('---SECTION---');
  console.log(html.slice(sec, end + 10));
}
