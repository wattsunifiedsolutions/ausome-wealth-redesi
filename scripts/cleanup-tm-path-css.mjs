import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// Find the tax-mentorship html string
const first = s.indexOf(`"tax-mentorship": {`);
const tmIdx = s.indexOf(`"tax-mentorship": {`, first + 1);
const hs = s.indexOf(`html: '`, tmIdx) + 7;

// Find the real end: unescaped ' followed by ,
const afterTm = s.slice(hs);
let pos = 0;
let endIdx = -1;
while (true) {
  const idx = afterTm.indexOf(`'`, pos);
  if (idx === -1) break;
  if (afterTm[idx-1] !== `\\` && afterTm[idx+1] === `,`) {
    endIdx = idx;
    break;
  }
  pos = idx + 1;
}
let html = afterTm.slice(0, endIdx);

// Remove orphaned .tm-path-* CSS rules (the HTML now uses dra-gp-*)
// These are in the .tm-reference-bottom scoped blocks
// Pattern: main .tm-reference-bottom .tm-path-section ... { ... }
const rulesToRemove = [
  /main \.tm-reference-bottom \.tm-path-section[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-section \.tm-section-header[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-section \.tm-section-title[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-section \.tm-section-title em[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-section \.tm-section-subtitle,main \.tm-reference-bottom \.tm-path-section \.tm-section-divider\{display:none\}/g,
  /main \.tm-reference-bottom \.tm-path-arrow\{display:none\}/g,
  /main \.tm-reference-bottom \.tm-path-grid[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-grid::before[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-step[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-num[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-step h3[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-step p[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-step>div\{min-width:0\}/g,
];

let before = (html.match(/tm-path/g) || []).length;
for (const re of rulesToRemove) {
  html = html.replace(re, '');
}
let after = (html.match(/tm-path/g) || []).length;
console.log('tm-path refs before:', before, 'after:', after);

// Also remove the @media block referencing tm-path-section
html = html.replace(/@media\(min-width:761px\)\{main \.tm-reference-bottom\{column-gap:0\}main \.tm-path-section\{border-left:1px solid rgba\(184,146,74,\.5\);padding-left:28px;margin-left:14px\}\}/g, '@media(min-width:761px){main .tm-reference-bottom{column-gap:0}}');
html = html.replace(/@media\(max-width:760px\)\{main \.tm-reference-bottom \.tm-path-grid\{max-width:100%\}main \.tm-reference-bottom\{grid-template-columns:1fr;gap:24px;padding:24px 20px\}\}/g, '@media(max-width:760px){main .tm-reference-bottom{grid-template-columns:1fr;gap:24px;padding:24px 20px}}');

after = (html.match(/tm-path/g) || []).length;
console.log('tm-path refs after media cleanup:', after);

// Write back
s = s.slice(0, hs) + html + s.slice(hs + endIdx);
fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);