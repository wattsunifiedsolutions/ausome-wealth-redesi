import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');
let crLineIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { crLineIdx = i; break; }
}
let htmlLineIdx = -1;
for (let j = crLineIdx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLineIdx = j; break; }
}
const htmlLine = lines[htmlLineIdx];
// Could be single or double quoted
let decoded;
if (htmlLine.match(/^\s*html:\s*'/)) {
  const m = htmlLine.match(/^\s*html:\s*'(.*)',\s*$/);
  const raw = m[1];
  decoded = raw.replace(/\\(.)/g, (mm, c) => {
    if (c === 'n') return '\n'; if (c === 't') return '\t'; if (c === '\\') return '\\';
    if (c === "'") return "'"; if (c === '"') return '"'; if (c === '`') return '`';
    if (c === 'r') return '\r'; if (c === '/') return '/'; return c;
  });
} else {
  // double-quoted JSON
  const m = htmlLine.match(/^\s*html:\s*(.*)\s*,\s*$/);
  decoded = JSON.parse(m[1]);
}
fs.writeFileSync('/tmp/cr_decoded2.txt', decoded);
const i = decoded.indexOf('@media (max-width: 640px)');
console.log('quote type:', htmlLine.trim().slice(0, 10));
console.log(JSON.stringify(decoded.slice(i, i + 480)));
