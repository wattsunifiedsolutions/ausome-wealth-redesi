import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const oldSide =
  'main .tm-reference-side{min-width:0}main .tm-reference-side .tm-section-header{margin:0 0 10px}main .tm-reference-side .tm-section-header h2{font:700 clamp(21px,2.6vw,30px)/1.1 Georgia,serif;margin:0}main .tm-reference-side .tm-path-grid{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}main .tm-reference-side .tm-path-step{padding:6px;flex:1 1 75px}main .tm-reference-side .tm-path-arrow{display:none}main .tm-reference-side .tm-path-num{width:25px;height:25px;font-size:13px}px}';

const newSide =
  'main .tm-reference-side{min-width:0;display:flex;flex-direction:column;justify-content:center}main .tm-reference-side .tm-section-header{margin:0 0 14px;text-align:left}main .tm-reference-side .tm-section-header h2{font:700 clamp(21px,2.6vw,30px)/1.1 Georgia,serif;margin:0}main .tm-reference-side .tm-path-grid{display:flex;flex-direction:column;gap:12px;max-width:340px;margin:0;position:relative;padding:4px 0}main .tm-reference-side .tm-path-grid::before{content:"";position:absolute;left:13px;top:16px;bottom:16px;width:2px;background:linear-gradient(180deg,#D6B783,#B89657);z-index:0}main .tm-reference-side .tm-path-step{display:flex;align-items:flex-start;gap:12px;padding:0;background:none;border:0;border-radius:0;box-shadow:none;text-align:left;position:relative;min-height:48px}main .tm-reference-side .tm-path-arrow{display:none}main .tm-reference-side .tm-path-num{width:28px;height:28px;font-size:14px;border-radius:50%;background:linear-gradient(135deg,#E6CA92,#D6B783 55%,#B89657);color:#001B3D;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 2px 6px rgba(184,146,74,.3);position:relative;z-index:1;margin:0}main .tm-reference-side .tm-path-step h3{font-size:16px;line-height:1.2;color:#001B3D;margin:0 0 3px}main .tm-reference-side .tm-path-step p{font-size:13px;line-height:1.4;color:#475569;margin:0}main .tm-reference-side .tm-path-step>div{min-width:0}';

if (!s.includes(oldSide)) { console.error('oldSide not found'); process.exit(1); }
s = s.replace(oldSide, newSide);

// Polish the column divider to be visible (subtle gold), desktop only
const oldDiv = 'main .tm-reference-side{border-left:1px solid rgba(184,146,74,.35);padding-left:28px;margin-left:14px}';
const newDiv = 'main .tm-reference-side{border-left:1px solid rgba(184,146,74,.5);padding-left:28px;margin-left:14px}';
if (!s.includes(oldDiv)) { console.error('oldDiv not found'); process.exit(1); }
s = s.replace(oldDiv, newDiv);

// Exact description copy
const descs = [
  ['Build a solid foundation in tax preparation, business setup, and key industry standards.',
   'Build a foundation in tax preparation and business setup.'],
  ['Put your knowledge into action with guided practice, real scenarios, and mentorship feedback.',
   'Practice with guided scenarios and feedback.'],
  ['Launch, attract clients, and build a sustainable, confidence-driven tax business with ongoing support.',
   'Build systems to attract and support clients.'],
];
for (const [a, b] of descs) {
  if (!s.includes(a)) { console.error('desc not found: ' + a); process.exit(1); }
  s = s.replace(a, b);
}

fs.writeFileSync(p, s);
console.log('done');