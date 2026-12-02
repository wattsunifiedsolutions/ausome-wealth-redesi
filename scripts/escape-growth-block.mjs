import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const i = s.indexOf('"tax-mentorship"');
const j = s.indexOf('html:', i);
const chunk = s.slice(j);

// The replacement block I just wrote uses real newlines. Find it and convert to escaped \n.
const marker = 'main .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}';
const idx = chunk.indexOf(marker);
const styleStart = chunk.lastIndexOf('<style>', idx);
const styleEnd = chunk.indexOf('</style>', idx);
const block = chunk.slice(styleStart, styleEnd + 8);

// Replace real newlines inside this block with escaped \n (but only within the block)
const fixed = block.replace(/\n/g, '\\n');
s = s.replace(block, fixed);
fs.writeFileSync(p, s);
console.log('converted real newlines to escaped. done');
