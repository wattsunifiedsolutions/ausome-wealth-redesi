import fs from 'fs';
const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');
const before = '<div class="tm-faq-link">';
const after = '<div class="tm-faq-link" hidden style="display:none!important">';
const count = t.split(before).length - 1;
if (count !== 1) {
  console.error('Expected exactly 1 occurrence, found', count);
  process.exit(1);
}
t = t.replace(before, after);
fs.writeFileSync(path, t);
console.log('Replaced 1 occurrence. tm-faq-link now hidden.');
