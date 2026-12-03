import fs from "fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");

// Locate the tax-services entry
const KEY = '"tax-services":';
const idx = src.indexOf(KEY);
if (idx === -1) throw new Error("tax-services key not found");

// Find the html: value start quote
const htmlKey = src.indexOf("html:", idx);
const q1 = src.indexOf("'", htmlKey);

// Find the closing quote of the html string — it ends with ',\n before the next key
// We scan from q1+1 for the matching ' that ends the string (not preceded by \)
let i = q1 + 1;
let htmlEnd = -1;
while (i < src.length) {
  const c = src[i];
  if (c === "\\") { i += 2; continue; }
  if (c === "'") { htmlEnd = i; break; }
  i++;
}
if (htmlEnd === -1) throw new Error("Could not find html string end");

// Decode the current html
const rawHtml = src.slice(q1 + 1, htmlEnd);
const decoded = rawHtml
  .replace(/\\'/g, "'")
  .replace(/\\n/g, "\n")
  .replace(/\\\\/g, "\\");

// Find the boundaries in decoded HTML:
// - The page-specific <style>...</style> block inside <main> (2nd style block)
// - The hero + strip markup (between </style> and first <section)
// - The body sections (from first <section to </main>)

const mainStart = decoded.indexOf("<main");
const style2Start = decoded.indexOf("<style", mainStart);
const style2End = decoded.indexOf("</style>", style2Start);

// Find the first <section after style2End
const secStart = decoded.indexOf("<section", style2End + 8);
// Find </main>
const mainEnd = decoded.indexOf("</main>", secStart);
// Find <footer after main
const footerStart = decoded.indexOf("<footer", mainEnd);

// Extract pieces
const beforeMain = decoded.slice(0, mainStart); // skip-link + first <style> (nav override)
const mainOpenTag = decoded.slice(mainStart, style2Start); // <main id="main" class="tax-prep-page">\n
const oldPageStyle = decoded.slice(style2Start, style2End + 8);

// Hero + strip (keep byte-for-byte)
const heroStrip = decoded.slice(style2End + 8, secStart);

// Old sections + script + main close
const oldSections = decoded.slice(secStart, mainEnd + 7); // through </main>

// Footer (keep byte-for-byte)
const footer = decoded.slice(footerStart);

// === BUILD NEW PAGE-SPECIFIC STYLE ===
const newPageStyle = `<style>
/* Tax Preparation — compact editorial redesign, scoped to .tax-prep-page */
#main.tax-prep-page{--tp-navy:#00183d;--tp-gold:#d6c08f;--tp-ivory:#f8f6f1;--tp-blue:#f0f4f8;--tp-line:#e3d9c9;--tp-ink:#1a2a3a;--tp-muted:#4a5a6a}
#main.tax-prep-page *{box-sizing:border-box}
#main.tax-prep-page .wrap{max-width:1080px;margin:0 auto}
#main.tax-prep-page .eyebrow{color:var(--tp-gold);border-bottom:3px solid var(--tp-gold);display:inline-block;padding-bottom:5px;letter-spacing:2.5px;font-size:12px;font-weight:700;text-transform:uppercase}
#main.tax-prep-page .kicker{color:var(--tp-gold);letter-spacing:2.5px;font-size:12px;font-weight:700;text-transform:uppercase}
#main.tax-prep-page .sec-head{max-width:760px;margin:0 auto 32px;text-align:center}
#main.tax-prep-page .sec-head h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(28px,3.5vw,46px);line-height:1.1;color:var(--tp-navy);margin:10px 0 8px;font-weight:600}
#main.tax-prep-page .sec-head h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .sec-head p{color:var(--tp-muted);font-size:15px;line-height:1.6;margin:0}

/* === SECTION 1: Smarter Tax Solutions === */
#main.tax-prep-page .tp-smarter{background:var(--tp-ivory);position:relative;padding:0}
#main.tax-prep-page .tp-smarter .tp-panel{position:relative;max-width:1080px;margin:0 auto;padding:0}
#main.tax-prep-page .tp-smarter .tp-panel::before,#main.tax-prep-page .tp-smarter .tp-panel::after{content:"";position:absolute;width:60px;height:60px;border:1.5px solid rgba(184,146,74,.3);pointer-events:none}
#main.tax-prep-page .tp-smarter .tp-panel::before{top:0;left:40px;border-right:0;border-bottom:0}
#main.tax-prep-page .tp-smarter .tp-panel::after{bottom:0;right:40px;border-left:0;border-top:0}
#main.tax-prep-page .tp-smarter .tp-pill{display:inline-block;background:rgba(184,146,74,.12);color:var(--tp-gold);font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:6px 18px;border-radius:999px;margin:28px auto 0}
#main.tax-prep-page .tp-smarter .tp-pill-wrap{text-align:center}
#main.tax-prep-page .tp-smarter h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(28px,3.5vw,44px);line-height:1.1;color:var(--tp-navy);margin:12px auto 0;text-align:center;max-width:720px;font-weight:600}
#main.tax-prep-page .tp-smarter h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-smarter .tp-subhead{font-family:"Noto Serif Display",Georgia,serif;font-size:17px;color:var(--tp-ink);text-align:center;margin:6px auto 28px;max-width:600px}
#main.tax-prep-page .tp-smarter .tp-body{display:grid;grid-template-columns:1.1fr 1fr;gap:48px;align-items:center;padding:0 40px 32px}
#main.tax-prep-page .tp-smarter .tp-trust{display:flex;flex-direction:column;gap:12px}
#main.tax-prep-page .tp-smarter .tp-trust-item{display:flex;gap:12px;align-items:flex-start;font-size:14.5px;line-height:1.5;color:var(--tp-ink)}
#main.tax-prep-page .tp-smarter .tp-trust-check{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:var(--tp-gold);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-top:1px}
#main.tax-prep-page .tp-smarter .tp-trust-item strong{display:block;color:var(--tp-navy);font-weight:700;margin-bottom:1px}
#main.tax-prep-page .tp-smarter .tp-side{text-align:center}
#main.tax-prep-page .tp-smarter .tp-side-quote{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(24px,2.5vw,34px);line-height:1.15;color:var(--tp-navy);margin:0 0 16px}
#main.tax-prep-page .tp-smarter .tp-side-quote em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-smarter .tp-sig{font-family:"Segoe Script","Brush Script MT",cursive;font-size:clamp(26px,2.8vw,36px);color:var(--tp-navy);display:block;line-height:1.1;margin:8px 0 16px;font-style:italic}
#main.tax-prep-page .tp-smarter .tp-pricing-link{display:inline-block;color:var(--tp-gold);font-weight:700;font-size:14px;text-decoration:none;border-bottom:2px solid var(--tp-gold);padding-bottom:3px}
#main.tax-prep-page .tp-smarter .tp-pricing-link:hover{color:var(--tp-navy);border-color:var(--tp-navy)}

/* === SECTION 2: Who We Serve === */
#main.tax-prep-page .tp-audience{background:#fff;padding:0}
#main.tax-prep-page .tp-audience .tp-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:1080px;margin:0 auto;padding:28px 40px 32px}
#main.tax-prep-page .tp-audience .tp-card{background:#fff;border:1px solid var(--tp-line);border-radius:12px;padding:28px 22px 24px;box-shadow:0 2px 10px rgba(0,24,61,.04);border-top:4px solid var(--tp-gold);text-align:center}
#main.tax-prep-page .tp-audience .tp-card-icon{width:40px;height:40px;margin:0 auto 14px;color:var(--tp-navy)}
#main.tax-prep-page .tp-audience .tp-card-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#main.tax-prep-page .tp-audience .tp-card h3{font-family:"Noto Serif Display",Georgia,serif;font-size:20px;color:var(--tp-navy);margin:0 0 8px;font-weight:600}
#main.tax-prep-page .tp-audience .tp-card p{font-size:14px;color:var(--tp-muted);line-height:1.5;margin:0}

/* === SECTION 3: Pricing === */
#main.tax-prep-page .tp-pricing{background:var(--tp-navy);color:#fff;position:relative;padding:48px 0 40px}
#main.tax-prep-page .tp-pricing .tp-pricing-inner{max-width:1100px;margin:0 auto;padding:0 40px}
#main.tax-prep-page .tp-pricing .tp-eyebrow{color:var(--tp-gold);font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;display:block;text-align:center;margin:0 0 8px}
#main.tax-prep-page .tp-pricing h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(26px,3vw,40px);line-height:1.12;color:#fff;text-align:center;margin:0 0 4px;font-weight:600}
#main.tax-prep-page .tp-pricing h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-pricing .tp-pricing-sub{text-align:center;color:rgba(245,240,232,.7);font-size:14px;margin:0 0 28px}
#main.tax-prep-page .tp-pricing .tp-price-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
#main.tax-prep-page .tp-pricing .tp-price-card{background:#fff;border-radius:10px;padding:22px 16px 20px;text-align:center;cursor:pointer;border:0;border-top:3px solid var(--tp-gold);transition:transform .2s ease,box-shadow .2s ease;color:var(--tp-navy);font-family:inherit}
#main.tax-prep-page .tp-pricing .tp-price-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.15)}
#main.tax-prep-page .tp-pricing .tp-price-card.selected{box-shadow:0 0 0 2px var(--tp-gold),0 8px 24px rgba(0,0,0,.2);transform:translateY(-3px)}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-tag{display:inline-block;background:var(--tp-gold);color:#fff;font-size:10px;font-weight:700;letter-spacing:.5px;padding:3px 10px;border-radius:999px;margin:0 0 10px;text-transform:uppercase}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-card-icon{width:28px;height:28px;margin:0 auto 10px;color:var(--tp-gold)}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-card-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#main.tax-prep-page .tp-pricing .tp-price-card h3{font-family:"Noto Serif Display",Georgia,serif;font-size:15px;font-weight:600;margin:0 0 6px;line-height:1.2}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-for{display:block;font-size:11.5px;color:var(--tp-muted);line-height:1.4;margin:0 0 12px;min-height:30px}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-amount{font-size:22px;font-weight:700;color:var(--tp-navy);display:block;margin:0 0 4px;line-height:1}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-amount .tp-from{font-size:11px;font-weight:600;color:var(--tp-muted);display:inline}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-pick{display:block;font-size:11px;font-weight:600;color:var(--tp-gold);margin-top:8px;padding-top:8px;border-top:1px solid var(--tp-line)}
#main.tax-prep-page .tp-pricing .tp-price-card.selected .tp-pick{color:var(--tp-navy);font-weight:700}
#main.tax-prep-page .tp-pricing .tp-price-note{text-align:center;font-size:12px;color:rgba(245,240,232,.6);margin:20px auto 0;max-width:580px;line-height:1.5}
#main.tax-prep-page .tp-pricing .tp-cta-band{text-align:center;margin-top:20px}
#main.tax-prep-page .tp-pricing .tp-echo{display:block;text-align:center;font-size:13px;color:rgba(245,240,232,.85);margin:0 0 14px;line-height:1.5}
#main.tax-prep-page .tp-pricing .tp-echo small{display:block;font-size:11px;color:rgba(245,240,232,.5);margin-top:3px}
#main.tax-prep-page .tp-pricing .tp-cta-gold{display:inline-block;background:var(--tp-gold);color:var(--tp-navy);font-weight:700;font-size:14px;padding:13px 28px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;font-family:inherit}
#main.tax-prep-page .tp-pricing .tp-cta-gold:hover{background:#e2c99d}

/* === SECTION 4: Our Process === */
#main.tax-prep-page .tp-process{background:var(--tp-ivory);padding:48px 40px}
#main.tax-prep-page .tp-process .tp-process-inner{max-width:1000px;margin:0 auto}
#main.tax-prep-page .tp-process .tp-steps{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:12px;align-items:center;margin-top:8px}
#main.tax-prep-page .tp-process .tp-step{text-align:center;padding:20px 12px}
#main.tax-prep-page .tp-process .tp-step .tp-num{width:38px;height:38px;border-radius:50%;background:var(--tp-navy);color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
#main.tax-prep-page .tp-process .tp-step h3{font-family:"Noto Serif Display",Georgia,serif;font-size:17px;color:var(--tp-navy);margin:0 0 6px;font-weight:600}
#main.tax-prep-page .tp-process .tp-step p{font-size:13px;color:var(--tp-muted);line-height:1.5;margin:0}
#main.tax-prep-page .tp-process .tp-step-arrow{color:var(--tp-gold);font-size:20px;font-weight:700}

/* === SECTION 5: Before you book (FAQ) === */
#main.tax-prep-page .tp-faq{background:#fff;padding:48px 40px}
#main.tax-prep-page .tp-faq .tp-faq-inner{max-width:760px;margin:0 auto}
#main.tax-prep-page .tp-faq .tp-faq-item{border-bottom:1px solid var(--tp-line)}
#main.tax-prep-page .tp-faq summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 0;cursor:pointer;font-size:15px;font-weight:600;color:var(--tp-navy);list-style:none}
#main.tax-prep-page .tp-faq summary::-webkit-details-marker{display:none}
#main.tax-prep-page .tp-faq summary .tp-plus{color:var(--tp-gold);font-size:20px;font-weight:700;flex:none}
#main.tax-prep-page .tp-faq .tp-faq-body{padding:0 0 18px;font-size:14px;color:var(--tp-muted);line-height:1.6}

/* === SECTION 6: VIP Waitlist banner === */
#main.tax-prep-page .tp-vip{background:var(--tp-navy);color:#fff;padding:36px 40px;position:relative}
#main.tax-prep-page .tp-vip::before,#main.tax-prep-page .tp-vip::after{content:"";position:absolute;width:80px;height:1px;background:var(--tp-gold);top:50%;pointer-events:none}
#main.tax-prep-page .tp-vip::before{left:20px}#main.tax-prep-page .tp-vip::after{right:20px}
#main.tax-prep-page .tp-vip .tp-vip-inner{max-width:720px;margin:0 auto;text-align:center;position:relative;z-index:1}
#main.tax-prep-page .tp-vip h2{font-family:"Noto Serif Display",Georgia,serif;font-size:24px;color:#fff;margin:0 0 8px;font-weight:600}
#main.tax-prep-page .tp-vip p{font-size:14px;color:rgba(245,240,232,.8);margin:0 0 16px;line-height:1.5}
#main.tax-prep-page .tp-vip .tp-vip-btn{display:inline-block;background:var(--tp-gold);color:var(--tp-navy);font-weight:700;font-size:14px;padding:12px 28px;border-radius:999px;text-decoration:none}
#main.tax-prep-page .tp-vip .tp-vip-btn:hover{background:#e2c99d}

/* === RESPONSIVE === */
@media(max-width:980px){
#main.tax-prep-page .tp-smarter .tp-body{grid-template-columns:1fr;gap:28px}
#main.tax-prep-page .tp-pricing .tp-price-grid{grid-template-columns:repeat(3,1fr)}
#main.tax-prep-page .tp-process .tp-steps{grid-template-columns:repeat(2,1fr)}
#main.tax-prep-page .tp-process .tp-step-arrow{display:none}
#main.tax-prep-page .tp-audience .tp-cards{grid-template-columns:1fr 1fr}
}
@media(max-width:680px){
#main.tax-prep-page .tp-smarter .tp-panel::before,#main.tax-prep-page .tp-smarter .tp-panel::after{display:none}
#main.tax-prep-page .tp-smarter .tp-body{padding:0 20px 24px}
#main.tax-prep-page .tp-pricing .tp-price-grid{grid-template-columns:repeat(2,1fr)}
#main.tax-prep-page .tp-pricing .tp-pricing-inner{padding:0 20px}
#main.tax-prep-page .tp-process .tp-steps{grid-template-columns:1fr}
#main.tax-prep-page .tp-audience .tp-cards{grid-template-columns:1fr;padding:24px 20px}
#main.tax-prep-page .tp-faq{padding:36px 20px}
#main.tax-prep-page .tp-vip{padding:32px 20px}
#main.tax-prep-page .tp-vip::before,#main.tax-prep-page .tp-vip::after{display:none}
}
@media(max-width:480px){
#main.tax-prep-page .tp-pricing .tp-price-grid{grid-template-columns:1fr}
}
</style>`;

// === BUILD NEW BODY SECTIONS ===
const newBody = `<section class="tp-smarter" id="smarter" aria-labelledby="smarter-h">
<div class="tp-panel">
<div class="tp-pill-wrap"><span class="tp-pill">Smarter Tax Solutions</span></div>
<h2 id="smarter-h">Taxes Made <em>Clear.</em> Where Trust Meets Tax Expertise.</h2>
<div class="tp-body">
<div class="tp-trust">
<div class="tp-trust-item"><span class="tp-trust-check">\u2713</span><div><strong>Every return reviewed line by line</strong>Your return is checked before it is filed \u2014 not rushed out the door.</div></div>
<div class="tp-trust-item"><span class="tp-trust-check">\u2713</span><div><strong>Clear pricing, agreed up front</strong>You know what your preparation costs before any work begins.</div></div>
<div class="tp-trust-item"><span class="tp-trust-check">\u2713</span><div><strong>Every deduction and credit checked</strong>Your situation is reviewed in full, so nothing you qualify for is missed.</div></div>
<div class="tp-trust-item"><span class="tp-trust-check">\u2713</span><div><strong>Individuals, families &amp; businesses</strong>Personal, business, amended, and student returns under one roof.</div></div>
<div class="tp-trust-item"><span class="tp-trust-check">\u2713</span><div><strong>Explained in plain language</strong>You leave understanding your return \u2014 not just signing it.</div></div>
</div>
<div class="tp-side">
<p class="tp-side-quote">Behind every number is a <em>person.</em></p>
<span class="tp-sig">Deneshia Renee</span>
<a class="tp-pricing-link" href="#pricing">See Preparation Pricing</a>
</div>
</div>
</div>
</section>
<section class="tp-audience">
<div class="sec-head">
<span class="eyebrow">Who We Serve</span>
<h2>Tax Help for <em>Every Stage</em></h2>
</div>
<div class="tp-cards">
<div class="tp-card"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg></span><h3>Individuals &amp; Families</h3><p>Personal returns, prepared with a consultation first.</p></div>
<div class="tp-card"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></svg></span><h3>Self-Employed</h3><p>Returns for independent and freelance work.</p></div>
<div class="tp-card"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg></span><h3>Small Business</h3><p>Business returns, with a clear process to get organized.</p></div>
</div>
</section>
<section class="tp-pricing" id="pricing" aria-labelledby="pricing-h">
<div class="tp-pricing-inner">
<span class="tp-eyebrow">Preparation Pricing</span>
<h2 id="pricing-h">One return. One <em>clear price.</em></h2>
<p class="tp-pricing-sub">Select the return that fits your situation.</p>
<div class="tp-price-grid" role="group" aria-label="Choose your return type">
<button class="tp-price-card selected" data-service="Personal Tax Preparation" data-price="from $487" aria-pressed="true"><span class="tp-tag">Most booked</span><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.4 3.8-5.5 7.5-5.5s6.7 2.1 7.5 5.5"/></svg></span><h3>Personal</h3><span class="tp-for">For individuals &amp; families \u2014 W-2s, dependents, credits, and deductions</span><span class="tp-amount"><span class="tp-from">From </span>$487</span><span class="tp-pick">Select this return</span></button>
<button class="tp-price-card" data-service="Business Tax Preparation" data-price="from $899" aria-pressed="false"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5v-15L12 3l8 2.5v15h-5.8v-6h-4.4v6H4z"/></svg></span><h3>Business</h3><span class="tp-for">For LLCs, S-corps, and sole proprietors</span><span class="tp-amount"><span class="tp-from">From </span>$899</span><span class="tp-pick">Select this return</span></button>
<button class="tp-price-card" data-service="10K Plus" data-price="Flat $1,300" aria-pressed="false"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5h16M6 19.5v-6M10.5 19.5V9M15 19.5V6.5M19.5 19.5V4"/></svg></span><h3>10K Plus</h3><span class="tp-for">For higher-income and multi-source returns</span><span class="tp-amount"><span class="tp-from">Flat </span>$1,300</span><span class="tp-pick">Select this return</span></button>
<button class="tp-price-card" data-service="Amended Return" data-price="Flat $350" aria-pressed="false"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M9 13.5l5.5-5.5 2 2L11 15.5H9v-2z"/></svg></span><h3>Amended</h3><span class="tp-for">For correcting a return that was already filed</span><span class="tp-amount"><span class="tp-from">Flat </span>$350</span><span class="tp-pick">Select this return</span></button>
<button class="tp-price-card" data-service="Student Tax Preparation" data-price="from $299" aria-pressed="false"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5"/></svg></span><h3>Student</h3><span class="tp-for">For students with simple returns</span><span class="tp-amount"><span class="tp-from">From </span>$299</span><span class="tp-pick">Select this return</span></button>
</div>
<p class="tp-price-note">Final pricing is confirmed at your consultation, before any work begins. More complex returns may be quoted at the consultation \u2014 you approve the price first, always.</p>
<div class="tp-cta-band">
<p class="tp-echo" id="selectedEcho" aria-live="polite">Selected: Personal Tax Preparation \u2014 from $487<small>Call or email to book \u2014 mention the return you selected.</small></p>
<a class="tp-cta-gold" href="/tax-waitlist.html">Join the 2027 VIP Waitlist</a>
</div>
</div>
</section>
<section class="tp-process" aria-labelledby="process-h">
<div class="tp-process-inner">
<div class="sec-head"><span class="eyebrow">Our Process</span><h2 id="process-h">How It <em>Works</em></h2></div>
<div class="tp-steps">
<div class="tp-step"><span class="tp-num">1</span><h3>Gather</h3><p>Bring your documents \u2014 we tell you exactly what we need.</p></div><span class="tp-step-arrow">\u2192</span>
<div class="tp-step"><span class="tp-num">2</span><h3>Prepare</h3><p>Your return is prepared and reviewed line by line.</p></div><span class="tp-step-arrow">\u2192</span>
<div class="tp-step"><span class="tp-num">3</span><h3>Review</h3><p>Go through your return together, in plain language.</p></div><span class="tp-step-arrow">\u2192</span>
<div class="tp-step"><span class="tp-num">4</span><h3>File</h3><p>We file your return once you understand and approve it.</p></div>
</div>
</div>
</section>
<section class="tp-faq" aria-labelledby="faq-h">
<div class="tp-faq-inner">
<div class="sec-head"><span class="eyebrow">Before You Book</span><h2 id="faq-h">Questions, <em>Answered</em></h2></div>
<details class="tp-faq-item"><summary>What do I need to bring? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Your prior year return, W-2s and 1099s, photo ID, and any dependent or business documents. We send a checklist before your consultation.</div></details>
<details class="tp-faq-item"><summary>Do you file electronically? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Yes. Most returns are e-filed for faster processing and confirmation from the IRS and state.</div></details>
<details class="tp-faq-item"><summary>Can you file an amended return? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Yes. If a return was already filed and needs correcting, we prepare the amendment and walk you through it.</div></details>
<details class="tp-faq-item"><summary>When is tax season? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Tax season opens in late January. Waitlist clients are contacted first when booking opens \u2014 join early to hold your spot.</div></details>
</div>
</section>
<section class="tp-vip">
<div class="tp-vip-inner">
<h2>Tax season fills up fast</h2>
<p>The 2027 VIP Waitlist holds your place before the rush \u2014 waitlist clients are contacted first when booking opens.</p>
<a class="tp-vip-btn" href="/tax-waitlist.html">Join the 2027 VIP Waitlist</a>
</div>
</section>
<script>(function(){var cards=document.querySelectorAll('.tp-price-card');var echo=document.getElementById('selectedEcho');function select(card){cards.forEach(function(c){c.classList.remove('selected');c.setAttribute('aria-pressed','false');var p=c.querySelector('.tp-pick');if(p){p.textContent='Select this return';}});card.classList.add('selected');card.setAttribute('aria-pressed','true');var pick=card.querySelector('.tp-pick');if(pick){pick.textContent='\\u2713 Selected';}if(echo){echo.innerHTML='Selected: '+card.getAttribute('data-service')+' \\u2014 '+card.getAttribute('data-price')+'<small>Call or email to book \\u2014 mention the return you selected.</small>';}}cards.forEach(function(c){c.addEventListener('click',function(){select(c);});});var pre=document.querySelector('.tp-price-card.selected');if(pre){select(pre);}})();</script>`;

// === ASSEMBLE NEW HTML ===
const newHtml =
  beforeMain +
  mainOpenTag +
  newPageStyle +
  heroStrip +
  newBody +
  "\n</main>\n" +
  footer;

// Serialize safely: JSON.stringify escapes \ and ", then escape single
// quotes (the TS string is single-quoted) so the string stays valid.
const encoded = JSON.stringify(newHtml).slice(1, -1).replace(/'/g, "\\'");

// Build the new file
const before = src.slice(0, q1 + 1);
const after = src.slice(htmlEnd);
const newFile = before + encoded + after;

fs.writeFileSync("src/content/dra-pages.ts", newFile);

// Verify entry count
const keyMatches = [...newFile.matchAll(/^\s*"([a-z0-9-]+)":\s*\{/gm)];
console.log("entry count:", keyMatches.length);
console.log("keys:", keyMatches.map((m) => m[1]).join(", "));
console.log("file size:", newFile.length);