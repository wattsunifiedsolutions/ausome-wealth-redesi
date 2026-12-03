import fs from 'fs';

const FILE = 'src/content/dra-pages.ts';

// 1. Start from navy-polish checkpoint (12 entries, clean tax + credit html)
let src = fs.readFileSync(FILE, 'utf8'); // already restored from navy-polish

// 2. Extract index, contact, faqs, promotions from accordion checkpoint
const acc = fs.readFileSync('src/content/dra-pages.ts.checkpoint-accordion.bak', 'utf8');
const ppClose = acc.indexOf('\n  },\n', acc.indexOf('"privacy-policy"'));
const baaOpen = acc.indexOf('"book-an-appointment"', ppClose);
// Raw TS source of the 4 entries (including the leading \n  },\n separator from privacy-policy)
const insertRegion = acc.slice(ppClose, baaOpen);
// Extract just the entries (skip the privacy-policy closing },)
const entriesOnly = insertRegion.replace(/^\n  },\n/, '\n');

// 3. Find insertion point in navy-polish file: after privacy-policy's closing },
const npPpClose = src.indexOf('\n  },\n', src.indexOf('"privacy-policy"'));
if (npPpClose === -1) { console.error('Cannot find privacy-policy in navy-polish'); process.exit(1); }
const npBaaOpen = src.indexOf('"book-an-appointment"', npPpClose);
if (npBaaOpen === -1) { console.error('Cannot find book-an-appointment in navy-polish'); process.exit(1); }
const npInsertRegion = src.slice(npPpClose, npBaaOpen);
// Replace the gap with the accordion entries
src = src.slice(0, npPpClose) + entriesOnly + src.slice(npBaaOpen);

// Verify entry count
const keys = (src.match(/^\s{2}"([^"]+)":\s*\{/gm) || []);
console.log('Entry count after insert:', keys.length);

// 4. Now decode the tax-services html and add CSS arcs
// Find the tax-services html literal
const tsIdx = src.indexOf('"tax-services"');
if (tsIdx === -1) { console.error('No tax-services entry'); process.exit(1); }
const htmlIdx = src.indexOf('html: ', tsIdx);
const htmlStart = htmlIdx + 'html: '.length;

// Determine quote type
const quoteChar = src[htmlStart];
if (quoteChar !== "'" && quoteChar !== '`' && quoteChar !== '"') {
  console.error('Unexpected quote char:', JSON.stringify(quoteChar));
  process.exit(1);
}

// Find the matching close quote (account for escaped quotes)
let i = htmlStart + 1;
let htmlContentEscaped = '';
let depth = 0;
while (i < src.length) {
  if (src[i] === '\\') {
    htmlContentEscaped += src[i] + src[i + 1];
    i += 2;
    continue;
  }
  if (src[i] === quoteChar) {
    break;
  }
  htmlContentEscaped += src[i];
  i++;
}
if (i >= src.length) { console.error('Unterminated html string'); process.exit(1); }
const htmlEnd = i; // position of closing quote

// Unescape the html content
let html;
if (quoteChar === '`') {
  // Backtick: only \` and ${ need escaping, but for our purposes, just handle \' and \\
  html = htmlContentEscaped.replace(/\\`/g, '`').replace(/\\\$/g, '$').replace(/\\\\/g, '\\');
} else {
  // Single or double quoted: handle \' or \", \\, \n, \t, \r
  html = htmlContentEscaped
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\r/g, '\r')
    .replace(/\\\\/g, '\\');
}

console.log('Decoded html length:', html.length);
console.log('main count:', (html.match(/<main/g) || []).length);
console.log('footer count:', (html.match(/<footer/g) || []).length);

// 5. Add nav arc CSS: insert before the nav style's </style>
const navStyleEnd = html.indexOf('</style>', html.indexOf('header.dra-header.dra-unified-nav'));
if (navStyleEnd === -1) { console.error('Cannot find nav style end'); process.exit(1); }

const navArcCss = `header.dra-header.dra-unified-nav .dra-header-inner{position:relative;z-index:2}header.dra-header.dra-unified-nav::before,header.dra-header.dra-unified-nav::after{content:"";position:absolute;bottom:0;width:72px;height:72px;pointer-events:none;z-index:0;opacity:.45}header.dra-header.dra-unified-nav::before{left:0;background:repeating-radial-gradient(ellipse at 115% 160%,transparent 0 14px,#c5a064 15px,transparent 16px 26px),linear-gradient(133deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 0 100%,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 0 100%,#000 0 52%,transparent 70%)}header.dra-header.dra-unified-nav::after{right:0;background:repeating-radial-gradient(ellipse at -15% 160%,transparent 0 14px,#c5a064 15px,transparent 16px 26px),linear-gradient(47deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 100% 100%,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 100% 100%,#000 0 52%,transparent 70%)}@media(max-width:780px){header.dra-header.dra-unified-nav::before,header.dra-header.dra-unified-nav::after{display:none!important}}`;

html = html.slice(0, navStyleEnd) + navArcCss + html.slice(navStyleEnd);

// 6. Add pricing arc CSS: insert a new <style> before </main>
const mainEnd = html.indexOf('</main>');
if (mainEnd === -1) { console.error('Cannot find </main>'); process.exit(1); }

const pricingArcCss = `<style>#main.tax-prep-page .tp-pricing{position:relative}#main.tax-prep-page .tp-pricing::before,#main.tax-prep-page .tp-pricing::after{content:"";position:absolute;top:0;width:104px;height:104px;pointer-events:none;z-index:0;opacity:.85}#main.tax-prep-page .tp-pricing::before{left:0;background:repeating-radial-gradient(ellipse at 115% 160%,transparent 0 19px,#c5a064 20px,transparent 21px 34px),linear-gradient(133deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 0 0,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 0 0,#000 0 52%,transparent 70%)}#main.tax-prep-page .tp-pricing::after{right:0;background:repeating-radial-gradient(ellipse at -15% 160%,transparent 0 19px,#c5a064 20px,transparent 21px 34px),linear-gradient(47deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 100% 0,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 100% 0,#000 0 52%,transparent 70%)}#main.tax-prep-page .tp-pricing-inner{position:relative;z-index:1}@media(max-width:600px){#main.tax-prep-page .tp-pricing::before,#main.tax-prep-page .tp-pricing::after{width:72px;height:72px;opacity:.6}}@media(max-width:380px){#main.tax-prep-page .tp-pricing::before,#main.tax-prep-page .tp-pricing::after{display:none!important}}</style>`;

html = html.slice(0, mainEnd) + pricingArcCss + html.slice(mainEnd);

// 7. Re-encode with JSON.stringify (produces double-quoted string)
const newHtmlLiteral = JSON.stringify(html);

// 8. Replace the old html literal in the source
const oldLiteral = quoteChar + htmlContentEscaped + quoteChar;
const oldStart = htmlStart;
const oldEnd = htmlEnd + 1; // include closing quote

// Verify our extracted content matches
const verifyOld = src.slice(oldStart, oldEnd);
if (verifyOld !== oldLiteral) {
  console.error('Mismatch between extracted and actual literal!');
  console.error('Extracted len:', oldLiteral.length, 'Actual len:', verifyOld.length);
  process.exit(1);
}

src = src.slice(0, oldStart) + newHtmlLiteral + src.slice(oldEnd);

// 9. Write
fs.writeFileSync(FILE + '.checkpoint-tax-final-pre.bak', fs.readFileSync(FILE, 'utf8'));
fs.writeFileSync(FILE, src, 'utf8');

// Verify
const finalKeys = (src.match(/^\s{2}"([^"]+)":\s*\{/gm) || []);
console.log('Final entry count:', finalKeys.length);
console.log('File size:', src.length);
console.log('DONE');