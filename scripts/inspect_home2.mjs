import fs from 'fs';
const h = fs.readFileSync('scripts/home_decoded.html', 'utf8');
console.log(h.slice(53400, 54200));
console.log('===END REGION===');
const mains = [...h.matchAll(/<main/g)];
console.log('main tags:', mains.length, mains.map((m) => m.index));
for (const t of ['hero-home', 'value-strip', 'class="story"', 'class="services"', 'training', 'concept-resources', 'resource', 'Explore']) {
  const p = h.indexOf(t);
  console.log(t, '->', p);
}
