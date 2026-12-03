import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-cr-phone.bak');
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
const htmlStart = htmlIdx + 7;
const htmlEnd = p;
const raw = src.slice(htmlStart, htmlEnd);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');

if (html.includes('cr-phone-bp')) { console.log('ALREADY APPLIED'); process.exit(0); }

const css = [
  '<style>/* Phone breakpoint (<=600px): DIY steps through final CTA. cr-phone-bp */',
  '@media(max-width:600px){',
  '/* How Our DIY Program Works: compact three-across cards */',
  '#main.credit-services .dra-diy-steps{padding:14px 12px 16px!important}',
  '#main.credit-services .dra-diy-steps__heading{font-size:1.02rem!important;gap:.5rem!important;margin:0 auto .55rem!important}',
  '#main.credit-services .dra-diy-steps__heading::before,#main.credit-services .dra-diy-steps__heading::after{flex:0 0 16px!important}',
  '#main.credit-services .dra-diy-steps__list{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;max-width:none!important}',
  '#main.credit-services .dra-diy-steps__card{flex-direction:column!important;align-items:flex-start!important;gap:6px!important;padding:9px 8px!important;min-height:0!important;border-radius:.6rem!important}',
  '#main.credit-services .dra-diy-steps__number{position:static!important;width:1.15rem!important;height:1.15rem!important;font-size:.68rem!important}',
  '#main.credit-services .dra-diy-steps__card h3{font-size:.86rem!important;line-height:1.15!important;margin:0!important}',
  '#main.credit-services .dra-diy-steps__card p{font-size:.72rem!important;line-height:1.3!important}',
  '#main.credit-services .dra-diy-steps__arrow{display:none!important}',
  '/* Why Choose DIY: compact two-column benefits grid, service card below */',
  '#main.credit-services .dra-credit-options{padding:16px 12px 18px!important}',
  '#main.credit-services .dra-credit-options__layout{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important;max-width:none!important;margin:0!important}',
  '#main.credit-services .dra-credit-options__heading{font-size:1.18rem!important;gap:.5rem!important;margin:0 0 .2rem!important;text-align:center!important}',
  '#main.credit-services .dra-credit-options__heading::before,#main.credit-services .dra-credit-options__heading::after{flex:0 0 14px!important}',
  '#main.credit-services .dra-credit-options__columns{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px 12px!important;margin-top:.75rem!important}',
  '#main.credit-services .dra-credit-options__item{padding:0!important;border:0!important;min-width:0}',
  '#main.credit-services .dra-credit-options__item h3{font-size:.92rem!important;line-height:1.15!important}',
  '#main.credit-services .dra-credit-options__item p,#main.credit-services .dra-credit-options__service p{font-size:.8rem!important;line-height:1.35!important;margin-top:.3rem!important}',
  '#main.credit-services .dra-credit-options__item .dra-credit-options__price{font-size:.9rem!important;margin-top:.2rem!important}',
  '#main.credit-services .dra-credit-options__service{padding:14px 12px!important;border-radius:.7rem!important}',
  '#main.credit-services .dra-credit-options__service h2{font-size:1.05rem!important;line-height:1.15!important}',
  '#main.credit-services .dra-credit-options__button{width:100%!important;min-height:44px!important;font-size:.85rem!important;padding:.6rem .8rem!important;margin-top:.6rem!important}',
  '/* Resource Library + Free Credit Analysis: stacked like tablet, tight to footer */',
  '#main.credit-services .cr-lib-band{padding:16px 12px 18px!important;margin:0!important}',
  '#main.credit-services .cr-lib-grid{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important;align-items:stretch!important}',
  '#main.credit-services .cr-lib-photo img{width:100%!important;height:clamp(120px,42vw,180px)!important;object-fit:cover!important;display:block!important}',
  '#main.credit-services .cr-lib-mid h2{font-size:1.25rem!important;line-height:1.15!important;margin:0 0 6px!important}',
  '#main.credit-services .cr-lib-mid p{font-size:.85rem!important;margin:0 0 10px!important}',
  '#main.credit-services .cr-lib-btn{width:100%!important;min-height:44px!important;display:flex!important;align-items:center!important;justify-content:center!important}',
  '#main.credit-services .cr-lib-divider{width:100%!important;height:1px!important;margin:2px 0!important}',
  '#main.credit-services .cr-lib-right-inner h3{font-size:1.05rem!important;margin:0 0 6px!important}',
  '#main.credit-services .cr-lib-analysis-link{font-size:.9rem!important}',
  '#main.credit-services .cr-lib-analysis-note{font-size:.78rem!important;margin:6px 0 0!important}',
  '/* No gap before the shared footer */',
  '#main.credit-services{padding-bottom:0!important;margin-bottom:0!important}',
  '#main.credit-services .cr-lib-band{margin-bottom:0!important;border-bottom:0!important}',
  '}}',
].join('\n');

// Insert before the final </main> of this entry
const mainClose = html.lastIndexOf('</main>');
if (mainClose === -1) { console.error('NO </main>'); process.exit(1); }
html = html.slice(0, mainClose) + css + html.slice(mainClose);

const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');
writeFileSync('src/content/dra-pages.ts', src.slice(0, htmlStart) + escaped + src.slice(htmlEnd));

// Verify
const v = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKey = v.indexOf('"credit-resources": {');
const vHtmlIdx = v.indexOf("html: '", vKey);
let vp = vHtmlIdx + 7, vesc = false;
while (vp < v.length) {
  const c = v[vp];
  if (vesc) { vesc = false; vp++; continue; }
  if (c === '\\') { vesc = true; vp++; continue; }
  if (c === "'") break;
  vp++;
}
const vRaw = v.slice(vHtmlIdx + 7, vp);
console.log('marker present:', vRaw.includes('cr-phone-bp'));
console.log('real newline in raw:', /\n/.test(vRaw) ? 'YES BAD' : 'no good');
console.log('entry count:', (v.match(/^\s{2}"[a-z-]+": \{/gm) || []).length);
