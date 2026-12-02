import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// Find the second (real) tax-mentorship entry at line 114
const firstTm = s.indexOf(`"tax-mentorship": {`);
const tmIdx = s.indexOf(`"tax-mentorship": {`, firstTm + 1);
const htmlKey = `html: '`;
const htmlStart = s.indexOf(htmlKey, tmIdx) + htmlKey.length;
const htmlEnd = s.indexOf(`',`, htmlStart);
let html = s.slice(htmlStart, htmlEnd);

console.log('HTML length:', html.length);
console.log('Has tm-path-section:', html.includes('tm-path-section'));
console.log('Has Growth Path:', html.includes('Growth Path'));

// 1. Replace the old <section class="tm-path-section">...</section> with clean dra-gp-* markup
const oldStart = html.indexOf('<section class="tm-path-section">');
const oldEnd = html.indexOf('</section>', oldStart) + '</section>'.length;

const newMarkup = [
  `<div class="dra-gp-wrap">`,
  `<h2 class="dra-gp-title">Your Growth Path</h2>`,
  `<div class="dra-gp-list">`,
  `<div class="dra-gp-row"><div class="dra-gp-badge">1</div><div class="dra-gp-text"><h3>Learn</h3><p>Build a foundation in tax preparation and business setup.</p></div></div>`,
  `<div class="dra-gp-row"><div class="dra-gp-badge">2</div><div class="dra-gp-text"><h3>Apply</h3><p>Practice with guided scenarios and feedback.</p></div></div>`,
  `<div class="dra-gp-row"><div class="dra-gp-badge">3</div><div class="dra-gp-text"><h3>Grow</h3><p>Build systems to attract and support clients.</p></div></div>`,
  `</div>`,
  `</div>`
].join(`\n`);

html = html.slice(0, oldStart) + newMarkup + html.slice(oldEnd);

// 2. Add new dra-gp-* CSS as a <style> block before the last </style> before <div class="tm-page">
const gpCss = [
  `<style>`,
  `.dra-gp-wrap{text-align:center;padding:0;background:transparent;border:0}`,
  `.dra-gp-title{font-family:'Noto Serif Display',Georgia,serif;font-size:clamp(21px,2.4vw,30px);color:#0B192C;margin:0 0 18px;text-align:center;font-weight:700}`,
  `.dra-gp-list{display:flex;flex-direction:column;gap:22px;position:relative;max-width:420px;margin:24px auto 0;padding:0}`,
  `.dra-gp-list::before{content:"";position:absolute;left:15px;top:16px;bottom:28px;width:2px;background:rgba(184,146,74,0.45);z-index:0;pointer-events:none}`,
  `.dra-gp-row{display:flex;flex-direction:row;align-items:flex-start;gap:16px;position:relative;z-index:1;background:transparent;border:none;box-shadow:none;padding:0}`,
  `.dra-gp-badge{min-width:32px;width:32px;height:32px;border-radius:50%;background:#B8924A;color:#FFFFFF;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;margin-top:2px;flex-shrink:0}`,
  `.dra-gp-text{flex:1;text-align:left;min-width:0}`,
  `.dra-gp-text h3{margin:0 0 4px 0;font-size:18px;color:#0B192C;font-weight:700;line-height:1.2}`,
  `.dra-gp-text p{margin:0;font-size:14px;line-height:1.5;color:#475569}`,
  `</style>`
].join(`\n`);

const tmPageIdx = html.indexOf('<div class="tm-page">');
const lastStyleClose = html.lastIndexOf('</style>', tmPageIdx);
html = html.slice(0, lastStyleClose) + gpCss + `\n` + html.slice(lastStyleClose);

// 3. Remove all .tm-path-* CSS rules from all style blocks
// Handle base rules (simple selectors with single property block)
const baseRules = [
  /\.tm-path-section \{[^}]*\}/g,
  /\.tm-path-grid \{[^}]*\}/g,
  /\.tm-path-step \{[^}]*\}/g,
  /\.tm-path-num \{[^}]*\}/g,
  /\.tm-path-step h3 \{[^}]*\}/g,
  /\.tm-path-step p \{[^}]*\}/g,
  /\.tm-path-step>div\{[^}]*\}/g,
  /\.tm-path-arrow \{[^}]*\}/g,
  /\.tm-path-arrow\{[^}]*\}/g,
  /\.tm-path-grid\{[^}]*\}/g,
];

for (const re of baseRules) {
  html = html.replace(re, '');
}

// Handle compound selectors (main .tm-path-*, main .tm-reference-bottom .tm-path-*)
const compoundPatterns = [
  /main \.tm-path-section[^{]*\{[^}]*\}/g,
  /main \.tm-path-grid[^{]*\{[^}]*\}/g,
  /main \.tm-path-step[^{]*\{[^}]*\}/g,
  /main \.tm-path-num[^{]*\{[^}]*\}/g,
  /main \.tm-path-arrow[^{]*\{[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-section[^{]*\{[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-grid[^{]*\{[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-step[^{]*\{[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-num[^{]*\{[^}]*\}/g,
  /main \.tm-reference-bottom \.tm-path-arrow[^{]*\{[^}]*\}/g,
];

for (const re of compoundPatterns) {
  html = html.replace(re, '');
}

// Clean up @media blocks that only contained tm-path rules (now empty)
html = html.replace(/@media\([^)]*\)\s*\{\s*\}\\n/g, '');
html = html.replace(/@media\([^)]*\)\s*\{\s*\}/g, '');

// Check remaining tm-path references
const remaining = (html.match(/tm-path/g) || []).length;
console.log('Remaining tm-path references:', remaining);

// If remaining, show context
if (remaining > 0) {
  let idx = 0;
  while (idx < html.length) {
    const pos = html.indexOf('tm-path', idx);
    if (pos === -1) break;
    console.log('  ...', html.slice(Math.max(0, pos - 40), pos + 60).replace(/\n/g, '\\n'), '...');
    idx = pos + 7;
  }
}

console.log('Has dra-gp:', html.includes('dra-gp'));

// Write back
s = s.slice(0, htmlStart) + html + s.slice(htmlEnd);
fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);