import fs from 'fs';

const p = '/app/src/content/dra-pages.ts';
let s = fs.readFileSync(p, 'utf8');

const BOOKING = 'https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e';
const HERO_IMG = 'https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp';

// Build the new page HTML as a single-quoted TS string (escaped quotes, no real newlines)
const body = [
  '<style>',
  '.tme-page{background:#FBF8F1;color:#1E293B;font-family:system-ui,-apple-system,sans-serif;line-height:1.55;overflow-x:hidden;margin:0;padding:0}',
  '.tme-wrap{max-width:1140px;margin:0 auto;padding:0 24px}',
  '.tme-serif{font-family:"Noto Serif Display",Georgia,serif}',
  '.tme-eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#B8924A;margin:0 0 10px}',
  '.tme-h1{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(2.4rem,4.6vw,3.4rem);line-height:1.1;color:#FFFFFF;margin:0 0 14px;font-weight:700}',
  '.tme-lead{font-size:clamp(1rem,1.6vw,1.18rem);color:#E2E8F0;max-width:520px;margin:0 0 26px}',
  '.tme-hero{background:#0B192C;position:relative;overflow:hidden}',
  '.tme-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:clamp(28px,5vw,56px);padding:clamp(40px,6vw,72px) 0}',
  '.tme-hero-media{position:relative;border-radius:16px;overflow:hidden;border:2px solid #B8924A;box-shadow:0 18px 44px rgba(0,0,0,.28)}',
  '.tme-hero-media img{display:block;width:100%;height:auto;min-height:300px;object-fit:cover;object-position:center 20%}',
  '.tme-btn{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#DFC281,#C8A252);color:#0B192C;font-weight:700;font-size:.92rem;padding:14px 28px;border-radius:8px;text-decoration:none;border:1px solid rgba(255,255,255,.25);box-shadow:0 4px 14px rgba(184,146,74,.35);transition:transform .22s ease}',
  '.tme-btn:hover{transform:translateY(-2px)}',
  '.tme-sec{padding:clamp(44px,6vw,72px) 0;background:#FBF8F1}',
  '.tme-sec.navy{background:#0B192C;color:#F4F0E9}',
  '.tme-h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.9rem,3.4vw,2.7rem);line-height:1.12;color:#0B192C;margin:0 0 12px;font-weight:700}',
  '.tme-sec.navy .tme-h2{color:#FFFFFF}',
  '.tme-intro{font-size:clamp(1rem,1.5vw,1.12rem);color:#475569;max-width:680px;margin:0 0 30px}',
  '.tme-sec.navy .tme-intro{color:#CBD5E1}',
  '.tme-focus{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:8px}',
  '.tme-focus .fc{background:#FFFFFF;border:1px solid #E2DDD0;border-top:4px solid #B8924A;border-radius:12px;padding:22px 16px;text-align:center}',
  '.tme-focus .fc h3{font-family:"Noto Serif Display",Georgia,serif;font-size:1.15rem;color:#0B192C;margin:0 0 8px}',
  '.tme-focus .fc p{font-size:.86rem;color:#526071;margin:0;line-height:1.45}',
  '.tme-sched-wrap{background:#FFFFFF;border:1px solid #E2DDD0;border-radius:14px;padding:14px;box-shadow:0 10px 28px rgba(11,25,44,.08);max-width:1000px;margin:0 auto}',
  '.tme-iframe{display:block;width:100%;height:760px;border:0;border-radius:8px;background:#FFFFFF}',
  '.tme-fallback{display:block;text-align:center;margin-top:14px;font-size:.9rem;color:#526071}',
  '.tme-fallback a{color:#B8924A;font-weight:700;text-decoration:underline}',
  '.tme-foot{background:#001B3D;color:#fff;padding:28px 20px 24px;font-size:13px;text-align:left}',
  '.tme-foot a{color:#fff;text-decoration:none}',
  '.tme-foot .tme-foot-social{display:flex;gap:24px;margin:0 0 14px}',
  '.tme-foot .tme-foot-social a{display:inline-flex;align-items:center;gap:6px}',
  '.tme-foot .tme-foot-social img{width:22px;height:22px}',
  '.tme-foot .tme-foot-legal{border-top:1px solid rgba(255,255,255,.15);padding-top:14px;font-size:12px;color:rgba(255,255,255,.8);display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}',
  '.tme-foot .tme-compliance{margin-top:10px;font-size:12px;color:rgba(255,255,255,.6)}',
  '@media(max-width:880px){.tme-hero-grid{grid-template-columns:1fr;gap:30px}.tme-focus{grid-template-columns:repeat(2,1fr)}}',
  '@media(max-width:560px){.tme-focus{grid-template-columns:1fr}.tme-iframe{height:680px}.tme-foot-legal{flex-direction:column;gap:8px}}',
  '</style>',
  '<div class="tme-page">',
  '<main>',
  '<section class="tme-hero"><div class="tme-wrap"><div class="tme-hero-grid">',
  '<div><div class="tme-eyebrow">DRA Tax &amp; Financial Solutions &bull; Tax Mentorship</div>',
  '<h1 class="tme-h1">Enroll in the Tax Mentorship.</h1>',
  '<p class="tme-lead">Start with Tier 1 and build your foundation in tax preparation and business setup.</p>',
  '<a class="tme-btn" href="#schedule">Schedule Your Enrollment Call</a>',
  '</div>',
  '<div class="tme-hero-media"><img src="' + HERO_IMG + '" alt="Deneshia Renee, Founder &amp; CEO of DRA Tax &amp; Financial Solutions" fetchpriority="high" decoding="async"></div>',
  '</div></div></section>',
  '<section class="tme-sec"><div class="tme-wrap">',
  '<div class="tme-eyebrow">For New &amp; Aspiring Preparers</div>',
  '<h2 class="tme-h2">Meet Tier 1</h2>',
  '<p class="tme-intro">Tier 1 is the starting point for the Tax Mentorship Program &mdash; a guided foundation for people who are new to taxes or building a tax practice from the ground up. You will work through the essentials with mentorship and clear next steps.</p>',
  '<div class="tme-focus">',
  '<div class="fc"><h3>Tax Preparation Fundamentals</h3><p>Core concepts, tax forms, and compliant filing processes.</p></div>',
  '<div class="fc"><h3>Business Setup</h3><p>Proper business structure, registrations, and key setup steps.</p></div>',
  '<div class="fc"><h3>Software Orientation</h3><p>Guidance on industry tax software and workflow setup.</p></div>',
  '<div class="fc"><h3>Client Intake &amp; Compliance</h3><p>Intake workflows, IRS due diligence, and security compliance.</p></div>',
  '</div>',
  '</div></section>',
  '<section class="tme-sec navy" id="schedule"><div class="tme-wrap">',
  '<div class="tme-eyebrow" style="color:#DFC281">Enrollment Call</div>',
  '<h2 class="tme-h2">Schedule Your Enrollment Call</h2>',
  '<p class="tme-intro">Choose a time to discuss Tier 1, ask your questions, and go over the next steps. This call is a consultation to talk through enrollment &mdash; not completed enrollment.</p>',
  '<div class="tme-sched-wrap">',
  '<iframe class="tme-iframe" src="' + BOOKING + '" title="DRA Tax Mentorship enrollment scheduler" loading="lazy" referrerpolicy="origin" allow="clipboard-write; microphone; camera; autoplay"></iframe>',
  '<a class="tme-fallback" href="' + BOOKING + '" target="_blank" rel="noopener noreferrer">Can&rsquo;t see the scheduler? Open the booking page to schedule your enrollment call &rarr;</a>',
  '</div>',
  '</div></section>',
  '</main>',
  '<footer class="tme-foot"><div style="max-width:1200px;margin:0 auto">',
  '<p style="margin:0 0 16px"><a href="mailto:admin@downrightausomewealth.com">admin@downrightausomewealth.com</a></p>',
  '<div class="tme-foot-social">',
  '<a href="https://www.facebook.com/DownRightAwesomeWealth/" aria-label="Facebook"><img src="/assets/icon-facebook.svg" alt="Facebook"><span>Facebook</span></a>',
  '<a href="https://www.instagram.com/downrightawesomewealth/" aria-label="Instagram"><img src="/assets/icon-instagram.svg" alt="Instagram"><span>Instagram</span></a>',
  '<a href="https://www.tiktok.com/@deneshiarenee" aria-label="TikTok"><img src="/assets/icon-tiktok.svg" alt="TikTok"><span>TikTok</span></a>',
  '</div>',
  '<div class="tme-foot-legal"><span>&copy; 2026 Down Right Ausome Wealth. All rights reserved.</span><span><a href="/privacy-policy.html">Privacy Policy</a> &bull; <a href="/terms-of-service.html">Terms of Service</a> &bull; <a href="/disclaimer.html">Disclaimer</a></span></div>',
  '<p class="tme-compliance">No outcome, tax refund amount, or business revenue is guaranteed. Results depend on individual effort and market conditions.</p>',
  '</div></footer>',
  '</div>',
].join('');

// Escape for a single-quoted TS string literal
const esc = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const entry =
  '  "tax-mentorship-enroll": {\n' +
  '    title: "Enroll in the Tax Mentorship | Down Right Ausome Wealth",\n' +
  '    css: "/styles.css",\n' +
  '    html: \'' + esc(body) + "',\n" +
  '  },\n';

// 1) Add the new entry right before the closing `};`
if (s.includes('"tax-mentorship-enroll"')) {
  console.log('Entry already present — skipping insert.');
} else {
  const closeIdx = s.lastIndexOf('\n};');
  if (closeIdx === -1) throw new Error('closing }; not found');
  s = s.slice(0, closeIdx) + '\n' + entry + s.slice(closeIdx);
}

// 2) Repoint ONLY the /tax-mentorship.html "Enroll in the Tax Mentorship" CTA to the new route.
//    The hero button is the <a href="#blueprint" ...>View the Program Blueprint</a>; per the
//    owner's standing instruction we leave that as-is. The actual enrollment CTA is the
//    tm-cta-banner anchor pointing at the booking URL — repoint it to the new route.
const tmStart = s.indexOf('"tax-mentorship": {');
const tmEnd = s.indexOf('  },', s.indexOf("    css: \"/styles.css\",\n  },", tmStart)) + 4;
const tmBlock = s.slice(tmStart, tmEnd);
const bannerOld = 'href="' + BOOKING + '" class="tm-btn-primary" target="_blank" rel="noopener noreferrer">\n          Enroll in the Tax Mentorship';
const bannerNew = 'href="/tax-mentorship-enroll.html" class="tm-btn-primary">\n          Enroll in the Tax Mentorship';
if (tmBlock.includes(bannerOld)) {
  const newBlock = tmBlock.replace(bannerOld, bannerNew);
  s = s.slice(0, tmStart) + newBlock + s.slice(tmEnd);
  console.log('CTA repointed to /tax-mentorship-enroll.html');
} else {
  console.log('Banner CTA pattern not found (already changed or different markup) — skipping CTA edit.');
}

fs.writeFileSync(p, s);
console.log('Done. File length:', s.length);
console.log('Has tax-mentorship-enroll entry:', s.includes('"tax-mentorship-enroll"'));
console.log('Has #schedule:', s.includes('#schedule'));
console.log('Has booking iframe:', s.includes(BOOKING));
console.log('Has fallback link:', s.includes('Open the booking page'));