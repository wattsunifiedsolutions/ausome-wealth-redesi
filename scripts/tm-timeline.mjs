import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const timelineCss = [
  'main .tm-reference-bottom .tm-path-grid{display:flex;flex-direction:column;gap:0;max-width:340px;margin:0 auto;position:relative}',
  'main .tm-reference-bottom .tm-path-grid::before{content:"";position:absolute;left:18px;top:22px;bottom:22px;width:1px;background:#D6B783}',
  'main .tm-reference-bottom .tm-path-step{display:flex;align-items:flex-start;gap:14px;min-height:52px;padding:6px 0;background:none;border:0;border-radius:0;box-shadow:none;text-align:left;position:relative}',
  'main .tm-reference-bottom .tm-path-num{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#E6CA92 0%,#D6B783 50%,#B89657 100%);color:#0B192C;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin:0;box-shadow:0 2px 8px rgba(184,146,74,.35);position:relative;z-index:1}',
  "main .tm-reference-bottom .tm-path-step h3{font-family:'Noto Serif Display',Georgia,serif;font-size:17px;color:#0B192C;margin:2px 0 3px}",
  'main .tm-reference-bottom .tm-path-step p{position:static;width:auto;height:auto;clip:auto;overflow:visible;white-space:normal;font-size:13px;line-height:1.45;color:#475569;margin:0}',
  'main .tm-reference-bottom .tm-path-step>div{min-width:0}',
  '@media(max-width:760px){main .tm-reference-bottom .tm-path-grid{max-width:100%}}'
].join('');

const anchor = 'main .tm-reference-bottom .tm-path-step{position:relative}';
if (!s.includes(anchor)) { console.error('anchor not found'); process.exit(1); }
s = s.replace(anchor, anchor + timelineCss);

const dividerCss = '@media(min-width:761px){main .tm-reference-bottom{column-gap:0}main .tm-reference-side{border-left:1px solid rgba(184,146,74,.35);padding-left:28px;margin-left:14px}}main .tm-cta-banner{border-top:1px solid rgba(184,146,74,.4);margin-top:8px}';
const ctaAnchor = 'main .tm-cta-banner{max-width:1200px;margin:0 auto;padding:0 24px 40px;background:transparent;box-sizing:border-box}';
if (!s.includes(ctaAnchor)) { console.error('cta anchor not found'); process.exit(1); }
s = s.replace(ctaAnchor, ctaAnchor + dividerCss);

fs.writeFileSync(p, s);
console.log('done');
