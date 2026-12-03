import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-cr-benefit-copy.bak');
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
const htmlStart = htmlIdx + 7;
const htmlEnd = p;
const raw = src.slice(htmlStart, htmlEnd);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');

const replacements = [
  ['A budget-friendly way to take control of your credit.', 'Work on your credit at a lower cost.'],
  ['Gain the knowledge and confidence to manage your credit for the long term.', 'Build credit habits you can use for years.'],
  ['Follow a guided process that shows you what to do next.', 'Know what to tackle first.'],
  ['Get the tools, resources, and guidance to get started.', 'Get letter templates and guidance to start.'],
];

for (const [oldText, newText] of replacements) {
  if (!html.includes(oldText)) { console.error('NOT FOUND:', oldText); process.exit(1); }
  html = html.split(oldText).join(newText);
}

const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');
writeFileSync('src/content/dra-pages.ts', src.slice(0, htmlStart) + escaped + src.slice(htmlEnd));

// Verify
const v = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKey = v.indexOf('"credit-resources": {');
const vHtmlIdx = v.indexOf("html: '", vKey);
let vp = vHtmlIdx + 7, vesc = false;
while (vp < v.length) {
  const c = v[vp];
  if (vesc) { vesc = false; vp++; continue; }
  if (c === '\\') { vesc = true; vp++; continue; }
  if (c === "'") break;
  vp++;
}
const vRaw = v.slice(vHtmlIdx + 7, vp);
console.log('old copy gone:', !vRaw.includes('A budget-friendly'));
console.log('new copy present:', vRaw.includes('Work on your credit at a lower cost'));
console.log('real newline in raw:', /\n/.test(vRaw) ? 'YES BAD' : 'no good');
console.log('$77 present:', vRaw.includes('$77'));
console.log('entry count:', (v.match(/^\s{2}"[a-z0-9-]+": \{/gm) || []).length);