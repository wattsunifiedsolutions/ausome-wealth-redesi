import fs from 'fs';
const f = 'src/content/dra-pages.ts';
let src = fs.readFileSync(f, 'utf8');
fs.writeFileSync(f + '.checkpoint-pricing-vip-arcs.bak', src);

const Q = '"'; // plain double quote (file uses single-quoted TS string)

const dBefore = `.tp-pricing::before{content:${Q}${Q};position:absolute;top:16px;left:16px;width:40px;height:40px;border-top:1px solid var(--tp-gold);border-left:1px solid var(--tp-gold);border-top-left-radius:40px;pointer-events:none;opacity:.5;z-index:0}`;
const dBeforeNew = `.tp-pricing::before{content:${Q}${Q};position:absolute;top:0;left:0;width:104px;height:104px;pointer-events:none;opacity:.9;z-index:0;background:repeating-radial-gradient(ellipse at 115% 160%,transparent 0 19px,#c5a064 20px,transparent 21px 34px),linear-gradient(133deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 0 0,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 0 0,#000 0 52%,transparent 70%)}`;

const dAfter = `.tp-pricing::after{content:${Q}${Q};position:absolute;top:16px;right:16px;width:40px;height:40px;border-top:1px solid var(--tp-gold);border-right:1px solid var(--tp-gold);border-top-right-radius:40px;pointer-events:none;opacity:.5;z-index:0}`;
const dAfterNew = `.tp-pricing::after{content:${Q}${Q};position:absolute;top:0;right:0;width:104px;height:104px;pointer-events:none;opacity:.9;z-index:0;background:repeating-radial-gradient(ellipse at -15% 160%,transparent 0 19px,#c5a064 20px,transparent 21px 34px),linear-gradient(47deg,transparent 52%,#e7ca86 53% 54%,transparent 55% 65%,#c5a064 66% 67%,transparent 68%);-webkit-mask-image:radial-gradient(circle at 100% 0,#000 0 52%,transparent 70%);mask-image:radial-gradient(circle at 100% 0,#000 0 52%,transparent 70%)}`;

const mBefore = `.tp-pricing::before{content:${Q}${Q};position:absolute;top:14px;left:14px;width:34px;height:34px;border-top:1px solid rgba(214,183,131,.7);border-left:1px solid rgba(214,183,131,.7);border-top-left-radius:34px;pointer-events:none;z-index:0;opacity:.6}`;
const mBeforeNew = `.tp-pricing::before{content:${Q}${Q};position:absolute;top:0;left:0;width:72px;height:72px;border:0;pointer-events:none;z-index:0;opacity:.6}`;

const mAfter = `.tp-pricing::after{content:${Q}${Q};position:absolute;top:14px;right:14px;width:34px;height:34px;border-top:1px solid rgba(214,183,131,.7);border-right:1px solid rgba(214,183,131,.7);border-top-right-radius:34px;pointer-events:none;z-index:0;opacity:.6}`;
const mAfterNew = `.tp-pricing::after{content:${Q}${Q};position:absolute;top:0;right:0;width:72px;height:72px;border:0;pointer-events:none;z-index:0;opacity:.6}@media(max-width:380px){#main.tax-prep-page .tp-pricing::before,#main.tax-prep-page .tp-pricing::after{display:none!important}}`;

function replaceOnce(label, find, rep) {
  const i = src.indexOf(find);
  if (i === -1) { console.error('NOT FOUND:', label); process.exit(1); }
  if (src.indexOf(find, i + 1) !== -1) { console.error('MULTIPLE:', label); process.exit(1); }
  src = src.slice(0, i) + rep + src.slice(i + find.length);
  console.log('replaced', label, 'at', i);
}

replaceOnce('desktop-before', dBefore, dBeforeNew);
replaceOnce('desktop-after', dAfter, dAfterNew);
replaceOnce('mobile-before', mBefore, mBeforeNew);
replaceOnce('mobile-after', mAfter, mAfterNew);

fs.writeFileSync(f, src, 'utf8');
console.log('DONE');
