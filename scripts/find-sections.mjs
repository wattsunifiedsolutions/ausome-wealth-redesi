import fs from 'fs';
const html = fs.readFileSync('scripts/cr-full-html.txt', 'utf8');

// Find the three sections to replace:
// 1. The cr-what section (current founder) → replace with dra-founder
// 2. The cr-steps-sec section (current DIY steps) → replace with dra-diy-steps
// 3. The cr-why section (current Why Choose) → replace with dra-credit-options
// Also remove the separate dra-conv-sec (side-by-side CTA row) since Why Choose now includes the CTA

// But first, let me understand the current structure by finding section boundaries
const sections = [
  'cr-hero-cinematic',
  'cr-bottom-blue-strip',
  'cr-what',
  'cr-steps-sec',
  'cr-why',
  'dra-conv-sec',
  'cr-client-band',
  'cr-client-finale',
];

for (const s of sections) {
  const idx = html.indexOf(s);
  console.log(`${s}: ${idx}`);
}

// Find the cr-what section start
const whatStart = html.indexOf('<section class="cr-what"');
console.log('\ncr-what section start:', whatStart);

// Find where cr-what ends and cr-steps begins
const stepsStart = html.indexOf('<section class="cr-steps-sec"');
console.log('cr-steps-sec start:', stepsStart);

// Find cr-why
const whyStart = html.indexOf('<section class="cr-why"');
console.log('cr-why start:', whyStart);

// Find dra-conv-sec
const convStart = html.indexOf('<div class="dra-conv-sec"');
console.log('dra-conv-sec start:', convStart);

// Find cr-client-band (resource library)
const bandStart = html.indexOf('<section class="cr-client-band"');
console.log('cr-client-band start:', bandStart);

// Show context around each boundary
console.log('\n--- around cr-what start ---');
console.log(JSON.stringify(html.slice(whatStart - 50, whatStart + 100)));

console.log('\n--- around cr-steps start ---');
console.log(JSON.stringify(html.slice(stepsStart - 50, stepsStart + 100)));

console.log('\n--- around cr-why start ---');
console.log(JSON.stringify(html.slice(whyStart - 50, whyStart + 100)));

console.log('\n--- around dra-conv-sec start ---');
console.log(JSON.stringify(html.slice(convStart - 50, convStart + 100)));

console.log('\n--- around cr-client-band start ---');
console.log(JSON.stringify(html.slice(bandStart - 50, bandStart + 100)));
