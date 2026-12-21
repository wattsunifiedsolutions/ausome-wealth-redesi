import fs from 'fs';
const FILE = 'src/content/dra-pages.ts';
const lines = fs.readFileSync(FILE, 'utf8').split('\n');
const idx = 158;
const line = lines[idx];

const oldRaw =
  '<h3>Alliance Partner</h3><div class="dcf-select-cost"><b>Initial Investment:</b><strong>$587</strong><small>($567 registration + $20 credit monitoring).</small></div><div class="dcf-select-cost"><b>Monthly Investment:</b><strong>$287</strong><small>($267 credit repair + $20 credit monitoring).</small></div><ul><li>Two credit profiles at the same address</li><li>Legacy Elite dispute support for both</li><li>Digital credit course included</li></ul><a class="dcf-btn" href="/credit-checkout?plan=alliance-partner">Select Alliance Partner</a></article>';

const newRaw =
  '<h3>Alliance Partner Program</h3><div class="dcf-select-cost"><strong>$587 Registration / $287 Monthly</strong></div><p class="dcf-select-sub">For couples or partners who want to repair BOTH credit profiles together and build financial alignment as a team.</p><a class="dcf-btn" href="/credit-checkout?plan=alliance-partner">Select Alliance Partner</a></article>';

const count = line.split(oldRaw).length - 1;
console.log('occurrences on line:', count);
if (count !== 1) { console.log('ERR: expected exactly 1'); process.exit(1); }

lines[idx] = line.replace(oldRaw, newRaw);
fs.writeFileSync(FILE, lines.join('\n'));

const v = fs.readFileSync(FILE, 'utf8').split('\n')[idx];
console.log('title:', v.includes('<h3>Alliance Partner Program</h3>'));
console.log('pricing:', v.includes('$587 Registration / $287 Monthly'));
console.log('description:', v.includes('For couples or partners who want to repair BOTH credit profiles together and build financial alignment as a team.'));
console.log('old title gone:', !v.includes('<h3>Alliance Partner</h3>'));
console.log('old bullets gone:', !v.includes('Two credit profiles at the same address'));
console.log('button kept:', v.includes('>Select Alliance Partner</a>'));
console.log('href kept:', v.includes('/credit-checkout?plan=alliance-partner'));
console.log('prestige intact:', v.includes('💎 The Prestige Package') && v.includes('$187 Enrollment Fee + $167/Month'));
console.log('legacy intact:', v.includes('👑 The Legacy Elite Package') && v.includes('$387 Enrollment Fee / $167/Month'));
