import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const keyStr = '"credit-resources":';
const idx = src.indexOf(keyStr);
console.log('credit-resources key at offset:', idx);
const htmlMarker = src.indexOf('html:', idx);
console.log('html: marker at offset:', htmlMarker);
const afterHtml = src.indexOf("'", htmlMarker);
console.log('opening quote at offset:', afterHtml);
const entryEnd = src.indexOf('\n    },', afterHtml);
console.log('entry end at offset:', entryEnd);
const htmlContent = src.slice(afterHtml + 1, entryEnd);
const lastQuote = htmlContent.lastIndexOf("'");
console.log('last quote in html at relative offset:', lastQuote);

const mainStart = htmlContent.indexOf('<main id="main"');
console.log('\n<main start (relative):', mainStart);
const mainEnd = htmlContent.indexOf('</main>', mainStart);
console.log('</main> end (relative):', mainEnd);

console.log('\n--- 300 chars before <main ---');
console.log(htmlContent.slice(Math.max(0, mainStart - 300), mainStart));

console.log('\n--- 300 chars after </main> ---');
console.log(htmlContent.slice(mainEnd + 7, mainEnd + 307));

console.log('\n--- Content checks ---');
const checks = [
  ['cr-hero-cinematic', 'cr-hero-cinematic'],
  ['cr-what', 'cr-what'],
  ['cr-steps-sec', 'cr-steps-sec'],
  ['cr-why', 'cr-why'],
  ['cr-resource', 'cr-resource'],
  ['cr-closing', 'cr-closing'],
  ['dra-conv-sec', 'dra-conv-sec'],
  ['cr-client-band', 'cr-client-band'],
  ['cr-founder', 'cr-founder'],
  ['diy-easy-section', 'diy-easy-section'],
  ['dra-why-section', 'dra-why-section'],
  ['dra-client-proof', 'dra-client-proof'],
  ['dra-analysis-feature', 'dra-analysis-feature'],
];
for (const [label, needle] of checks) {
  console.log(`has ${label}:`, htmlContent.includes(needle));
}

const sectionMatches = [...htmlContent.matchAll(/<section[^>]*>/g)];
console.log('\n--- <section> tags ---');
sectionMatches.forEach(m => console.log('  @', m.index, ':', m[0].slice(0, 100)));