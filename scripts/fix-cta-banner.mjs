import fs from 'fs';
const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');
const e = t.indexOf('"tax-mentorship": {');
if (e === -1) { console.error('entry not found'); process.exit(1); }
const start = t.indexOf("html: '", e);
const nextKey = t.indexOf('\n  "', start + 10);
const end = t.lastIndexOf("',", nextKey);

// count existing cta-banner sections (must stay exactly one)
const body = t.slice(start, end);
const sections = (body.match(/<section class="tm-cta-banner">/g) || []).length;
console.log('cta-banner sections before:', sections);

const css = "<style>main .tm-cta-banner{max-width:1200px;margin:0 auto;padding:0 24px 40px;background:transparent;box-sizing:border-box}main .tm-cta-banner .tm-cta-banner-inner{display:flex;align-items:center;justify-content:space-between;gap:24px;background:#0B192C;border:1px solid rgba(184,146,74,.55);border-radius:12px;padding:22px 28px;box-sizing:border-box;box-shadow:0 14px 34px rgba(11,25,44,.14)}main .tm-cta-banner .tm-cta-banner-text{min-width:0}main .tm-cta-banner .tm-cta-title{font-family:'Noto Serif Display',Georgia,serif;font-size:clamp(20px,2.4vw,28px);line-height:1.15;color:#FFFFFF;margin:0 0 6px}main .tm-cta-banner .tm-cta-title em{font-style:italic;font-weight:400;color:#D6B783}main .tm-cta-banner .tm-cta-desc{font-size:14px;line-height:1.5;color:#CBD5E1;margin:0;max-width:640px}main .tm-cta-banner .tm-btn-primary{flex-shrink:0;white-space:nowrap}@media(max-width:760px){main .tm-cta-banner{padding:0 20px 32px}main .tm-cta-banner .tm-cta-banner-inner{flex-direction:column;align-items:stretch;text-align:center;padding:22px 20px;gap:14px}main .tm-cta-banner .tm-cta-title,main .tm-cta-banner .tm-cta-desc{text-align:center}main .tm-cta-banner .tm-btn-primary{align-self:center}}</style>";

// insert right after the last override </style> that precedes the cta section markup
const ctaIdx = body.indexOf('<section class="tm-cta-banner">');
const styleClose = body.lastIndexOf('</style>', ctaIdx);
if (styleClose === -1) { console.error('style close not found'); process.exit(1); }
const insertAt = start + styleClose + '</style>'.length;
t = t.slice(0, insertAt) + css + t.slice(insertAt);
fs.writeFileSync(path, t);
console.log('inserted cta banner css at', insertAt, 'len', css.length);
