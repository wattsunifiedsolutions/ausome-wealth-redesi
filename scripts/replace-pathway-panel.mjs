import fs from 'fs';

// Fresh checkpoint
fs.copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-start-panel.bak');

const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');

// Find the credit-resources html line
let crLineIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { crLineIdx = i; break; }
}
let htmlLineIdx = -1;
for (let j = crLineIdx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLineIdx = j; break; }
}
const htmlLine = lines[htmlLineIdx];
const m = htmlLine.match(/^(\s*html:\s*')(.*)(',\s*)$/);
if (!m) { console.log('NO MATCH'); process.exit(1); }
const prefix = m[1];
const suffix = m[3];
const raw = m[2];

// Decode TS escapes
let decoded = raw.replace(/\\(.)/g, (mm, c) => {
  if (c === 'n') return '\n';
  if (c === 't') return '\t';
  if (c === '\\') return '\\';
  if (c === "'") return "'";
  if (c === '"') return '"';
  if (c === '`') return '`';
  if (c === 'r') return '\r';
  if (c === '/') return '/';
  return c;
});

// --- 1a. First remove cr-strip rules from the 640px media block (it sits inside the BLUE STRIP region) ---
const media640Start = decoded.indexOf('@media (max-width: 640px)');
if (media640Start < 0) { console.log('640 media block not found'); process.exit(1); }
// find end of this @media block: match braces
let depth = 0, p = media640Start;
while (p < decoded.length) {
  if (decoded[p] === '{') depth++;
  if (decoded[p] === '}') { depth--; if (depth === 0) { p++; break; } }
  p++;
}
const media640Block = decoded.slice(media640Start, p);
const newMedia640 = media640Block
  .replace(/ #main\.credit-services \.cr-strip-grid \{[^}]*\}/g, '')
  .replace(/ #main\.credit-services \.cr-strip-col \{[^}]*\}/g, '')
  .replace(/ #main\.credit-services \.cr-strip-col:last-child \{[^}]*\}/g, '');
decoded = decoded.slice(0, media640Start) + newMedia640 + decoded.slice(p);

// --- 1. Replace the CSS block: from "/* BLUE STRIP */" to just before "/* WHAT WE DO */" ---
const cssStart = decoded.indexOf('/* BLUE STRIP */');
const cssEnd = decoded.indexOf('/* WHAT WE DO */');
if (cssStart < 0 || cssEnd < 0) { console.log('CSS markers not found', cssStart, cssEnd); process.exit(1); }

const newCss = `/* WHERE DO YOU WANT TO START */
#main.credit-services .cr-start{background:#f5f0e8;padding:clamp(36px,5vw,56px) clamp(20px,4vw,48px);text-align:center}
#main.credit-services .cr-start-inner{max-width:1100px;margin:0 auto}
#main.credit-services .cr-start-head{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,24px);margin:0 0 10px}
#main.credit-services .cr-start-head::before,#main.credit-services .cr-start-head::after{content:"";flex:0 0 clamp(30px,6vw,80px);height:1px;background:#d6c08f}
#main.credit-services .cr-start-head h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(28px,3.4vw,40px);line-height:1.1;color:#00183d;margin:0;white-space:nowrap}
#main.credit-services .cr-start-sub{font-family:Montserrat,Arial,sans-serif;font-size:clamp(14px,1.2vw,16px);color:#3a4a5a;margin:0 0 clamp(24px,3vw,36px)}
#main.credit-services .cr-start-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,1.8vw,22px)}
#main.credit-services .cr-start-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:clamp(22px,2.4vw,30px) clamp(16px,1.8vw,24px);background:#06162a;border:1px solid rgba(214,183,131,.5);border-radius:14px;text-decoration:none;color:#fff;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
#main.credit-services .cr-start-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(0,12,30,.18);border-color:#d6b783}
#main.credit-services .cr-start-card:focus-visible{outline:2px solid #d6b783;outline-offset:3px}
#main.credit-services .cr-start-icon{display:flex;align-items:center;justify-content:center;width:42px;height:42px;color:#d6b783;margin-bottom:4px}
#main.credit-services .cr-start-icon svg{width:100%;height:100%;display:block}
#main.credit-services .cr-start-card h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(17px,1.5vw,21px);line-height:1.2;color:#fff;margin:0}
#main.credit-services .cr-start-card p{font-family:Montserrat,Arial,sans-serif;font-size:13px;line-height:1.45;color:#cdd8e6;margin:0}
@media(max-width:991px){#main.credit-services .cr-start-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){#main.credit-services .cr-start-grid{grid-template-columns:1fr}#main.credit-services .cr-start-head h2{white-space:normal}}
`;

decoded = decoded.slice(0, cssStart) + newCss + decoded.slice(cssEnd);

// --- 3. Replace the HTML nav block ---
const navStart = decoded.indexOf('<nav class="cr-bottom-blue-strip"');
const navEnd = decoded.indexOf('</nav>', navStart) + 6;
if (navStart < 0 || navEnd < 6) { console.log('nav block not found', navStart, navEnd); process.exit(1); }

const newHtml = `<section class="cr-start" id="credit-pathways" aria-label="Credit services pathways">
<div class="cr-start-inner">
<div class="cr-start-head"><h2>Where Do You Want to Start?</h2></div>
<p class="cr-start-sub">Choose your goal and get the right tools to move forward.</p>
<div class="cr-start-grid">
<a class="cr-start-card" href="#closing">
<span class="cr-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg></span>
<h3>Review Your Credit Report</h3><p>Know what&rsquo;s on your report and what to fix.</p>
</a>
<a class="cr-start-card" href="/credit-repair.html">
<span class="cr-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span>
<h3>Dispute Errors</h3><p>Challenge inaccurate information.</p>
</a>
<a class="cr-start-card" href="/resources.html">
<span class="cr-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17v4h4"/><path d="M3 13l4 4"/><path d="M21 7l-4-4"/><path d="M17 3l4 4"/><path d="M3 21l6-6"/><path d="M14 4l6 6-8 8H6v-6z"/></svg></span>
<h3>Build Better Habits</h3><p>Create financial habits that last.</p>
</a>
<a class="cr-start-card" href="/book-an-appointment.html">
<span class="cr-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg></span>
<h3>Get Homebuyer Ready</h3><p>Prepare for your next chapter.</p>
</a>
</div>
</div>
</section>`;

decoded = decoded.slice(0, navStart) + newHtml + decoded.slice(navEnd);

// --- 4. Re-encode with JSON.stringify (double-quoted TS string) ---
const encoded = JSON.stringify(decoded);
lines[htmlLineIdx] = '    html: ' + encoded + ',';

const out = lines.join('\n');
fs.writeFileSync('src/content/dra-pages.ts', out);

// Verify
console.log('navStart was', navStart, 'navEnd', navEnd);
console.log('cr-bottom-blue-strip remaining:', (decoded.match(/cr-bottom-blue-strip/g) || []).length);
console.log('cr-start present:', decoded.includes('cr-start'));
console.log('credit-pathways id present:', decoded.includes('id="credit-pathways"'));
console.log('Where Do You Want to Start:', decoded.includes('Where Do You Want to Start?'));
console.log('Review Your Credit Report:', decoded.includes('Review Your Credit Report'));
console.log('Dispute Errors:', decoded.includes('Dispute Errors'));
console.log('Build Better Habits:', decoded.includes('Build Better Habits'));
console.log('Get Homebuyer Ready:', decoded.includes('Get Homebuyer Ready'));
console.log('#closing link:', decoded.includes('href="#closing"'));
console.log('/credit-repair.html link:', decoded.includes('href="/credit-repair.html"'));
console.log('/resources.html link:', decoded.includes('href="/resources.html"'));
console.log('/book-an-appointment.html link:', decoded.includes('href="/book-an-appointment.html"'));
