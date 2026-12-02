import fs from 'fs';
const s = fs.readFileSync('/app/src/content/dra-pages.ts', 'utf8');

function find(label, needle) {
  const i = s.indexOf(needle);
  if (i === -1) { console.log(`\n=== ${label}: NOT FOUND (${needle})`); return; }
  console.log(`\n=== ${label} (idx ${i}) ===`);
  console.log(JSON.stringify(s.slice(i, i + 800)));
}

find('tm-path-grid CSS', '.tm-path-grid {');
find('tm-path-step CSS', '.tm-path-step {');
find('tm-path-num CSS', '.tm-path-num {');
find('tm-path-arrow CSS', '.tm-path-arrow {');
find('reference-bottom CSS', '.tm-reference-bottom');
find('reference-side CSS', '.tm-reference-side');
find('path HTML grid', '<div class="tm-path-grid">');
find('reference-bottom HTML', '<div class="tm-reference-bottom">');