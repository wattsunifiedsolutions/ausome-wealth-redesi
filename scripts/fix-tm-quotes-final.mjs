import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const idx = s.indexOf('"tax-mentorship": {');
const htmlStart = s.indexOf("html: '", idx);

// Find block 6 (the timeline CSS with font-family:'Noto Serif Display')
const b6marker = "gap:24px;align-items:start;max-width:1200px";
const b6pos = s.indexOf(b6marker, htmlStart);
const b6styleStart = s.lastIndexOf('<style>', b6pos);
const b6styleEnd = s.indexOf('</style>', b6styleStart) + 8;

console.log('block 6 range:', b6styleStart, '-', b6styleEnd);

// Within block 6, escape the single quotes in font-family:'Noto Serif Display'
const block6 = s.slice(b6styleStart, b6styleEnd);
const target = "font-family:'Noto Serif Display'";
const replacement = "font-family:\\'Noto Serif Display\\'";
const count = (block6.split(target).length - 1);
console.log('occurrences to fix:', count);

const fixed = block6.split(target).join(replacement);

if (count > 0) {
  s = s.slice(0, b6styleStart) + fixed + s.slice(b6styleEnd);
  fs.writeFileSync(p, s);
  console.log('Fixed. File length:', s.length);
} else {
  console.log('No changes needed');
}
