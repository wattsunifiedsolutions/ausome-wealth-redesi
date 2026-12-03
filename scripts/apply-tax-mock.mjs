import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tax-mock.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// Locate the tax-services html string
const keyIdx = src.indexOf('"tax-services": {');
const htmlIdx = src.indexOf("html: '", keyIdx);
const htmlStart = htmlIdx + 7;
const closeIdx = src.indexOf("',\n    css:", htmlStart);
const oldEscaped = src.slice(htmlStart, closeIdx);

// Decode to actual HTML
let html = oldEscaped
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');

// --- Edit 1: Reduce trust items from 5 to 3 ---
// Keep only the first 3 tp-trust-item divs
const trustStart = html.indexOf('<div class="tp-trust">');
const trustEnd = html.indexOf('</div>\n</div>\n</div>\n</section>', trustStart);
if (trustStart !== -1) {
  // Find all trust items
  const trustSection = html.slice(trustStart, html.indexOf('</div>', trustStart) + 6);
  // Actually let's find the closing of tp-trust div
  const afterTrust = html.indexOf('</div>\n<div class="tp-side">', trustStart);
  if (afterTrust !== -1) {
    const trustBlock = html.slice(trustStart, afterTrust);
    // Count items
    const items = [...trustBlock.matchAll(/<div class="tp-trust-item">[\s\S]*?<\/div><\/div>/g)];
    // Keep first 3, remove items 4 and 5
    // Find items 4 and 5 and remove them
    let newTrust = trustBlock;
    // Remove the 4th item (Explained in plain language) and 5th item (Individuals, families & businesses)
    // Actually keep items 1-3: "Every return reviewed", "Clear pricing", "Every deduction"
    // Remove items 4-5 by finding their content
    const items4on = [...newTrust.matchAll(/<div class="tp-trust-item">[\s\S]*?<\/div><\/div>/g)];
    // Keep only first 3
    let kept = items4on.slice(0, 3).map(m => m[0]).join('\n');
    html = html.slice(0, trustStart) + '<div class="tp-trust">\n' + kept + '\n' + html.slice(afterTrust);
  }
}

// --- Edit 2: Replace em-dashes in visible text with natural punctuation ---
// Tag-aware: only replace in text nodes (between > and <), not in CSS/JS/attributes
const dashFixes = [
  [/filed — not rushed/g, 'filed, not rushed'],
  [/return — not just/g, 'return, not just'],
  [/families — W-2s/g, 'families: W-2s'],
  [/consultation — you approve/g, 'consultation. You approve'],
  [/rush — waitlist/g, 'rush. Waitlist'],
  [/book — mention/g, 'book. Mention'],
];

let outParts = [];
let lastIndex = 0;
let i = 0;
while (i < html.length) {
  if (html[i] === '<') {
    const text = html.slice(lastIndex, i);
    let modText = text;
    for (const [re, rep] of dashFixes) modText = modText.replace(re, rep);
    outParts.push(modText);
    const tagEnd = html.indexOf('>', i);
    if (tagEnd === -1) { outParts.push(html.slice(i)); lastIndex = html.length; i = html.length; break; }
    outParts.push(html.slice(i, tagEnd + 1));
    lastIndex = tagEnd + 1;
    i = tagEnd + 1;
  } else {
    i++;
  }
}
const remText = html.slice(lastIndex);
let modRem = remText;
for (const [re, rep] of dashFixes) modRem = modRem.replace(re, rep);
outParts.push(modRem);
html = outParts.join('');

// Also fix em-dashes in the <script> block (JS string literals)
// "Personal Tax Preparation — from $487" -> use comma
html = html.replace(/Preparation — from/g, 'Preparation, from');
html = html.replace(/\\u2014/g, ', ');  // JS escaped em-dash -> comma space

// Re-escape as single-quoted TS string
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const finalResult = src.slice(0, htmlStart) + escaped + src.slice(closeIdx);
writeFileSync('src/content/dra-pages.ts', finalResult);

// Verify
const verify = readFileSync('src/content/dra-pages.ts', 'utf8');
const routeCount = (verify.match(/^\s*"?[a-z-]+"?:\s*\{/gm) || []).length;
console.log('route count:', routeCount);
const tsIdx2 = verify.indexOf('"tax-services": {');
const tsHtml2 = verify.indexOf("html: '", tsIdx2);
const tsClose2 = verify.indexOf("',\n    css:", tsHtml2);
const region = verify.slice(tsHtml2, tsClose2);
console.log('real newline in tax region:', /\n/.test(region));
console.log('em-dash count in tax region:', (region.match(/—/g) || []).length);
console.log('tp-trust-item count:', (region.match(/tp-trust-item/g) || []).length);