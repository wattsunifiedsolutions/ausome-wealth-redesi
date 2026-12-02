import fs from 'fs';
let t = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

// 1) Fold the Growth Path section into the tm-reference-bottom grid (currently the div closes after Blueprint)
const c1 = "</section></div><section class=\"tm-path-section\">";
const n1 = "</section>\n<section class=\"tm-path-section\">";
if (!t.includes(c1)) { console.error('anchor1 missing'); process.exit(1); }
t = t.replace(c1, n1);

// 2) Close the grid before the CTA banner
const c2 = "</section>    <section class=\"tm-cta-banner\">";
const n2 = "</section>\n</div>\n    <section class=\"tm-cta-banner\">";
if (!t.includes(c2)) { console.error('anchor2 missing'); process.exit(1); }
t = t.replace(c2, n2);

// 3) Append overriding layout CSS before the grid markup
const cssBlock = `<style>\nmain .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}\nmain .tm-reference-bottom #blueprint{background:#0B192C;border:1px solid #C8A252;border:1px solid rgba(184,146,74,.55);box-shadow:inset 0 0 0 1px rgba(214,183,131,.18);border-radius:14px;padding:26px 22px}\nmain .tm-reference-bottom #blueprint>.tm-container{display:flex;flex-direction:column}\nmain .tm-reference-bottom .tm-blueprint-header{text-align:center;margin:0 0 18px}\nmain .tm-reference-bottom .tm-blueprint-header h2{font-family:'Noto Serif Display',Georgia,serif;font-size:clamp(22px,2.6vw,32px);line-height:1.12;color:#FFFFFF;margin:0}\nmain .tm-reference-bottom .im-eyebrow{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#D6B783;margin:0 0 8px}\nmain .tm-reference-bottom .tm-blueprint-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px}\nmain .tm-reference-bottom .tm-blueprint-item{display:flex;align-items:flex-start;gap:8px;font-size:13.5px;line-height:1.4;color:#F4F0E9;margin:0;padding:0;border:0}\nmain .tm-reference-bottom .tm-blueprint-item span{color:#D6B783;font-weight:700}\nmain .tm-reference-bottom .tm-path-section{background:transparent;padding:0;border:0}\nmain .tm-reference-bottom .tm-path-section .tm-section-header{text-align:center;margin:0 0 18px}\nmain .tm-reference-bottom .tm-path-section .tm-section-title{font-family:'Noto Serif Display',Georgia,serif;font-size:clamp(21px,2.4vw,30px);color:#0B192C;margin:0}\nmain .tm-reference-bottom .tm-path-section .tm-section-title em{font-style:italic;color:#B8924A}\nmain .tm-reference-bottom .tm-path-section .tm-section-subtitle,main .tm-reference-bottom .tm-path-section .tm-section-divider{display:none}\nmain .tm-reference-bottom .tm-path-grid{display:flex;flex-direction:column;gap:14px}\nmain .tm-reference-bottom .tm-path-arrow{display:none}\nmain .tm-reference-bottom .tm-path-step{display:flex;align-items:center;gap:14px;background:#FFFFFF;border:1px solid rgba(184,146,74,.25);border-radius:12px;box-shadow:0 10px 24px rgba(11,25,44,.08);padding:14px 16px;text-align:left}\nmain .tm-reference-bottom .tm-path-num{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#E6CA92 0%,#D6B783 50%,#B89657 100%);color:#0B192C;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin:0;box-shadow:0 3px 10px rgba(184,146,74,.3)}\nmain .tm-reference-bottom .tm-path-step h3{font-family:'Noto Serif Display',Georgia,serif;font-size:17px;color:#0B192C;margin:0}\nmain .tm-reference-bottom .tm-path-step p{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;margin:0;padding:0}\nmain .tm-reference-bottom .tm-path-step{position:relative}\n@media (max-width:760px){main .tm-reference-bottom{grid-template-columns:1fr;gap:24px;padding:24px 20px}}\n</style>`;
const gridStart = `<div class="tm-reference-bottom">`;
if (!t.includes(gridStart)) { console.error('grid missing'); process.exit(1); }
t = t.replace(gridStart, cssBlock + '\n' + gridStart);

fs.writeFileSync('src/content/dra-pages.ts', t);
console.log('patched, length', t.length);
