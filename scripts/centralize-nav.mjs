import fs from 'node:fs';
const p = 'src/content/dra-pages.ts';
let src = fs.readFileSync(p, 'utf8');
const before = src.length;
// Plain (single-quoted strings) headers
const reA = /<header class="dra-header">[\s\S]*?<\/header>/g;
// Escaped (\" variant) headers
const reB = /<header class=\\"dra-header[^"]*\\">[\s\S]*?<\/header>/g;
const cA = (src.match(reA) || []).length;
const cB = (src.match(reB) || []).length;
src = src.replace(reA, '').replace(reB, '');
fs.writeFileSync(p, src);
console.log({ before, after: src.length, removedPlain: cA, removedEscaped: cB });
