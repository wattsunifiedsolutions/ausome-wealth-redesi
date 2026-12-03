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
if (!m) { console.log('NO MATCH'); process.exit(1); }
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

const markers = [
  'credit-resource-library', 'Browse the DIY Library', 'Credit FAQs',
  'IRS Tax FAQs', 'cr-faq', 'MyFreeScoreNow', 'Get a Free Credit Analysis',
  'credit-analysis', '#closing', '#credit-analysis', 'cr-resource',
  'Review Your Credit Report', 'cr-start-card', 'cr-client-band',
  '</main>', '<footer',
];
for (const mk of markers) {
  const i = decoded.indexOf(mk);
  console.log(JSON.stringify(mk), '=>', i);
}

// Print the resource library section
const libStart = decoded.indexOf('id="credit-resource-library"');
if (libStart >= 0) {
  console.log('\n=== LIBRARY SECTION (from id) ===');
  console.log(decoded.slice(libStart - 200, libStart + 1200));
}

// Print the Review Your Credit Report card
const rStart = decoded.indexOf('Review Your Credit Report');
if (rStart >= 0) {
  console.log('\n=== REVIEW CARD ===');
  console.log(decoded.slice(rStart - 300, rStart + 200));
}