import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

// Count all occurrences of key strings
const checks = [
  'MyFreeScoreNow',
  'cr-client-finale',
  'Your Credit Journey',
  'id="closing"',
  'id="credit-resource-library"',
  'href="#credit-resource-library"',
  'href="#closing"',
];
for (const c of checks) {
  let count = 0;
  let idx = 0;
  while ((idx = src.indexOf(c, idx)) !== -1) { count++; idx += c.length; }
  console.log(`${c}: ${count}`);
}

// Find all MyFreeScoreNow contexts
let pos = 0;
let n = 0;
while ((pos = src.indexOf('MyFreeScoreNow', pos)) !== -1) {
  const start = Math.max(0, pos - 40);
  const end = Math.min(src.length, pos + 60);
  console.log(`  MFSN #${n}: ...${src.slice(start, end)}...`);
  pos += 13;
  n++;
}

// Find all cr-client-finale contexts
pos = 0; n = 0;
while ((pos = src.indexOf('cr-client-finale', pos)) !== -1) {
  const start = Math.max(0, pos - 30);
  const end = Math.min(src.length, pos + 50);
  console.log(`  FINALE #${n}: ...${src.slice(start, end)}...`);
  pos += 16;
  n++;
}