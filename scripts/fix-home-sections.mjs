import fs from 'fs';
const f = 'src/content/dra-pages.ts';
let src = fs.readFileSync(f, 'utf8');
const orig = src;

const reps = [
  // 1. Training: remove max-width:22ch bottleneck on h2
  [
    'max-width:22ch!important;text-align:left!important;margin:0 0 10px!important',
    'text-align:left!important;margin:0 0 10px!important'
  ],
  // 2. Training: grid columns minmax(0,1fr) max-content, gap 36px
  [
    'grid-template-columns:1fr auto!important;align-items:center!important;gap:clamp(28px,4vw,56px)!important',
    'grid-template-columns:minmax(0,1fr) max-content!important;align-items:center!important;gap:36px!important'
  ],
  // 3. Training: compact vertical padding ~28px
  [
    'padding:clamp(24px,4vh,48px) clamp(40px,5vw,80px)!important;min-height:clamp(150px,15vw,235px)!important',
    'padding:clamp(20px,3vh,28px) clamp(40px,5vw,80px)!important;min-height:clamp(150px,15vw,235px)!important'
  ],
  // 4. Resource photo: remove padding so image fills panel edge to edge
  [
    'padding:clamp(20px,3vw,40px)!important;background:#efe4cf!important;overflow:hidden!important',
    'padding:0!important;background:#efe4cf!important;overflow:hidden!important'
  ],
  // 5. Resource img: eager load (only the resource-visual img)
  [
    'class="resource-visual" src="assets/resource-books.webp" alt="Navy credit and homebuyer guide books resting on a cream stone shelf" width="2172" height="724" loading="lazy"',
    'class="resource-visual" src="assets/resource-books.webp" alt="Navy credit and homebuyer guide books resting on a cream stone shelf" width="2172" height="724" loading="eager" fetchpriority="high"'
  ],
];

let count = 0;
for (const [from, to] of reps) {
  if (src.includes(from)) {
    src = src.replace(from, to);
    count++;
    console.log('OK: replaced #' + (reps.indexOf([from, to]) + 1));
  } else {
    console.log('MISS: #' + (reps.indexOf([from, to]) + 1) + ' — ' + from.slice(0, 60));
  }
}

if (count === 0) {
  console.log('NO replacements made, aborting');
  process.exit(1);
}

fs.writeFileSync(f, src);
console.log('Wrote ' + f + ', ' + count + ' replacements');
