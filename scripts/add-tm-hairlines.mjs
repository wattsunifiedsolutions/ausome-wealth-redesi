import fs from 'fs';
const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');
const s = t.indexOf('"tax-mentorship": {');
const e = t.indexOf('"interior-review": {', s);
const block = t.slice(s, e);

// Insert one physical line of CSS before </style> in the TM block.
// Two thin diagonal brushed-gold hairlines in empty outer corners of the hero (top-left + bottom-right),
// and subtle curved gold hairlines at the far edges of the navy closing CTA behind content.
// All confined to existing classes, no overlays on photos, no layout/sizing changes.
const css =
  '\n.tm-hero::before{content:"";position:absolute;top:0;left:0;width:120px;height:120px;pointer-events:none;z-index:0;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.28) 49%,rgba(184,146,74,.28) 51%,transparent 51%)}\n' +
  '.tm-hero::after{content:"";position:absolute;bottom:0;right:0;width:120px;height:120px;pointer-events:none;z-index:0;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.28) 49%,rgba(184,146,74,.28) 51%,transparent 51%)}\n' +
  '.tm-cta-banner .tm-cta-banner-inner{position:relative}\n' +
  '.tm-cta-banner .tm-cta-banner-inner::before{content:"";position:absolute;top:10px;left:10px;width:46px;height:46px;border-top:1px solid rgba(184,146,74,.45);border-left:1px solid rgba(184,146,74,.45);border-top-left-radius:18px;pointer-events:none}\n' +
  '.tm-cta-banner .tm-cta-banner-inner::after{content:"";position:absolute;bottom:10px;right:10px;width:46px;height:46px;border-bottom:1px solid rgba(184,146,74,.45);border-right:1px solid rgba(184,146,74,.45);border-bottom-right-radius:18px;pointer-events:none}\n';

const styleClose = block.indexOf('</style>');
if (styleClose < 0) throw new Error('no </style> in TM block');
const newBlock = block.slice(0, styleClose) + css + block.slice(styleClose);
t = t.slice(0, s) + newBlock + t.slice(e);
fs.writeFileSync(path, t);
console.log('Inserted hairline CSS before </style> in TM block.');
