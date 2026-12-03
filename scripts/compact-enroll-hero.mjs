import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// 1. Replace hero CSS: remove grid + media rules, add compact centered rules
const oldHeroCss =
  '.tme-hero{background:#0B192C;position:relative;overflow:hidden}' +
  '.tme-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:clamp(28px,5vw,56px);padding:clamp(40px,6vw,72px) 0}' +
  '.tme-hero-media{position:relative;border-radius:16px;overflow:hidden;border:2px solid #B8924A;box-shadow:0 18px 44px rgba(0,0,0,.28)}' +
  '.tme-hero-media img{display:block;width:100%;height:auto;min-height:300px;object-fit:cover;object-position:center 20%}';

const newHeroCss =
  '.tme-hero{background:#0B192C;position:relative;overflow:hidden;padding:clamp(40px,5vw,64px) 24px;text-align:center}' +
  '.tme-hero-inner{max-width:760px;margin:0 auto}' +
  '.tme-hero .tme-h1{font-size:clamp(2rem,3.8vw,2.9rem)}' +
  '.tme-hero .tme-lead{margin-left:auto;margin-right:auto}';

if (!s.includes(oldHeroCss)) throw new Error('old hero CSS not found');
s = s.replace(oldHeroCss, newHeroCss);

// 2. Replace hero HTML: find the hero section by markers, remove media column.
//    The hero starts at '<section class="tme-hero">' and ends at the first '</section>'.
const heroStart = s.indexOf('<section class="tme-hero">');
if (heroStart === -1) throw new Error('hero section start not found');
const heroEnd = s.indexOf('</section>', heroStart);
if (heroEnd === -1) throw new Error('hero section end not found');
const heroEndFull = heroEnd + '</section>'.length;

const oldHero = s.slice(heroStart, heroEndFull);
console.log('Found old hero, length:', oldHero.length);

// Extract the inner content pieces we must preserve (eyebrow, h1, lead, button)
// by locating them between known anchors inside the hero block.
const eyebrowMatch = oldHero.match(/<div class="tme-eyebrow">.*?<\/div>/);
const h1Match = oldHero.match(/<h1 class="tme-h1">.*?<\/h1>/);
const leadMatch = oldHero.match(/<p class="tme-lead">.*?<\/p>/);
const btnMatch = oldHero.match(/<a class="tme-btn"[^>]*>.*?<\/a>/);
if (!eyebrowMatch || !h1Match || !leadMatch || !btnMatch) {
  throw new Error('could not extract all hero pieces');
}

const newHero =
  '<section class="tme-hero"><div class="tme-hero-inner">' +
  eyebrowMatch[0] + h1Match[0] + leadMatch[0] + btnMatch[0] +
  '</div></section>';

s = s.slice(0, heroStart) + newHero + s.slice(heroEndFull);

// 3. Update responsive media query: remove hero-grid rule (no longer exists)
const oldMq = '@media(max-width:880px){.tme-hero-grid{grid-template-columns:1fr;gap:30px}.tme-focus{grid-template-columns:repeat(2,1fr)}}';
const newMq = '@media(max-width:880px){.tme-includes{grid-template-columns:1fr}}';
if (!s.includes(oldMq)) throw new Error('old media query not found');
s = s.replace(oldMq, newMq);

fs.writeFileSync(p, s);

const checks = [
  ['hero media column removed', !s.includes('tme-hero-media')],
  ['hero-grid removed', !s.includes('tme-hero-grid')],
  ['filesafe hero img removed', !s.includes('078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp')],
  ['hero-inner present', s.includes('tme-hero-inner')],
  ['headline preserved', s.includes('Enroll in the Tax Mentorship.')],
  ['intro preserved', s.includes('Start with Tier 1 and build your foundation')],
  ['button preserved', s.includes('Schedule Your Enrollment Call')],
  ['button href #schedule', s.includes('href="#schedule">Schedule Your Enrollment Call')],
  ['scheduler intact', s.includes('Eo6P4A5bLSnnPldXZ38e')],
  ['What Tier 1 Includes intact', s.includes('What Tier 1 Includes')],
];
checks.forEach(([k, v]) => console.log(k + ':', v));
console.log('Done.');
