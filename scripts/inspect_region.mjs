import fs from 'fs';
const decoded = fs.readFileSync('/tmp/cr_decoded.txt','utf8');

// Print the region from cr-what to cr-client-band
const startIdx = decoded.indexOf('<section class="cr-what"');
const endIdx = decoded.indexOf('<section class="cr-client-band"');
console.log('start:', startIdx, 'end:', endIdx);
const region = decoded.slice(startIdx, endIdx);
console.log('region length:', region.length);
console.log('=== REGION START ===');
console.log(region.slice(0, 500));
console.log('=== REGION END ===');
console.log(region.slice(-500));
console.log('=== ALL <section tags in region ===');
const secMatches = [...region.matchAll(/<section[^>]*class="([^"]*)"/g)];
for (const m of secMatches) console.log(m.index, m[1]);
console.log('=== all </section> in region ===');
const closeMatches = [...region.matchAll(/<\/section>/g)];
console.log('count:', closeMatches.length);
