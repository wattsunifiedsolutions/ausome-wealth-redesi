import fs from 'fs';
const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

// The existing html value starts at the `html: '` on line 137 and ends with `',` on line 138.
// We'll find the tax-mentorship-enroll entry and replace its entire html string value.

const key = '"tax-mentorship-enroll":';
const keyIdx = s.indexOf(key);
if (keyIdx === -1) throw new Error('tax-mentorship-enroll key not found');

// Find html: ' after the key
const htmlMarker = "html: '";
const htmlStart = s.indexOf(htmlMarker, keyIdx);
if (htmlStart === -1) throw new Error('html: marker not found');
const valueStart = htmlStart + htmlMarker.length;

// Find the closing ',\n  },\n}; after the html value
// The html value is a single-quoted string; find the next ',\n pattern at the end
// Look for the closing `\n  },` after htmlStart
const closingPattern = "',\n  },";
const closingIdx = s.indexOf(closingPattern, valueStart);
if (closingIdx === -1) throw new Error('closing pattern not found');

const oldHtml = s.slice(valueStart, closingIdx);
console.log('Old html length:', oldHtml.length);
console.log('Old html starts with:', oldHtml.slice(0, 60));
console.log('Old html ends with:', oldHtml.slice(-60));

// Build the new html string. Must NOT contain unescaped single quotes (use &#39; or &rsquo;).
// Must NOT contain raw newlines (use \n literal in the TS string is fine, but we're writing
// a JS string into the file via fs.writeFileSync, so actual newlines in our JS string
// become real newlines in the file. We need to AVOID that — keep everything on one logical
// line, or use \n escape. Since we're writing the file contents directly, real newlines
// in the TS source will break the single-quoted string. So we must keep the new html
// as a single physical line (no \n characters).

const newHtml = [
  '<style>',
  '.tme2-page{background:#FBF9F5;color:#1E293B;font-family:system-ui,-apple-system,sans-serif;line-height:1.55;overflow-x:hidden;margin:0;padding:0}',
  '.tme2-wrap{max-width:1140px;margin:0 auto;padding:0 24px}',
  '.tme2-serif{font-family:"Noto Serif Display",Georgia,serif}',
  '.tme2-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B8924A;margin:0 0 10px;display:inline-flex;align-items:center;gap:10px}',
  '.tme2-eyebrow::before,.tme2-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}',
  '.tme2-eyebrow .dia{color:#B8924A;font-size:7px}',
  '.tme2-h1{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.85rem,3vw,2.35rem);line-height:1.15;color:#0B192C;margin:0 0 8px;font-weight:700}',
  '.tme2-body{font-size:15px;line-height:1.5;color:#334155;max-width:640px;margin:12px auto 22px}',
  '.tme2-pill{display:inline-flex;align-items:center;gap:8px;background:#0B192C;color:#FBF9F5;font-weight:700;font-size:.9rem;padding:12px 26px;border-radius:999px;text-decoration:none;border:1px solid rgba(184,146,74,.4);transition:transform .22s ease,box-shadow .22s ease}',
  '.tme2-pill:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(11,25,44,.22)}',
  '.tme2-hero{background:#FBF9F5;padding:44px 24px 40px;text-align:center;border-bottom:1px solid #EAE3D5}',
  '.tme2-hero-inner{max-width:740px;margin:0 auto}',
  '.tme2-sec2{background:#FBF8F1;padding:clamp(36px,5vw,56px) 24px}',
  '.tme2-sec2-header{max-width:780px;margin:0 auto 36px;text-align:center}',
  '.tme2-sec2-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B8924A;margin:0 0 10px;display:inline-flex;align-items:center;gap:10px}',
  '.tme2-sec2-eyebrow::before,.tme2-sec2-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}',
  '.tme2-h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.85rem,3vw,2.35rem);line-height:1.15;color:#0B192C;margin:0;font-weight:700}',
  '.tme2-h2 strong{font-weight:700}',
  '.tme2-h2 .soft{font-weight:400}',
  '.tme2-diamond{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0 18px}',
  '.tme2-diamond::before,.tme2-diamond::after{content:"";height:1px;width:60px;background:#B8924A}',
  '.tme2-diamond .d{color:#B8924A;font-size:8px}',
  '.tme2-sec2-intro{font-size:15px;line-height:1.6;color:#334155;max-width:680px;margin:0 auto 28px}',
  '.tme2-list{max-width:920px;margin:0 auto;column-count:2;column-gap:48px;column-fill:balance}',
  '.tme2-item{display:flex;align-items:flex-start;gap:10px;break-inside:avoid;padding:0 0 18px;margin:0;border-bottom:1px solid rgba(184,146,74,.22);font-size:14px;line-height:1.4;color:#1E293B}',
  '.tme2-item .g{color:#B8924A;font-size:9px;margin-top:5px;flex-shrink:0;line-height:1}',
  '.tme2-item .lbl{font-weight:600;color:#0B192C}',
  '@media(max-width:680px){.tme2-list{column-count:1;column-gap:0}}',
  '.tme2-sched{background:#F6F7FB;padding:56px 24px;border-top:1px solid #EAE3D5;position:relative;overflow:hidden;text-align:center}',
  '.tme2-sched::before{content:"";position:absolute;top:0;left:0;width:90px;height:90px;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.3) 49%,rgba(184,146,74,.3) 51%,transparent 51%);pointer-events:none}',
  '.tme2-sched::after{content:"";position:absolute;bottom:0;right:0;width:90px;height:90px;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.3) 49%,rgba(184,146,74,.3) 51%,transparent 51%);pointer-events:none}',
  '.tme2-sched-inner{position:relative;z-index:1;max-width:980px;margin:0 auto}',
  '.tme2-sched-h{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.9rem,3vw,2.6rem);line-height:1.15;color:#0B192C;margin:0 0 10px;font-weight:700}',
  '.tme2-sched-sub{font-size:15px;line-height:1.5;color:#475569;max-width:640px;margin:0 auto 24px}',
  '.tme2-iframe{display:block;width:100%;max-width:920px;margin:24px auto 12px;border:none;background:#fff;border-radius:10px;min-height:720px}',
  '.tme2-fallback{display:block;text-align:center;margin-top:10px;font-size:.9rem;color:#475569}',
  '.tme2-fallback a{color:#B8924A;font-weight:700;text-decoration:underline}',
  '@media(max-width:680px){.tme2-iframe{min-height:680px}}',
  '.tme2-foot{background:#001B3D;color:#fff;padding:28px 20px 24px;font-size:13px;text-align:left}',
  '.tme2-foot a{color:#fff;text-decoration:none}',
  '.tme2-foot .tme2-foot-social{display:flex;gap:24px;margin:0 0 14px}',
  '.tme2-foot .tme2-foot-social a{display:inline-flex;align-items:center;gap:6px}',
  '.tme2-foot .tme2-foot-social img{width:22px;height:22px}',
  '.tme2-foot .tme2-foot-legal{border-top:1px solid rgba(255,255,255,.15);padding-top:14px;font-size:12px;color:rgba(255,255,255,.8);display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}',
  '.tme2-foot .tme2-compliance{margin-top:10px;font-size:12px;color:rgba(255,255,255,.6)}',
  '@media(max-width:560px){.tme2-foot-legal{flex-direction:column;gap:8px}}',
  '</style>',
  '<div class="tme2-page"><main>',
  '<section class="tme2-hero"><div class="tme2-hero-inner">',
  '<div class="tme2-eyebrow">DRA TAX MENTORSHIP</div>',
  '<h1 class="tme2-h1">Ready to Prepare Taxes for Clients?</h1>',
  '<p class="tme2-body">Get the software, training, business setup, and support you need to prepare your first client returns.</p>',
  '<a class="tme2-pill" href="#schedule">Book Your Tier 1 Call</a>',
  '</div></section>',
  '<section class="tme2-sec2"><div class="tme2-sec2-header">',
  '<div class="tme2-sec2-eyebrow">FOR NEW TAX PREPARERS</div>',
  '<h2 class="tme2-h2"><strong>TIER 1 :</strong> <span class="soft">SOFTWARE PACKAGE</span></h2>',
  '<div class="tme2-diamond"><span class="d">&#9670;</span></div>',
  '<p class="tme2-sec2-intro">Crafted for tax professionals beginning their journey in the tax industry. Every tax return is carefully reviewed before submission to the IRS to support precision and compliance.</p>',
  '</div>',
  '<div class="tme2-list">',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">The Blueprint to the Tax Advisor &amp; Associates</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Professional Tax Software</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Software Training</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Custom Business Name</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Tech Support</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">IRS Registration</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Offer Tax Loans</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Client Forms</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Bank Registration</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Tax Law Updates</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Experienced Business Coach</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Business Payroll Setup</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Tax Returns Review Before IRS Submission</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Marketing and Social Media Training</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Tax Education Training</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Business Training</span></span></div>',
  '<div class="tme2-item"><span class="g">&#9670;</span><span><span class="lbl">Team Building Training</span></span></div>',
  '</div></section>',
  '<section class="tme2-sched" id="schedule"><div class="tme2-sched-inner">',
  '<h2 class="tme2-sched-h">Book Your Tier 1 Call</h2>',
  '<p class="tme2-sched-sub">Pick a time that works for you. We&rsquo;ll walk through the package, answer your questions, and explain how to enroll if it&rsquo;s a good fit.</p>',
  '<iframe class="tme2-iframe" src="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" title="DRA Tax Mentorship enrollment scheduler" loading="lazy" referrerpolicy="origin" allow="clipboard-write; microphone; camera; autoplay"></iframe>',
  '<a class="tme2-fallback" href="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" target="_blank" rel="noopener noreferrer">Open the booking calendar in a new tab</a>',
  '</div></section>',
  '</main>',
  '<footer class="tme2-foot"><div style="max-width:1200px;margin:0 auto">',
  '<p style="margin:0 0 16px"><a href="mailto:admin@downrightausomewealth.com">admin@downrightausomewealth.com</a></p>',
  '<div class="tme2-foot-social">',
  '<a href="https://www.facebook.com/DownRightAwesomeWealth/" aria-label="Facebook"><img src="/assets/icon-facebook.svg" alt="Facebook"><span>Facebook</span></a>',
  '<a href="https://www.instagram.com/downrightawesomewealth/" aria-label="Instagram"><img src="/assets/icon-instagram.svg" alt="Instagram"><span>Instagram</span></a>',
  '<a href="https://www.tiktok.com/@deneshiarenee" aria-label="TikTok"><img src="/assets/icon-tiktok.svg" alt="TikTok"><span>TikTok</span></a>',
  '</div>',
  '<div class="tme2-foot-legal"><span>&copy; 2026 Down Right Ausome Wealth. All rights reserved.</span><span><a href="/privacy-policy.html">Privacy Policy</a> &bull; <a href="/terms-of-service.html">Terms of Service</a> &bull; <a href="/disclaimer.html">Disclaimer</a></span></div>',
  '<p class="tme2-compliance">No outcome, tax refund amount, or business revenue is guaranteed. Results depend on individual effort and market conditions.</p>',
  '</div></footer></div>',
].join('');

console.log('New html length:', newHtml.length);
console.log('New html contains real newlines:', newHtml.includes('\n'));
console.log('New html contains unescaped single quote:', /[^\\]'/ .test(newHtml));

// Count the tme2-item entries
const itemMatches = newHtml.match(/class="tme2-item"/g) || [];
console.log('Number of tme2-item entries:', itemMatches.length);

// Check for visible dashes (en/em/hyphen) in text - extract text by stripping tags
const bodyOnly = newHtml.replace(/<style>.*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
const dashRe = /[\u2013\u2014-]/;
console.log('Visible text has dash/en/em:', dashRe.test(bodyOnly));
if (dashRe.test(bodyOnly)) {
  const words = bodyOnly.match(/[\w]*[\u2013\u2014-][\w]*/g);
  console.log('Words with dashes:', JSON.stringify(words));
}

// Replace
s = s.slice(0, valueStart) + newHtml + s.slice(closingIdx);
fs.writeFileSync(p, s);
console.log('File written. Done.');