import fs from 'fs';
let t = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const marker = 'main .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px';
const idx = t.indexOf(marker);
if (idx === -1) { console.error('marker not found'); process.exit(1); }
const open = t.lastIndexOf('<style>', idx);
const close = t.indexOf('</style>', idx);
if (open === -1 || close === -1) { console.error('bounds not found'); process.exit(1); }
let chunk = t.slice(open + '<style>'.length, close);
const before = t.slice(0, open + '<style>'.length);
const after = t.slice(close);
chunk = chunk.split('\\').join('\\\\').split('\n').join('\\n').split("'").join("\\'");
fs.writeFileSync('src/content/dra-pages.ts', before + chunk + after);
console.log('escaped', chunk.length, 'chars');
