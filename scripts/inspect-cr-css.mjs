import { readFileSync } from 'fs';
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const key = src.indexOf('"credit-resources": {');
const htmlIdx = src.indexOf("html: '", key);
let p = htmlIdx + 7, esc = false;
while (p < src.length) {
  const c = src[p];
  if (esc) { esc = false; p++; continue; }
  if (c === '\\') { esc = true; p++; continue; }
  if (c === "'") break;
  p++;
}
const raw = src.slice(htmlIdx + 7, p);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');

// Print the CSS for dra-diy-steps, dra-credit-options, cr-lib-band
function printBlock(name) {
  const i = html.indexOf(name);
  console.log('\n===== ' + name + ' first occurrence context =====');
  console.log(html.slice(i, i + 120));
}

// Extract all <style> blocks
const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]);
console.log('num style blocks:', styles.length);
const allCss = styles.join('\n/* --- block --- */\n');

// Find rules referencing our sections
for (const sel of ['dra-diy-steps', 'dra-credit-options', 'cr-lib-band', 'cr-lib-photo', 'cr-lib-copy', 'cr-lib-links', 'credit-analysis']) {
  const re = new RegExp('[^{}]*' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[^{}]*\\{[^}]*\\}', 'g');
  const matches = allCss.match(re) || [];
  console.log('\n===== rules for ' + sel + ' (' + matches.length + ') =====');
  console.log(matches.join('\n'));
}

// Print media queries <= 600 and <=580
console.log('\n===== @media max-width:600 =====');
const m600 = allCss.indexOf('@media(max-width:600px)');
if (m600 !== -1) {
  // find matching brace
  let depth = 0, start = allCss.indexOf('{', m600), end = start;
  for (let i = start; i < allCss.length; i++) {
    if (allCss[i] === '{') depth++;
    else if (allCss[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  console.log(allCss.slice(m600, end + 1));
}
console.log('\n===== @media max-width:580 =====');
const m580 = allCss.indexOf('@media (max-width: 580px)');
if (m580 !== -1) {
  let depth = 0, start = allCss.indexOf('{', m580), end = start;
  for (let i = start; i < allCss.length; i++) {
    if (allCss[i] === '{') depth++;
    else if (allCss[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  console.log(allCss.slice(m580, end + 1));
}

// Print the markup of the cr-lib-band section
const libStart = html.indexOf('<section class="cr-lib-band"');
const libEnd = html.indexOf('</section>', libStart);
console.log('\n===== cr-lib-band markup =====');
console.log(html.slice(libStart, libEnd + 10));

// Print diy-steps markup
const dsStart = html.indexOf('<section class="dra-diy-steps"');
const dsEnd = html.indexOf('</section>', dsStart);
console.log('\n===== dra-diy-steps markup =====');
console.log(html.slice(dsStart, dsEnd + 10));

// credit-options markup
const coStart = html.indexOf('<section class="dra-credit-options"');
const coEnd = html.indexOf('</section>', coStart);
console.log('\n===== dra-credit-options markup =====');
console.log(html.slice(coStart, coEnd + 10));
