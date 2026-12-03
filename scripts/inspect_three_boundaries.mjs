import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const keyIdx = src.indexOf('"credit-resources":');
const htmlMarker = src.indexOf('html:', keyIdx);
const qStart = src.indexOf("'", htmlMarker);
const htmlContent = src.slice(qStart + 1);
const closeIdx = htmlContent.indexOf("',\n  },");
const html = htmlContent.slice(0, closeIdx);

const whatStart = html.indexOf('<section class="cr-what"');
console.log('cr-what start:', whatStart);
const whatEnd = html.indexOf('</section>', whatStart) + '</section>'.length;
console.log('cr-what end:', whatEnd);

const diyStart = html.indexOf('<section class="diy-easy-section"', whatEnd);
console.log('diy-easy start:', diyStart);
const diyEnd = html.indexOf('</section>', diyStart) + '</section>'.length;
console.log('diy-easy end:', diyEnd);

const whyStart = html.indexOf('<section class="band-white dra-why-section"', diyEnd);
console.log('why-section start:', whyStart);
const whyEnd = html.indexOf('</section>', whyStart) + '</section>'.length;
console.log('why-section end:', whyEnd);

const convStart = html.indexOf('<div class="dra-conv-sec">', whyEnd);
console.log('conv-sec start:', convStart);
const afterConv = html.indexOf('<section class="cr-client-band"', convStart);
console.log('cr-client-band start (after conv):', afterConv);

console.log('\nReplace range:', whatStart, 'to', afterConv);
console.log('Content before range (last 100 chars):', JSON.stringify(html.slice(Math.max(0, whatStart - 100), whatStart)));
console.log('Content at afterConv (first 100 chars):', JSON.stringify(html.slice(afterConv, afterConv + 100)));
console.log('Total html length:', html.length);