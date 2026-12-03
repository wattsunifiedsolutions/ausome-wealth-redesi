import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-accordion.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

const key = src.indexOf('"tax-mentorship": {');
const htmlIdx = src.indexOf("html: '", key);
let p = htmlIdx + 7, esc = false;
while (p < src.length) {
  const c = src[p];
  if (esc) { esc = false; p++; continue; }
  if (c === '\\') { esc = true; p++; continue; }
  if (c === "'") break;
  p++;
}
const htmlStart = htmlIdx + 7;
const htmlEnd = p;
const raw = src.slice(htmlStart, htmlEnd);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');

// Find the checklist UL by locating the string and extracting to </ul>
const ulStart = html.indexOf('<ul class="tmr-check-list"');
if (ulStart === -1) { console.error('UL START NOT FOUND'); process.exit(1); }
const ulEnd = html.indexOf('</ul>', ulStart);
if (ulEnd === -1) { console.error('UL END NOT FOUND'); process.exit(1); }
const oldUl = html.slice(ulStart, ulEnd + 5);
console.log('Found old UL, length:', oldUl.length);

const items = [
  ['1', 'Creating your company name &amp; brand identity', 'Choose a memorable business name and build a brand identity that reflects your professional tax practice and attracts the right clients.'],
  ['2', 'Registering &amp; structuring your LLC', 'Set up your LLC, register with the state, and open a dedicated business bank account to keep your finances clean and compliant.'],
  ['3', 'Applying for your IRS PTIN &amp; EFIN', 'Apply for your Preparer Tax Identification Number and Electronic Filing Identification Number so you can legally prepare and e-file returns.'],
  ['4', 'Setting up bank products &amp; software accounts', 'Connect with bank product providers and configure your professional tax software so you can offer refunds and file returns efficiently.'],
  ['5', 'IRS due diligence &amp; tax security compliance', 'Meet IRS due diligence requirements and implement data security standards to protect client information and stay audit ready.'],
  ['6', 'Client intake, pricing &amp; marketing workflows', 'Build smooth client intake forms, set clear pricing, and create marketing workflows to attract and retain clients all season.'],
];

const detailsHtml = items.map(([num, title, body]) =>
  '<details class="tmr-acc-item"><summary class="tmr-acc-sum"><span class="tmr-acc-num">' + num + '</span><span class="tmr-acc-title">' + title + '</span><span class="tmr-acc-icon" aria-hidden="true">+</span></summary><div class="tmr-acc-body"><p>' + body + '</p></div></details>'
).join('');
const newAccordion = '<div class="tmr-acc">' + detailsHtml + '</div>';

html = html.slice(0, ulStart) + newAccordion + html.slice(ulEnd + 5);

// Add scoped CSS right after the .tmr-check-list li span rule
const cssAnchor = '.tmr-check-list li span {\n    color: var(--tmr-gold-hover);\n    font-weight: 800;\n  }';
if (!html.includes(cssAnchor)) { console.error('CSS ANCHOR NOT FOUND'); process.exit(1); }

const accCssLines = [
  '  /* Interactive accordion for the 6-step checklist */',
  '  .tmr-acc{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px}',
  '  .tmr-acc-item{background:#fff;border:1px solid rgba(184,146,74,.25);border-radius:10px;overflow:hidden;transition:box-shadow .2s ease,border-color .2s ease}',
  '  .tmr-acc-item[open]{border-color:var(--tmr-gold);box-shadow:0 6px 18px rgba(11,25,44,.08)}',
  '  .tmr-acc-sum{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:14px 16px;font-size:.92rem;color:var(--tmr-navy);font-weight:600}',
  '  .tmr-acc-sum::-webkit-details-marker{display:none}',
  '  .tmr-acc-num{flex:0 0 26px;width:26px;height:26px;border-radius:50%;background:var(--tmr-navy);color:var(--tmr-gold-light);display:flex;align-items:center;justify-content:center;font-size:.8rem;font-weight:700}',
  '  .tmr-acc-title{flex:1}',
  '  .tmr-acc-icon{flex:0 0 20px;width:20px;height:20px;display:flex;align-items:center;justify-content:center;color:var(--tmr-gold-hover);font-size:1.2rem;font-weight:700;transition:transform .2s ease}',
  '  .tmr-acc-item[open] .tmr-acc-icon{transform:rotate(45deg)}',
  '  .tmr-acc-body{padding:0 16px 16px 54px}',
  '  .tmr-acc-body p{margin:0;font-size:.85rem;line-height:1.55;color:var(--tmr-text)}',
  '  @media(max-width:680px){.tmr-acc-body{padding-left:16px}}',
];
const accCss = '\n' + accCssLines.join('\n');
html = html.replace(cssAnchor, cssAnchor + accCss);

// Re-escape for single-quoted TS string
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const finalResult = src.slice(0, htmlStart) + escaped + src.slice(htmlEnd);
writeFileSync('src/content/dra-pages.ts', finalResult);

// Verify
const verify = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKey = verify.indexOf('"tax-mentorship": {');
const vHtmlIdx = verify.indexOf("html: '", vKey);
let vp = vHtmlIdx + 7, vesc = false;
while (vp < verify.length) {
  const c = verify[vp];
  if (vesc) { vesc = false; vp++; continue; }
  if (c === '\\') { vesc = true; vp++; continue; }
  if (c === "'") break;
  vp++;
}
const vRaw = verify.slice(vHtmlIdx + 7, vp);
let vHtml = vRaw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
console.log('has tmr-acc:', vHtml.includes('tmr-acc'));
console.log('details count:', (vHtml.match(/<details class="tmr-acc-item"/g) || []).length);
console.log('old ul gone:', !vHtml.includes('tmr-check-list"><li>'));
console.log('css present:', vHtml.includes('.tmr-acc{'));
console.log('real newline in raw:', /\n/.test(vRaw) ? 'YES BAD' : 'no good');
