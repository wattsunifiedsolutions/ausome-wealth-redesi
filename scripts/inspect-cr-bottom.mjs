import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { idx = i; break; }
}
let htmlLine = '';
for (let j = idx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLine = lines[j]; break; }
}
const m = htmlLine.match(/^\s*html:\s*'(.*)',\s*$/);
if (!m) { console.log('NO MATCH, line starts:', htmlLine.slice(0, 80)); process.exit(1); }
const raw = m[1];
const decoded = raw.replace(/\\(.)/g, (mm, c) => {
  if (c === 'n') return '\n';
  if (c === 't') return '\t';
  if (c === '\\') return '\\';
  if (c === "'") return "'";
  if (c === '`') return '`';
  if (c === 'r') return '\r';
  return c;
});
fs.writeFileSync('/tmp/cr_decoded_bottom.txt', decoded);
const markers = [
  'Explore Our', 'Resource Library', 'cr-resource', 'cr-client-band',
  'Your Credit Journey', 'Starts Here', 'id="closing"', '#closing',
  'credit-resource-library', 'Browse the DIY Library', 'MyFreeScoreNow',
  'Get a Free Credit Analysis', 'Read Client Reviews', 'Credit FAQs',
  'IRS Tax FAQs', '</main>', '<footer', 'cr-closing', 'cr-client-finale',
];
for (const mk of markers) {
  const i = decoded.indexOf(mk);
  console.log(JSON.stringify(mk), '=>', i);
}