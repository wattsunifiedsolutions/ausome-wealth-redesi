import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const aStart = s.indexOf('about: {');
const htmlKey = `html: '`;
const hs = s.indexOf(htmlKey, aStart) + htmlKey.length;
const he = s.indexOf(`',`, hs);
let html = s.slice(hs, he);

// ── 1. Our Approach: background #F6F7FB, gold diagonal corner hairlines, vertically centered text ──
// The third style block already has #main :is(.ab-approach,.ab-story) with corner hairlines.
// Refine: make the split vertically center, portrait left with gold frame + corner accents,
// floating white nameplate bottom-left, right side: gold eyebrow + diamond line, serif headline,
// description, italic quote, signature, brushed gold button.

// Add a new scoped style block right before the <section class="band-white ab-approach">
const approachRefine = `<style>#main .ab-approach{background:#F6F7FB}#main .ab-approach .split{align-items:center}#main .ab-approach .ab-portrait{border:2px solid #b89b65;border-radius:10px;box-shadow:0 8px 24px rgba(7,23,41,.14);overflow:hidden}#main .ab-approach .ab-portrait img{aspect-ratio:4/5;object-fit:cover;object-position:center 15%}#main .ab-approach .ab-name{position:absolute;left:10px;bottom:10px;max-width:calc(100% - 20px);background:#fff;border-radius:9px;padding:8px 12px;box-shadow:0 4px 12px rgba(7,23,41,.3);font:13px/1.3 system-ui;z-index:2}#main .ab-approach .ab-name strong{display:block;color:#80612c;font:700 18px Georgia,serif}#main .ab-approach .eyebrow{color:#866831;border:0;display:inline-block}#main .ab-approach .eyebrow::after{content:"";display:block;width:60px;height:2px;margin-top:6px;background:#b89b65}#main .ab-approach h2{font:700 clamp(28px,4vw,42px)/1.1 Georgia,serif;color:#071729;margin:10px 0 12px}#main .ab-approach p{color:#3a4a5e;font-size:16px;line-height:1.6}#main .ab-approach em{color:#866831;font-style:italic}#main .ab-approach .ab-signature{font:italic clamp(22px,3vw,32px)/1.2 "Brush Script MT","Segoe Script",cursive;color:#866831;margin:8px 0 14px}#main .ab-approach .ab-button{display:inline-block;background:linear-gradient(110deg,#b5985b,#e2d1a4 45%,#bc9d60);color:#071729;text-decoration:none;border:1px solid #b89b65;border-radius:6px;padding:11px 22px;font-weight:700}</style>`;

const approachSecStart = html.indexOf('<section class="band-white ab-approach">');
if (approachSecStart === -1) throw new Error('Could not find ab-approach section');
html = html.slice(0, approachSecStart) + approachRefine + html.slice(approachSecStart);

// ── 2. Our Story: warm champagne/ivory #FBF8F1, gold diamond hairlines, centered, badge strip ──
// Remove raw footer/contact boilerplate from story if present (already clean in markup).
// Add gold diamond accents beside headline (already has h2::before/::after rules).
const storyRefine = `<style>#main .ab-story{background:#FBF8F1}#main .ab-story .eyebrow{color:#866831}#main .ab-story h2{display:flex;align-items:center;justify-content:center;gap:14px}#main .ab-story h2::before,#main .ab-story h2::after{content:"";height:1px;width:min(10vw,90px);background:#b89b65}#main .ab-story h2 .ab-diamond,#main .ab-story h2::before{position:relative}#main .ab-credentials{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 12px;padding:8px 16px;border:1px solid #b89b65;border-radius:999px;background:#071729;color:#fff;font:600 14px/1.3 system-ui}#main .ab-credentials strong{color:#f0d397}#main .ab-story p{max-width:72ch;margin:16px auto 0;color:#3a4a5e;font-size:16px;line-height:1.65}</style>`;

const storySecStart = html.indexOf('<section class="band-ivory ab-story">');
if (storySecStart === -1) throw new Error('Could not find ab-story section');
html = html.slice(0, storySecStart) + storyRefine + html.slice(storySecStart);

// ── 3. What We Do: existing three cards, white with gold top trim, small outlined gold circular icons ──
// Already styled. Add a refinement for the section background and card polish.
const servicesRefine = `<style>#main .ab-services{background:#F6F7FB}#main .ab-services .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:36px;max-width:960px;margin-inline:auto}#main .ab-services .card{position:relative;background:#fff;border:1px solid #e1e5ed;border-top:4px solid #b89b65;border-radius:10px;padding:32px 18px 20px;box-shadow:0 4px 14px rgba(7,23,41,.08);text-align:center}#main .ab-services .ab-icon{position:absolute;top:-22px;left:50%;transform:translateX(-50%);display:grid;place-items:center;width:44px;height:44px;border:1.5px solid #b89b65;border-radius:50%;background:#fff;color:#92703a}#main .ab-services .ab-icon svg{width:22px;height:22px}#main .ab-services .card h3{font:700 20px/1.2 Georgia,serif;color:#071729;margin:0 0 8px}#main .ab-services .card p{color:#475569;font-size:14px;line-height:1.5;margin:0 0 12px}#main .ab-services .link-cta{color:#866831;font-weight:700;text-decoration:none;border-bottom:2px solid #b89b65}</style>`;

const servicesSecStart = html.indexOf('<section class="band-white ab-services">');
if (servicesSecStart === -1) throw new Error('Could not find ab-services section');
html = html.slice(0, servicesSecStart) + servicesRefine + html.slice(servicesSecStart);

// ── 4. Closing: compact navy rounded banner with gold curved accents, white serif, gold booking button ──
// Already has navy banner with gold ring accents. Refine to compact rounded.
const closeRefine = `<style>#main .ab-close{padding:10px 20px 28px;background:#F6F7FB}#main .ab-close .ab-banner{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:24px;max-width:1000px;margin:auto;padding:clamp(22px,4vw,38px) clamp(24px,5vw,52px);border-radius:16px;background:#071729;color:#fff}#main .ab-close .ab-banner h2{color:#fff;font:700 clamp(24px,3vw,34px)/1.15 Georgia,serif;margin:0 0 6px}#main .ab-close .ab-banner p{color:rgba(255,255,255,.85);margin:0;font-size:15px}#main .ab-close .ab-banner::before,#main .ab-close .ab-banner::after{content:"";position:absolute;z-index:-1;width:200px;height:200px;border:1px solid #b89b65;border-radius:50%;opacity:.35;pointer-events:none}#main .ab-close .ab-banner::before{left:-140px;bottom:-130px}#main .ab-close .ab-banner::after{right:-120px;top:-120px}#main .ab-close .ab-button{display:inline-block;background:linear-gradient(110deg,#b5985b,#e2d1a4 45%,#bc9d60);color:#071729;text-decoration:none;border:1px solid #b89b65;border-radius:6px;padding:12px 24px;font-weight:700;white-space:nowrap}@media(max-width:700px){#main .ab-close .ab-banner{flex-direction:column;align-items:flex-start;text-align:left}}</style>`;

const closeSecStart = html.indexOf('<div class="ab-close">');
if (closeSecStart === -1) throw new Error('Could not find ab-close section');
html = html.slice(0, closeSecStart) + closeRefine + html.slice(closeSecStart);

// Write back with proper escaping (single-quoted TS string)
s = s.slice(0, hs) + html + s.slice(he);
fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);
console.log('Has ab-approach refine:', html.includes('ab-approach'));
console.log('Has #F6F7FB:', html.includes('#F6F7FB'));
console.log('Has #FBF8F1:', html.includes('#FBF8F1'));