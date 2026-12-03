import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// Locate the about entry html string
const aStart = s.indexOf('about: {');
const htmlKey = `html: '`;
const hs = s.indexOf(htmlKey, aStart) + htmlKey.length;
const he = s.indexOf(`',`, hs);
let html = s.slice(hs, he);

// ── 1. Replace hero block ──
// Find the existing hero: from <style>#main .dra-abt-hero to its closing </section>
const heroStyleStart = html.indexOf('<style>#main .dra-abt-hero');
if (heroStyleStart === -1) throw new Error('Could not find dra-abt-hero style start');
const heroSecStart = html.indexOf('<section class="dra-abt-hero"', heroStyleStart);
if (heroSecStart === -1) throw new Error('Could not find dra-abt-hero section');
const heroSecEnd = html.indexOf('</section>', heroSecStart) + '</section>'.length;

const newHero = `<style>#main .dra-abt-hero{background:#FBF9F5;padding:28px 24px 30px;min-height:0;border-bottom:1px solid #EAE3D5;text-align:center}#main .dra-abt-hero-inner{max-width:740px;margin:auto;text-align:center}#main .dra-abt-hero-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#B8924A;font-size:11px;letter-spacing:.16em;font-weight:700;text-transform:uppercase;margin:0 0 6px}#main .dra-abt-hl{display:inline-block;width:28px;height:1px;background:#B8924A}#main .dra-abt-dia{font-size:7px;line-height:1;color:#B8924A}#main .dra-abt-hero h1{font:700 clamp(1.85rem,3vw,2.35rem)/1.15 Georgia,serif;color:#0B192C;margin:0 0 8px}#main .dra-abt-hero p{color:#334155;font-size:15px;line-height:1.5;max-width:640px;margin:0 auto}</style><section class="dra-abt-hero"><div class="dra-abt-hero-inner"><div class="dra-abt-hero-eyebrow"><span class="dra-abt-hl"></span><span class="dra-abt-dia">&#9670;</span>MEET OUR CEO<span class="dra-abt-dia">&#9670;</span><span class="dra-abt-hl"></span></div><h1>About Down Right Ausome Wealth</h1><p>Based in Buford, GA, Down Right Ausome Wealth helps individuals, families, and partners take a structured approach to credit and taxes.</p></div></section>`;

html = html.slice(0, heroStyleStart) + newHero + html.slice(heroSecEnd);

// ── 2. Approach: frame 1.5px solid #B8924A, radius 14px, padding 56px 24px ──
// Change border and radius in the approach refine block
html = html.replace(
  '#main .ab-approach .ab-portrait{border:2px solid #b89b65;border-radius:10px;box-shadow:0 8px 24px rgba(7,23,41,.14);overflow:hidden}',
  '#main .ab-approach .ab-portrait{border:1.5px solid #B8924A;border-radius:14px;box-shadow:0 8px 24px rgba(7,23,41,.14);overflow:hidden}'
);
// Add padding override to the approach refine block
html = html.replace(
  '#main .ab-approach{background:#F6F7FB}',
  '#main .ab-approach{background:#F6F7FB;padding:56px 24px}'
);

// ── 3. Story: padding 52px 24px, paragraph max-width 760px, line-height 1.75 ──
html = html.replace(
  '#main .ab-story{background:#FBF8F1}',
  '#main .ab-story{background:#FBF8F1;padding:52px 24px}'
);
html = html.replace(
  '#main .ab-story p{max-width:72ch;margin:16px auto 0;color:#3a4a5e;font-size:16px;line-height:1.65}',
  '#main .ab-story p{max-width:760px;margin:0 auto;color:#3a4a5e;font-size:16px;line-height:1.75}'
);

// Write back
s = s.slice(0, hs) + html + s.slice(he);
fs.writeFileSync(p, s);

console.log('Done. File length:', s.length);
console.log('Has dra-abt-hero-inner:', html.includes('dra-abt-hero-inner'));
console.log('Has #FBF9F5:', html.includes('#FBF9F5'));
console.log('Has #EAE3D5:', html.includes('#EAE3D5'));
console.log('Has 1.5px solid #B8924A:', html.includes('1.5px solid #B8924A'));
console.log('Has radius 14px:', html.includes('border-radius:14px'));
console.log('Has approach padding 56px 24px:', html.includes('padding:56px 24px'));
console.log('Has story padding 52px 24px:', html.includes('padding:52px 24px'));
console.log('Has story p max-width:760px:', html.includes('max-width:760px'));
console.log('Has story p line-height:1.75:', html.includes('line-height:1.75'));
console.log('Old dra-abt-hero-media removed:', !html.includes('dra-abt-hero-media'));
console.log('Old about-hero removed:', !html.includes('<section class="about-hero">'));