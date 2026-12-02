import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const i = s.indexOf('"tax-mentorship"');
const j = s.indexOf('html:', i);
const chunk = s.slice(j);

const start = '<style>\\nmain .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}';
const idx = chunk.indexOf(start);
if (idx === -1) { console.error('block start not found'); process.exit(1); }
const end = chunk.indexOf('</style>', idx);
const block = chunk.slice(idx, end + 8);
console.log('block length:', block.length);

// Build ONE clean replacement block: timeline with circle in left gutter, text to the right,
// connector line only in the gutter, no cards/borders/shadows.
const replacement = [
'<style>',
'main .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}',
'main .tm-reference-bottom #blueprint{background:#0B192C;border:1px solid rgba(184,146,74,.55);box-shadow:inset 0 0 0 1px rgba(214,183,131,.18);border-radius:14px;padding:26px 22px}',
'main .tm-reference-bottom #blueprint>.tm-container{display:flex;flex-direction:column}',
'main .tm-reference-bottom .tm-blueprint-header{text-align:center;margin:0 0 18px}',
'main .tm-reference-bottom .tm-blueprint-header h2{font-family:\'Noto Serif Display\',Georgia,serif;font-size:clamp(22px,2.6vw,32px);line-height:1.12;color:#FFFFFF;margin:0}',
'main .tm-reference-bottom .im-eyebrow{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#D6B783;margin:0 0 8px}',
'main .tm-reference-bottom .tm-blueprint-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px}',
'main .tm-reference-bottom .tm-blueprint-item{display:flex;align-items:flex-start;gap:8px;font-size:13.5px;line-height:1.4;color:#F4F0E9;margin:0;padding:0;border:0}',
'main .tm-reference-bottom .tm-blueprint-item span{color:#D6B783;font-weight:700}',
'main .tm-reference-bottom .tm-path-section{background:transparent;padding:0;border:0}',
'main .tm-reference-bottom .tm-path-section .tm-section-header{text-align:center;margin:0 0 18px}',
'main .tm-reference-bottom .tm-path-section .tm-section-title{font-family:\'Noto Serif Display\',Georgia,serif;font-size:clamp(21px,2.4vw,30px);color:#0B192C;margin:0}',
'main .tm-reference-bottom .tm-path-section .tm-section-title em{font-style:italic;color:#B8924A}',
'main .tm-reference-bottom .tm-path-section .tm-section-subtitle,main .tm-reference-bottom .tm-path-section .tm-section-divider{display:none}',
'main .tm-reference-bottom .tm-path-arrow{display:none}',
'main .tm-reference-bottom .tm-path-grid{display:flex;flex-direction:column;gap:14px;max-width:340px;margin:0;position:relative;padding:4px 0}',
'main .tm-reference-bottom .tm-path-grid::before{content:"";position:absolute;left:18px;top:22px;bottom:22px;width:2px;background:linear-gradient(180deg,#D6B783,#B89657);z-index:0}',
'main .tm-reference-bottom .tm-path-step{display:flex;align-items:flex-start;gap:14px;min-height:52px;padding:6px 0;background:none;border:0;border-radius:0;box-shadow:none;text-align:left;position:relative}',
'main .tm-reference-bottom .tm-path-num{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#E6CA92 0%,#D6B783 50%,#B89657 100%);color:#0B192C;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin:0;box-shadow:0 2px 8px rgba(184,146,74,.35);position:relative;z-index:1}',
'main .tm-reference-bottom .tm-path-step h3{font-family:\'Noto Serif Display\',Georgia,serif;font-size:17px;color:#0B192C;margin:2px 0 3px}',
'main .tm-reference-bottom .tm-path-step p{font-size:13px;line-height:1.45;color:#475569;margin:0}',
'main .tm-reference-bottom .tm-path-step>div{min-width:0}',
'@media(min-width:761px){main .tm-reference-bottom{column-gap:0}main .tm-path-section{border-left:1px solid rgba(184,146,74,.5);padding-left:28px;margin-left:14px}}',
'@media(max-width:760px){main .tm-reference-bottom .tm-path-grid{max-width:100%}main .tm-reference-bottom{grid-template-columns:1fr;gap:24px;padding:24px 20px}}',
'</style>',
].join('\n');

s = s.replace(block, replacement);
fs.writeFileSync(p, s);
console.log('replaced. new file length:', s.length);
