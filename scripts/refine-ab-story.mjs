import fs from 'fs';
const p='/app/src/content/dra-pages.ts';
let s=fs.readFileSync(p,'utf8');
const aStart=s.indexOf('about: {');
const hs=s.indexOf("html: '",aStart)+7;
const he=s.indexOf("',",hs);
let html=s.slice(hs,he);

const marker='<style>#main .ab-story{background:#FBF8F1;padding:52px 24px}';
const st=html.indexOf(marker);
if(st===-1) throw new Error('story refine style block not found');
const se=html.indexOf('</style>',st)+'</style>'.length;

const newStyle='<style>#main .ab-story{background:#FBF8F1;padding:52px 24px;text-align:center}#main .ab-story .eyebrow{display:inline-flex;align-items:center;gap:8px;border-bottom:0;padding-bottom:0;color:#B8924A;font-size:11px;letter-spacing:.16em;font-weight:700;text-transform:uppercase;margin:0 0 8px}#main .ab-story .eyebrow::before,#main .ab-story .eyebrow::after{content:"";width:28px;height:1px;background:#B8924A}#main .ab-story h2{display:flex;align-items:center;justify-content:center;gap:12px;font:700 clamp(28px,3.4vw,40px)/1.15 Georgia,serif;color:#0B192C;margin:0}#main .ab-story h2 .ab-dia{display:inline-block;color:#B8924A;font-size:9px;line-height:1}#main .ab-credentials{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;background:#0B192C;color:#fff;border:1px solid rgba(184,146,74,.45);border-radius:999px;padding:8px 20px;font-size:13px;font-weight:600;margin:14px auto 22px}#main .ab-credentials strong{padding:0;background:none;border-radius:0;color:#fff;font-weight:600}#main .ab-credentials span[aria-hidden="true"]{color:#B8924A}#main .ab-story p{max-width:760px;margin:0 auto;color:#334155;font-size:16px;line-height:1.75}</style>';

html=html.slice(0,st)+newStyle+html.slice(se);

const secMarker='<section class="band-ivory ab-story">';
const ss=html.indexOf(secMarker);
if(ss===-1) throw new Error('story section not found');
const send=html.indexOf('</section>',ss)+'</section>'.length;
const oldSec=html.slice(ss,send);
const para=oldSec.slice(oldSec.indexOf('<p>')+3,oldSec.indexOf('</p>'));

const newSection='<section class="band-ivory ab-story"><div class="wrap"><div class="eyebrow"><span class="ab-dia" aria-hidden="true">&#9670;</span>Our Story<span class="ab-dia" aria-hidden="true">&#9670;</span></div><h2><span class="ab-dia" aria-hidden="true">&#9670;</span>Down Right Ausome Wealth<span class="ab-dia" aria-hidden="true">&#9670;</span></h2><div class="ab-credentials"><strong>7+ Years Experience</strong><span aria-hidden="true">&bull;</span><span>Buford, GA</span><span aria-hidden="true">&bull;</span><span>Nationwide Virtual</span></div><p>'+para+'</p></div></section>';

html=html.slice(0,ss)+newSection+html.slice(send);
s=s.slice(0,hs)+html+s.slice(he);
fs.writeFileSync(p,s);
console.log('bg:',html.includes('#FBF8F1;padding:52px 24px'));
console.log('eyebrow 11px .16em:',html.includes('letter-spacing:.16em;font-weight:700;text-transform:uppercase;margin:0 0 8px'));
console.log('navy pill:',html.includes('background:#0B192C;color:#fff;border:1px solid rgba(184,146,74,.45);border-radius:999px;padding:8px 20px;font-size:13px;font-weight:600;margin:14px auto 22px'));
console.log('strong old fill removed:',!html.includes('padding:6px 10px;background:#d7bc83'));
console.log('para #334155 1.75:',html.includes('color:#334155;font-size:16px;line-height:1.75'));
console.log('diamond spans:',(html.match(/ab-dia/g)||[]).length);
