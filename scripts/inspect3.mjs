import fs from 'fs';
const s = fs.readFileSync('/app/src/content/dra-pages.ts', 'utf8');

function find(label, needle) {
  const i = s.indexOf(needle);
  if (i === -1) { console.log(`\n=== ${label}: NOT FOUND ===`); return; }
  console.log(`\n=== ${label} (idx ${i}) ===`);
  console.log(JSON.stringify(s.slice(i, i + 1600)));
}

find('reference-side CSS start', 'main .tm-reference-side');
find('override style block', '<style>main .tm-reference-bottom');
find('cta-banner CSS', '.tm-cta-banner{');