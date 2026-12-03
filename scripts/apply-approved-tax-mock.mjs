import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tax-approved.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// --- Locate the tax-services html string literal using TS-safe parsing ---
const keyIdx = src.indexOf('"tax-services": {');
const htmlIdx = src.indexOf("html: '", keyIdx);
const htmlStart = htmlIdx + 7;

// Walk to find the end of the single-quoted string (respecting backslash escapes)
let pos = htmlStart, esc = false;
while (pos < src.length) {
  const ch = src[pos];
  if (esc) { esc = false; pos++; continue; }
  if (ch === '\\') { esc = true; pos++; continue; }
  if (ch === "'") break;
  pos++;
}
const htmlEnd = pos;
const escaped = src.slice(htmlStart, htmlEnd);

// Decode the escaped string to actual HTML
let html = escaped
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');

// === TARGETED EDITS ===

// 1. Smarter section: reduce trust items to 3 (already 3), tighten spacing
// The section already has 3 trust items, heading "Taxes Made Clear.", quote, signature, pricing link.
// Just need to ensure compact styling is in the existing CSS.

// 2. Audience section: "Self-Employed" -> "Self Employed" (visible text, not class names)
// Use tag-aware replacement for visible text only
function replaceVisibleText(html, replacements) {
  let out = [];
  let lastIdx = 0;
  let i = 0;
  while (i < html.length) {
    if (html[i] === '<') {
      const text = html.slice(lastIdx, i);
      let mod = text;
      for (const [re, rep] of replacements) mod = mod.replace(re, rep);
      out.push(mod);
      const tagEnd = html.indexOf('>', i);
      if (tagEnd === -1) { out.push(html.slice(i)); lastIdx = html.length; i = html.length; break; }
      out.push(html.slice(i, tagEnd + 1));
      lastIdx = tagEnd + 1;
      i = tagEnd + 1;
    } else {
      i++;
    }
  }
  const rem = html.slice(lastIdx);
  let modRem = rem;
  for (const [re, rep] of replacements) modRem = modRem.replace(re, rep);
  out.push(modRem);
  return out.join('');
}

const dashFixes = [
  [/Self-Employed/g, 'Self Employed'],
  [/self-employed/g, 'self employed'],
  [/year-round/g, 'year round'],
  [/step-by-step/g, 'step by step'],
  [/3-bureau/g, 'three bureau'],
  [/9:00am-8:00pm/g, '9:00am to 8:00pm'],
  [/Mon-Sat/g, 'Mon to Sat'],
  [/Sunday-closed/g, 'Sunday closed'],
  [/one-on-one/g, 'one on one'],
  [/hands-on/g, 'hands on'],
  [/follow-up/g, 'follow up'],
  [/full-service/g, 'full service'],
  [/self-guided/g, 'self guided'],
  [/three-bureau/g, 'three bureau'],
  [/one-time/g, 'one time'],
  [/first-time/g, 'first time'],
  [/long-term/g, 'long term'],
  [/short-term/g, 'short term'],
  [/non-profit/g, 'nonprofit'],
  [/co-signer/g, 'cosigner'],
  [/out-of-pocket/g, 'out of pocket'],
  [/face-to-face/g, 'face to face'],
  [/month-to-month/g, 'month to month'],
  [/end-to-end/g, 'end to end'],
  [/in-person/g, 'in person'],
  [/real-world/g, 'real world'],
  [/real-time/g, 'real time'],
  [/plain-English/g, 'plain English'],
  [/easy-to-use/g, 'easy to use'],
  [/built-in/g, 'builtin'],
  [/up-to-date/g, 'current'],
  [/money-saving/g, 'money saving'],
  [/time-saving/g, 'time saving'],
  [/user-friendly/g, 'user friendly'],
  [/client-focused/g, 'client focused'],
  [/results-driven/g, 'results driven'],
  [/goal-driven/g, 'goal driven'],
  [/decision-making/g, 'decision making'],
  [/goal-setting/g, 'goal setting'],
  [/well-being/g, 'wellbeing'],
  [/check-in/g, 'check in'],
  [/sign-up/g, 'sign up'],
  [/set-up/g, 'setup'],
  [/walk-through/g, 'walkthrough'],
  [/pre-approved/g, 'preapproved'],
  [/next-level/g, 'next level'],
  [/next-step/g, 'next step'],
  [/big-picture/g, 'big picture'],
  [/clear-cut/g, 'clear cut'],
  [/pay-as-you-go/g, 'pay as you go'],
  [/year-after-year/g, 'year after year'],
  [/over-the-phone/g, 'over the phone'],
];

html = replaceVisibleText(html, dashFixes);

// 3. Also fix em-dashes in visible text and in the script block (data-price attributes use "from $487" not dashes)
// The script has \u2713 for checkmark - keep that. Fix any em-dashes in visible copy.
html = html.replace(/filed — not rushed/g, 'filed, not rushed');
html = html.replace(/return — not just/g, 'return, not just');

// 4. Add a scoped CSS override to tighten the sections below the hero strip
// Insert after the skip-link anchor (at the very start of the html)
const spacingOverride = `<style>#main.tax-prep-page .tp-smarter{padding-top:28px!important}#main.tax-prep-page .tp-audience{padding-top:24px!important}#main.tax-prep-page .tp-pricing{padding-top:32px!important;padding-bottom:28px!important}#main.tax-prep-page .tp-process{padding-top:28px!important;padding-bottom:28px!important}#main.tax-prep-page .tp-faq{padding-top:24px!important;padding-bottom:24px!important}#main.tax-prep-page .tp-vip{padding-top:24px!important;padding-bottom:24px!important}</style>`;
// Only add if not already present
if (html.indexOf('tp-smarter{padding-top:28px') === -1) {
  html = html.replace(/(<a class="skip-link" href="#main">Skip to content<\/a>)/, '$1' + spacingOverride);
}

// 5. Pricing cards: ensure compact with no visible "Select this return" label
// Add scoped CSS to hide the tp-pick label visually but keep accessible
const pickOverride = `<style>#main.tax-prep-page .tp-pick{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}</style>`;
if (html.indexOf('tp-pick{position:absolute') === -1) {
  html = html.replace(/(<style>#main\.tax-prep-page \.tp-smarter\{padding-top:28px)/, pickOverride + '$1');
}

// 6. Process section: ensure "OUR PROCESS" heading and 4th step "File and Follow Up"
// Already has OUR PROCESS and "File and Follow Up" - just ensure compact spacing

// 7. FAQ section: ensure "Before you book" heading (already present)
// Already has the correct heading and 3 FAQs

// 8. VIP section: ensure compact navy banner with gold CTA
// Already has the correct structure

// === Re-serialize with JSON.stringify (double-quoted, properly escaped) ===
const newHtmlLiteral = JSON.stringify(html);

// Splice the new literal over exactly the old escaped region (htmlStart..htmlEnd)
const result = src.slice(0, htmlStart) + newHtmlLiteral.slice(1, -1).replace(/'/g, "\\'") + src.slice(htmlEnd);
// Wait - JSON.stringify produces a double-quoted string. But the source uses single quotes.
// We need to produce a single-quoted string. Let's re-escape for single quotes.
const escapedSingle = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const finalResult = src.slice(0, htmlStart) + escapedSingle + src.slice(htmlEnd);
writeFileSync('src/content/dra-pages.ts', finalResult);

// === Verify ===
const verify = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKeyIdx = verify.indexOf('"tax-services": {');
const vHtmlIdx = verify.indexOf("html: '", vKeyIdx);
const vHtmlStart = vHtmlIdx + 7;
let vPos = vHtmlStart, vEsc = false;
while (vPos < verify.length) {
  const ch = verify[vPos];
  if (vEsc) { vEsc = false; vPos++; continue; }
  if (ch === '\\') { vEsc = true; vPos++; continue; }
  if (ch === "'") break;
  vPos++;
}
const vRegion = verify.slice(vHtmlStart, vPos);
console.log('tax-services html region has real newline:', /\n[^\\]/.test(vRegion) ? 'YES (BAD)' : 'no (good)');
console.log('tax-services html region length:', vRegion.length);
const routeCount = (verify.match(/^\s{2}"?[a-z-]+"?:\s*\{/gm) || []).length;
console.log('route count:', routeCount);
// Check key content
const vDecoded = vRegion.replace(/\\n/g,'\n').replace(/\\'/g,"'").replace(/\\"/g,'"').replace(/\\t/g,'\t').replace(/\\\\/g,'\\');
console.log('has OUR PROCESS:', vDecoded.includes('OUR PROCESS'));
console.log('has Before you book:', vDecoded.includes('Before you book'));
console.log('has 3 FAQs:', (vDecoded.match(/<details class="tp-faq-item">/g) || []).length);
console.log('has 5 price cards:', (vDecoded.match(/<button class="tp-price-card/g) || []).length);
console.log('has Personal Tax Preparation:', vDecoded.includes('Personal Tax Preparation'));
console.log('has Business Tax Preparation:', vDecoded.includes('Business Tax Preparation'));
console.log('has 10K Plus:', vDecoded.includes('10K Plus'));
console.log('has Amended Return:', vDecoded.includes('Amended Return'));
console.log('has Student Tax Preparation:', vDecoded.includes('Student Tax Preparation'));
console.log('has $487:', vDecoded.includes('$487'));
console.log('has $899:', vDecoded.includes('$899'));
console.log('has $1,300:', vDecoded.includes('$1,300'));
console.log('has $350:', vDecoded.includes('$350'));
console.log('has $299:', vDecoded.includes('$299'));
console.log('has Most booked:', vDecoded.includes('Most booked'));
console.log('has File and Follow Up:', vDecoded.includes('File and Follow Up'));
console.log('has Join the 2027 VIP Waitlist:', vDecoded.includes('Join the 2027 VIP Waitlist'));
console.log('has tp-pick override:', vDecoded.includes('tp-pick{position:absolute'));
console.log('em-dash count in decoded:', (vDecoded.match(/—/g) || []).length);