import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const aStart = s.indexOf('about: {');
const htmlKey = `html: '`;
const hs = s.indexOf(htmlKey, aStart) + htmlKey.length;
const he = s.indexOf(`',`, hs);
let html = s.slice(hs, he);

// ── Replace the LAST .ab-approach style block (the refine block) ──
const marker = '<style>#main .ab-approach{background:#F6F7FB;padding:56px 24px}';
const st = html.indexOf(marker);
if (st === -1) throw new Error('approach refine style block not found');
const se = html.indexOf('</style>', st) + '</style>'.length;

const newStyle = `<style>#main .ab-approach{background:#F6F7FB;padding:56px 24px;position:relative;isolation:isolate;overflow:hidden}#main .ab-approach::before,#main .ab-approach::after{content:"";position:absolute;width:165px;height:1px;background:rgba(184,146,74,.35);box-shadow:0 8px rgba(184,146,74,.35),0 -8px rgba(184,146,74,.35);transform:rotate(-46deg);pointer-events:none;z-index:0}#main .ab-approach::before{left:-42px;top:42px}#main .ab-approach::after{left:auto;top:auto;right:-42px;bottom:42px}#main .ab-approach .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);align-items:center;gap:clamp(24px,5vw,62px);max-width:960px;margin:auto;position:relative;z-index:1}#main .ab-approach .ab-portrait{position:relative;margin:0;padding:5px;border:1.5px solid #B8924A;border-radius:14px;overflow:hidden;box-shadow:0 8px 24px rgba(7,23,41,.14);background:#fff}#main .ab-approach .ab-portrait::after{content:none}#main .ab-approach .ab-portrait img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:center 15%;border-radius:0}#main .ab-approach .ab-name{position:absolute;left:10px;bottom:10px;max-width:calc(100% - 20px);background:#fff;border-radius:9px;padding:8px 12px;box-shadow:0 4px 12px rgba(7,23,41,.3);font:13px/1.3 system-ui;z-index:2;color:#475569}#main .ab-approach .ab-name strong{display:block;color:#0B192C;font:700 18px Georgia,serif}#main .ab-approach .ab-copy{text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}#main .ab-approach .eyebrow{color:#B8924A;border:0;display:inline-flex;align-items:center;gap:10px;font-size:11px;letter-spacing:.16em;font-weight:700;text-transform:uppercase;margin:0 0 10px}#main .ab-approach .eyebrow::after{content:none}#main .ab-approach .eyebrow .ab-hl{display:inline-block;width:28px;height:1px;background:#B8924A}#main .ab-approach .eyebrow .ab-diamond{color:#B8924A;margin:0;font-size:7px;line-height:1}#main .ab-approach h2{font:700 clamp(28px,4vw,42px)/1.1 Georgia,serif;color:#0B192C;margin:10px 0 12px}#main .ab-approach p{color:#334155;font-size:16px;line-height:1.6;max-width:520px}#main .ab-approach em{color:#866831;font-style:italic}#main .ab-approach .ab-signature{font:italic clamp(22px,3vw,32px)/1.2 "Brush Script MT","Segoe Script",cursive;color:#B8924A;margin:8px 0 6px}@media(max-width:700px){#main .ab-approach .split{grid-template-columns:1fr;gap:28px}}</style>`;

html = html.slice(0, st) + newStyle + html.slice(se);

// ── Replace the approach section markup ──
const secMarker = '<section class="band-white ab-approach">';
const ss = html.indexOf(secMarker);
if (ss === -1) throw new Error('approach section not found');
const send = html.indexOf('</section>', ss) + '</section>'.length;

const newSection = `<section class="band-white ab-approach"><div class="split"><figure class="ab-portrait"><img src="/assets/portrait.webp" alt="Deneshia Renee, owner and CEO of Down Right Ausome Wealth"><figcaption class="ab-name"><strong>Deneshia Renee</strong>Founder &amp; CEO, Down Right Ausome Wealth</figcaption></figure><div class="ab-copy"><div class="eyebrow"><span class="ab-hl"></span><span class="ab-diamond" aria-hidden="true">&#9670;</span>OUR APPROACH<span class="ab-diamond" aria-hidden="true">&#9670;</span><span class="ab-hl"></span></div><h2>Review first, then plan</h2><p>A Financial Blueprint Review gives you a clear picture of where you stand, so your next step is based on your situation, not a generic package.</p><p><em>&#8220;Guidance for a Brighter Financial Future.&#8221;</em></p><p class="ab-signature">Deneshia Renee</p></div></div></section>`;

html = html.slice(0, ss) + newSection + html.slice(send);

// Write back
s = s.slice(0, hs) + html + s.slice(he);
fs.writeFileSync(p, s);

console.log('Done. File length:', s.length);
console.log('Has corner hairlines rgba(184,146,74,.35):', html.includes('rgba(184,146,74,.35)'));
console.log('Has ab-copy:', html.includes('ab-copy'));
console.log('Has OUR APPROACH eyebrow:', html.includes('OUR APPROACH'));
console.log('Book An Appointment removed from approach:', !html.slice(html.indexOf('ab-approach')).includes('Book An Appointment'));
console.log('Portrait src kept:', html.includes('/assets/portrait.webp'));
console.log('Nameplate navy strong:', html.includes('.ab-name strong{display:block;color:#0B192C'));
