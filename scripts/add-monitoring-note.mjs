import fs from 'fs';
const FILE = 'src/content/dra-pages.ts';
let s = fs.readFileSync(FILE, 'utf8');
const before = s;

// 1) Prestige note
const p1 = '<div class="dcf-select-cost"><strong>$187 Enrollment Fee + $167/Month</strong></div>';
const p1n = '<div class="dcf-select-cost"><strong>$187 Enrollment Fee + $167/Month</strong><small class="dcf-select-monitor">($167 registration + $20 credit monitoring | $147 credit repair + $20 credit monitoring monthly)</small></div>';
// 2) Legacy Elite note
const p2 = '<div class="dcf-select-cost"><strong>$387 Enrollment Fee / $167/Month</strong></div>';
const p2n = '<div class="dcf-select-cost"><strong>$387 Enrollment Fee / $167/Month</strong><small class="dcf-select-monitor">($367 registration + $20 credit monitoring | $147 credit repair + $20 credit monitoring monthly)</small></div>';
// 3) Alliance note
const p3 = '<div class="dcf-select-cost"><strong>$587 Registration / $287 Monthly</strong></div>';
const p3n = '<div class="dcf-select-cost"><strong>$587 Registration / $287 Monthly</strong><small class="dcf-select-monitor">($567 registration + $20 credit monitoring | $267 credit repair + $20 credit monitoring monthly)</small></div>';

for (const [a, b, label] of [[p1, p1n, 'prestige'], [p2, p2n, 'legacy'], [p3, p3n, 'alliance']]) {
  const n = s.split(a).length - 1;
  if (n !== 1) { console.log('ERR count', label, n); process.exit(1); }
  s = s.replace(a, b);
}

// 4) CSS for the note, appended after the existing cost small rule
const cssAnchor = '.dra-credit-funnel #credit-plans .dcf-select-cost small{font-size:12px;line-height:1.4}';
if (!s.includes(cssAnchor)) { console.log('ERR css anchor'); process.exit(1); }
const cssAdd = cssAnchor + '.dra-credit-funnel #credit-plans .dcf-select-cost small.dcf-select-monitor{display:block;margin-top:3px;font-size:12px;line-height:1.45;color:#5b6472;letter-spacing:0}.dra-credit-funnel #credit-plans .dcf-select-featured .dcf-select-cost small.dcf-select-monitor{color:#d9ccb4}';
s = s.replace(cssAnchor, cssAdd);

// 5) Disclaimer line
const oldNote = 'Credit monitoring is outsourced and billed separately as a third-party service. It is required to maintain active participation in the credit repair program. Confirm current fees and billing terms before enrollment.';
const newNote = 'Credit monitoring is outsourced through MyFreeScoreNow ($20/month) and billed separately as a third-party service. It is required to maintain active participation in the credit repair program. Confirm current fees and billing terms before enrollment.';
const cn = s.split(oldNote).length - 1;
if (cn !== 1) { console.log('ERR note count', cn); process.exit(1); }
s = s.replace(oldNote, newNote);

fs.writeFileSync(FILE, s);
console.log('changed bytes', s.length - before.length);
console.log('prestige note:', s.includes('$167 registration + $20 credit monitoring'));
console.log('legacy note:', s.includes('$367 registration + $20 credit monitoring'));
console.log('alliance note:', s.includes('$567 registration + $20 credit monitoring'));
console.log('disclaimer:', s.includes('outsourced through MyFreeScoreNow ($20/month)'));
console.log('css:', s.includes('small.dcf-select-monitor'));
