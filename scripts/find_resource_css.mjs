import fs from 'fs';
const h = fs.readFileSync('scripts/home_decoded.html', 'utf8');
// find all CSS rules mentioning resource
const re = /[^{}]*resource[^{}]*\{[^{}]*\}/g;
const matches = h.match(re) || [];
console.log('resource CSS rules:', matches.length);
matches.forEach((m, i) => {
  console.log('---RULE', i, '---');
  console.log(m.trim().slice(0, 600));
});
