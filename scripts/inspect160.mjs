import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');

// Find all top-level keys (lines matching `  "key": {`)
const keys = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^\s{2}"([a-z0-9-]+)":\s*\{/);
  if (m) keys.push({ line: i + 1, key: m[1] });
}
console.log('Total top-level keys:', keys.length);
keys.forEach(k => console.log(`  ${k.line}: "${k.key}"`));

// Find credit-resources and the next key after it
const crIdx = keys.findIndex(k => k.key === 'credit-resources');
console.log('\ncredit-resources at line', keys[crIdx].line);
if (crIdx + 1 < keys.length) {
  console.log('next key', keys[crIdx + 1].key, 'at line', keys[crIdx + 1].line);
}
