import fs from 'fs';

fs.copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-closing-removal.bak');

const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

// In the TS file, newlines are literal \n (backslash-n)
const n = '\\n';

// The closing CTA section — exact string as it appears in the TS file
// It starts with \n<section class="cr-client-band cr-client-finale" and ends with </section>
// followed by \n\n<style>

// First, find and remove the entire closing section
const closingStart = '\\n<section class="cr-client-band cr-client-finale" id="closing"';
const closingEnd = '</div></div></section>';

const startIdx = src.indexOf(closingStart);
if (startIdx === -1) {
  console.log('CLOSING SECTION START NOT FOUND — aborting');
  process.exit(1);
}

// Find the end of this section (the </section> after the closing content)
const afterStart = src.indexOf(closingEnd, startIdx);
if (afterStart === -1) {
  console.log('CLOSING SECTION END NOT FOUND — aborting');
  process.exit(1);
}
const endIdx = afterStart + closingEnd.length;

// Check what follows — should be \n\n<style>
const after = src.slice(endIdx, endIdx + 20);
console.log('After closing section:', JSON.stringify(after));

// Remove the closing section (from startIdx to endIdx)
let out = src.slice(0, startIdx) + src.slice(endIdx);

// Now add id="credit-resource-library" to the resource library section
// The section is: <section class="cr-client-band" aria-labelledby="dra-resource-library-title">
// Actually let's check the exact markup — it's "cr-client-band" with no id currently
// From the dump: <section class="cr-client-band" aria-labelledby="dra-resource-title">
const oldResourceSection = '<section class="cr-client-band" aria-labelledby="dra-resource-title">';
const newResourceSection = '<section class="cr-client-band" id="credit-resource-library" aria-labelledby="dra-resource-title">';

if (!out.includes(oldResourceSection)) {
  console.log('RESOURCE SECTION NOT FOUND — aborting');
  process.exit(1);
}
out = out.replace(oldResourceSection, newResourceSection);

// Change href="#closing" to href="#credit-resource-library"
const oldHref = 'href="#closing"';
const newHref = 'href="#credit-resource-library"';

if (!out.includes(oldHref)) {
  console.log('CLOSING HREF NOT FOUND — aborting');
  process.exit(1);
}
out = out.replace(oldHref, newHref);

fs.writeFileSync('src/content/dra-pages.ts', out);

// Verify
console.log('closing section removed:', !out.includes('cr-client-finale'));
console.log('Your Credit Journey removed:', !out.includes('Your Credit Journey'));
console.log('MyFreeScoreNow removed:', !out.includes('MyFreeScoreNow'));
console.log('resource-library id added:', out.includes('id="credit-resource-library"'));
console.log('href retargeted:', out.includes('href="#credit-resource-library"'));
console.log('old #closing href gone:', !out.includes('href="#closing"'));
console.log('Resource Library still present:', out.includes('Resource Library'));
console.log('Browse the DIY Library still present:', out.includes('Browse the DIY Library'));
console.log('export const pages intact:', out.includes('export const pages'));