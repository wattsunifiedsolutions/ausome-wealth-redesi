import fs from 'fs';

const FILE = 'src/content/dra-pages.ts';
const s = fs.readFileSync(FILE, 'utf8');

// checkpoint
fs.writeFileSync(FILE + '.checkpoint-slim-lib.bak', s);

// 1. Replace HTML section
const oldSection = '<section class="cr-client-band" id="credit-resource-library" aria-labelledby="dra-resource-title"><img src="https://vibe.filesafe.space/1795100135767119492/assets/32c90fbf-da11-42db-a0df-44c8cf4ca508.webp" alt="" width="680" height="453" loading="lazy"><div class="cr-client-band-copy"><h2 id="dra-resource-title">Explore Our <em>Resource Library</em></h2><p>Find guides, tools, and resources to work on your credit at your own pace.</p><a class="cr-client-button" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a><div class="cr-analysis-group" id="credit-analysis"><a class="cr-analysis-link" href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener">Get a Free Credit Analysis</a><p class="cr-analysis-note">Opens MyFreeScoreNow enrollment. The provider lists a $19.95 monthly membership fee. Review its terms before enrolling.</p></div><div class="cr-client-links"><a href="/faqs.html">Credit FAQs</a><a href="https://www.irs.gov/faqs" target="_blank" rel="noopener">IRS Tax FAQs</a></div></div></section>';

if (!s.includes(oldSection)) { console.log('ERR: old section not found'); process.exit(1); }

const newSection = '<section class="cr-lib-band" id="credit-resource-library" aria-labelledby="dra-resource-title"><div class="cr-lib-grid"><div class="cr-lib-photo"><img src="https://vibe.filesafe.space/1795100135767119492/assets/32c90fbf-da11-42db-a0df-44c8cf4ca508.webp" alt="Books, a laptop, and a plant on a desk" loading="lazy"></div><div class="cr-lib-mid"><h2 id="dra-resource-title">Explore Our Resource Library</h2><p class="cr-lib-sub">Practical credit guides and tools.</p><a class="cr-lib-btn" href="/resources.html">Browse the Digital Library</a></div><div class="cr-lib-right" id="credit-analysis"><div class="cr-lib-divider" aria-hidden="true"></div><div class="cr-lib-right-inner"><h3>Free Credit Analysis</h3><a class="cr-lib-analysis-link" href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener">View Credit Analysis &rarr;</a><p class="cr-lib-analysis-note">MyFreeScoreNow membership: $19.95/month.</p></div></div></div></section>';

let out = s.replace(oldSection, newSection);

// 2. Replace CSS - the cr-analysis CSS block. In the raw TS source \n appears as \\n
const oldCssPart = '.cr-client-links a{color:#f7e5c7;font-size:13px}.cr-analysis-group{margin-top:18px;text-align:center}.cr-analysis-link{color:#d6b783;font-size:14px;text-decoration:underline;text-underline-offset:3px}.cr-analysis-link:hover{color:#e8d4a0}.cr-analysis-link:focus-visible{outline:2px solid #d6b783;outline-offset:4px;border-radius:2px}.cr-analysis-note{font-size:12px;margin:8px auto 0;max-width:54ch;color:#eef0f4;line-height:1.5}';

if (!out.includes(oldCssPart)) { console.log('ERR: old css not found'); process.exit(1); }

const newCss = '.cr-lib-band{background:#f5efe3;border-top:1px solid #d6c08f;border-bottom:1px solid #d6c08f}.cr-lib-grid{display:grid;grid-template-columns:25% 43% 32%;align-items:center;width:100%;min-height:200px}.cr-lib-photo{overflow:hidden;height:100%;min-height:200px}.cr-lib-photo img{display:block;width:100%;height:100%;object-fit:cover}.cr-lib-mid{padding:20px 28px}.cr-lib-mid h2{font-family:Cormorant Garamond,Georgia,serif;font-size:clamp(22px,2.5vw,30px);color:#00183d;margin:0 0 6px}.cr-lib-sub{font-size:14px;color:#3a4759;margin:0 0 14px}.cr-lib-btn{display:inline-block;background:#00183d;color:#fff;font-size:14px;font-weight:700;text-decoration:none;padding:10px 22px;border-radius:6px}.cr-lib-btn:hover{background:#0a2a5e}.cr-lib-right{display:flex;align-items:stretch;height:100%;min-height:200px}.cr-lib-divider{width:1px;align-self:stretch;flex-shrink:0;background:#d6c08f}.cr-lib-right-inner{padding:20px 28px;display:flex;flex-direction:column;justify-content:center}.cr-lib-right-inner h3{font-family:Cormorant Garamond,Georgia,serif;font-size:18px;color:#00183d;margin:0 0 8px}.cr-lib-analysis-link{color:#d6b783;font-size:14px;text-decoration:underline;text-underline-offset:3px}.cr-lib-analysis-link:hover{color:#e8d4a0}.cr-lib-analysis-link:focus-visible{outline:2px solid #d6b783;outline-offset:4px;border-radius:2px}.cr-lib-analysis-note{font-size:12px;color:#5b6470;margin:6px 0 0;line-height:1.4}@media(max-width:760px){.cr-lib-grid{grid-template-columns:1fr;min-height:0}.cr-lib-photo{min-height:160px}.cr-lib-right{min-height:0}.cr-lib-divider{width:100%;height:1px;align-self:auto;margin:0}}';

out = out.replace(oldCssPart, newCss);

fs.writeFileSync(FILE, out);

// Verify
const v = fs.readFileSync(FILE, 'utf8');
console.log('export const pages:', v.includes('export const pages'));
console.log('cr-lib-band:', v.includes('cr-lib-band'));
console.log('credit-resource-library id:', v.includes('id="credit-resource-library"'));
console.log('credit-analysis id:', v.includes('id="credit-analysis"'));
console.log('Browse the Digital Library:', v.includes('Browse the Digital Library'));
console.log('View Credit Analysis:', v.includes('View Credit Analysis'));
console.log('19.95/month:', v.includes('19.95/month'));
const secStart = v.indexOf('cr-lib-band');
const secEnd = v.indexOf('</section>', secStart);
const secSlice = v.slice(secStart, secEnd);
console.log('No Credit FAQs in section:', !secSlice.includes('Credit FAQs'));
console.log('No IRS Tax FAQs in section:', !secSlice.includes('IRS Tax FAQs'));
console.log('No cr-client-band section:', !v.includes('class="cr-client-band" id="credit-resource-library"'));

// verify html line still valid TS
const lines = v.split('\n');
let idx = -1;
for (let i = 0; i < lines.length; i++) { if (lines[i].includes('"credit-resources"')) { idx = i; break; } }
let htmlLine = '';
for (let j = idx + 1; j < lines.length; j++) { if (lines[j].includes('html:')) { htmlLine = lines[j]; break; } }
const re = /^(\s*html:\s*')(.*)(',\s*)$/;
const m = htmlLine.match(re);
console.log('credit-resources html line valid TS:', !!m);
if (m) {
  console.log('content length:', m[2].length);
}