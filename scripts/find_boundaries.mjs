import fs from 'fs';
const decoded = fs.readFileSync('/tmp/cr_decoded.txt','utf8');

// Find section markers
const markers = [
  'cr-hero-cinematic',
  'cr-bottom-blue-strip',
  '<section class="cr-what"',
  '<section class="cr-steps-sec"',
  '<section class="cr-why"',
  '<section class="cr-resource"',
  '<section class="cr-closing"',
  '<section class="cr-client-band"',
  '<section class="cr-options"',
  'dra-conv-sec',
  'dra-why-section',
  'diy-easy-section',
  '</main>'
];

for (const m of markers) {
  const idx = decoded.indexOf(m);
  console.log(`${idx >= 0 ? idx : 'NOT FOUND'}\t${m}`);
}

// Find the section boundaries we need to replace
// We want to replace from <section class="cr-what" ... up to just before <section class="cr-resource"
const startMarker = '<section class="cr-what"';
const endMarker = '<section class="cr-resource"';
const startIdx = decoded.indexOf(startMarker);
const endIdx = decoded.indexOf(endMarker);
console.log('\n--- Replacement region ---');
console.log('start (cr-what):', startIdx);
console.log('end (cr-resource):', endIdx);
if (startIdx >= 0 && endIdx >= 0) {
  console.log('region length:', endIdx - startIdx);
  console.log('region start:', JSON.stringify(decoded.slice(startIdx, startIdx+80)));
  console.log('region end:', JSON.stringify(decoded.slice(endIdx-80, endIdx)));
}
