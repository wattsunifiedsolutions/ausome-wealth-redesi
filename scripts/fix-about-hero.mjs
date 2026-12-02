import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const aStart = s.indexOf('about: {');
const htmlKey = `html: '`;
const hs = s.indexOf(htmlKey, aStart) + htmlKey.length;
const he = s.indexOf(`',`, hs);
let html = s.slice(hs, he);

// Replace the about-hero section with a navy two-column hero matching the approved mock.
// Old hero markup:
//   <section class="about-hero"><div class="about-hero-copy">...</div><div class="about-hero-media"><img src="/assets/deneshia-blue-suit-hero.webp" .../></div></section>
const oldHeroStart = html.indexOf('<section class="about-hero">');
const oldHeroEnd = html.indexOf('</section>', oldHeroStart) + '</section>'.length;
if (oldHeroStart === -1) throw new Error('Could not find about-hero section');

const newHero = `<style>#main .dra-abt-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);background:#0B192C;color:#fff;min-height:520px;overflow:hidden;position:relative}#main .dra-abt-hero-copy{max-width:560px;margin-left:auto;margin-right:0;width:100%;padding:clamp(48px,7vw,88px) clamp(24px,4vw,56px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:0}#main .dra-abt-hero-copy .dra-abt-eyebrow{color:#C5A059;letter-spacing:3px;font-size:13px;font-weight:700;text-transform:uppercase;margin:0 0 18px;border-bottom:2px solid #C5A059;padding-bottom:7px}#main .dra-abt-hero-copy h1{font:700 clamp(34px,5vw,56px)/1.1 Georgia,serif;color:#fff;margin:0 0 16px}#main .dra-abt-hero-copy p{font-size:clamp(15px,1.5vw,18px);line-height:1.6;color:rgba(255,255,255,.82);margin:0;max-width:480px}#main .dra-abt-hero-media{position:relative;min-height:520px;height:100%;overflow:hidden}#main .dra-abt-hero-media img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 20%}@media(max-width:880px){#main .dra-abt-hero{grid-template-columns:1fr;min-height:0}#main .dra-abt-hero-copy{max-width:none;margin:0;padding:clamp(36px,6vw,56px) clamp(20px,4vw,28px)}#main .dra-abt-hero-media{min-height:420px;height:420px}#main .dra-abt-hero-media img{object-position:center 18%}}</style><section class="dra-abt-hero"><div class="dra-abt-hero-copy"><div class="dra-abt-eyebrow">Meet Our CEO</div><h1>About Down Right Ausome Wealth</h1><p>Based in Buford, GA, Down Right Ausome Wealth helps individuals, families, and partners take a structured approach to credit and taxes.</p></div><div class="dra-abt-hero-media"><img src="/assets/deneshia-blue-suit-hero.webp" alt="Deneshia standing in a navy blue suit beside a bookshelf and fireplace"></div></section>`;

html = html.slice(0, oldHeroStart) + newHero + html.slice(oldHeroEnd);

// Write back — html is single-quoted TS string with \\n already escaped. Our newHero has no newlines.
s = s.slice(0, hs) + html + s.slice(he);
fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);
console.log('Has dra-abt-hero:', html.includes('dra-abt-hero'));
console.log('Has #0B192C:', html.includes('#0B192C'));
console.log('Has deneshia-blue-suit-hero:', html.includes('deneshia-blue-suit-hero'));
console.log('Old about-hero removed:', !html.includes('<section class="about-hero">'));