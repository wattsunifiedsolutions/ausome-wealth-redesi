import fs from 'fs';
const t = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = t.split('\n');
for (let i = 80; i < 92; i++) {
  if (lines[i].includes("html: '")) console.log('html opens at line', i + 1, JSON.stringify(lines[i].slice(0, 50)));
}
for (let i = 88; i < 108; i++) {
  if (lines[i].includes('`')) console.log('backtick at line', i + 1, JSON.stringify(lines[i].slice(0, 40)));
}
// Which entry do lines 89-107 belong to? Find nearest preceding key
for (let i = 88; i >= 0; i--) {
  const m = lines[i].match(/^  "([a-z-]+)": \{/);
  if (m) { console.log('orphan lines belong to entry:', m[1]); break; }
}
