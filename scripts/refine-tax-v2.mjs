import { readFileSync, writeFileSync, copyFileSync } from 'fs';

// Start fresh from checkpoint
copyFileSync('src/content/dra-pages.ts.checkpoint-tax-refine.bak', 'src/content/dra-pages.ts');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// Locate tax-services entry by indexOf (robust, no regex on the huge string)
const keyIdx = src.indexOf('"tax-services"');
if (keyIdx === -1) { console.error('no tax-services key'); process.exit(1); }
const titleIdx = src.indexOf('title: "', keyIdx);
const titleStart = titleIdx + 8; // after title: "
const titleEnd = src.indexOf('"', titleStart);
const titleVal = src.slice(titleStart, titleEnd);

const htmlIdx = src.indexOf("html: '", titleIdx);
const htmlStart = htmlIdx + 7; // after html: '
// find closing: the pattern \n',\n    css:
const closePat = "',\n    css:";
const closeIdx = src.indexOf(closePat, htmlStart);
if (closeIdx === -1) { console.error('no html close'); process.exit(1); }
const oldEsc = src.slice(htmlStart, closeIdx);

// Decode the TS single-quoted string escapes
let html = oldEsc
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t');

console.log('decoded html len:', html.length);

// --- CSS replacements ---
const newAudienceCSS = `#main.tax-prep-page .tp-audience{background:#fff;padding:0}
#main.tax-prep-page .tp-audience .sec-head{text-align:center;max-width:720px;margin:0 auto;padding:28px 40px 0}
#main.tax-prep-page .tp-audience .sec-head .eyebrow{color:var(--tp-gold);font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;display:inline-block;margin:0 0 6px}
#main.tax-prep-page .tp-audience .sec-head h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(26px,3vw,38px);line-height:1.12;color:var(--tp-navy);margin:0;font-weight:600}
#main.tax-prep-page .tp-audience .sec-head h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-audience .tp-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:1020px;margin:24px auto 36px;padding:0 40px}
#main.tax-prep-page .tp-audience .tp-card{position:relative;background:#fff;border:1px solid var(--tp-line);border-radius:12px;padding:30px 20px 22px;box-shadow:0 2px 10px rgba(0,24,61,.04);border-top:3px solid var(--tp-gold);text-align:center}
#main.tax-prep-page .tp-audience .tp-card-icon{position:absolute;top:-18px;left:50%;transform:translateX(-50%);width:36px;height:36px;border-radius:50%;background:#fff;border:1px solid var(--tp-gold);display:grid;place-items:center;color:var(--tp-navy);box-shadow:0 2px 6px rgba(0,24,61,.06)}
#main.tax-prep-page .tp-audience .tp-card-icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#main.tax-prep-page .tp-audience .tp-card h3{font-family:"Noto Serif Display",Georgia,serif;font-size:19px;color:var(--tp-navy);margin:6px 0 8px;font-weight:600}
#main.tax-prep-page .tp-audience .tp-card p{font-size:14px;color:var(--tp-muted);line-height:1.5;margin:0}`;

const newPricingCSS = `#main.tax-prep-page .tp-pricing{background:var(--tp-navy);color:#fff;position:relative;padding:44px 0 36px}
#main.tax-prep-page .tp-pricing .tp-pricing-inner{max-width:1120px;margin:0 auto;padding:0 40px}
#main.tax-prep-page .tp-pricing .tp-eyebrow{color:var(--tp-gold);font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;display:block;text-align:center;margin:0 0 8px}
#main.tax-prep-page .tp-pricing h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(26px,3vw,40px);line-height:1.12;color:#fff;text-align:center;margin:0 0 4px;font-weight:600}
#main.tax-prep-page .tp-pricing h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-pricing .tp-pricing-sub{text-align:center;color:rgba(245,240,232,.7);font-size:14px;margin:0 0 24px}
#main.tax-prep-page .tp-pricing .tp-price-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
#main.tax-prep-page .tp-pricing .tp-price-card{position:relative;background:#fff;border-radius:10px;padding:20px 14px 18px;text-align:center;cursor:pointer;border:0;border-top:3px solid var(--tp-gold);transition:transform .2s ease,box-shadow .2s ease;color:var(--tp-navy);font-family:inherit}
#main.tax-prep-page .tp-pricing .tp-price-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.15)}
#main.tax-prep-page .tp-pricing .tp-price-card.selected{box-shadow:0 0 0 2px var(--tp-gold),0 8px 24px rgba(0,0,0,.2);transform:translateY(-3px)}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-tag{display:inline-block;position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:var(--tp-gold);color:#fff;font-size:10px;font-weight:700;letter-spacing:.5px;padding:3px 12px;border-radius:999px;text-transform:uppercase;white-space:nowrap}
#main.tax-prep-page .tp-pricing .tp-price-card h3{font-family:"Noto Serif Display",Georgia,serif;font-size:15px;font-weight:600;margin:6px 0 10px;line-height:1.2}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-for{display:none}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-amount{font-size:22px;font-weight:700;color:var(--tp-navy);display:block;margin:0 0 10px;line-height:1}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-amount .tp-from{font-size:11px;font-weight:600;color:var(--tp-muted);display:inline}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-pick{display:flex;align-items:center;justify-content:center;gap:5px;font-size:11.5px;font-weight:600;color:var(--tp-gold);margin-top:6px;padding-top:8px;border-top:1px solid var(--tp-line)}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-pick::before{content:"\\2713";font-size:11px}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-card-icon{display:none}
#main.tax-prep-page .tp-pricing .tp-price-note{text-align:center;font-size:12px;color:rgba(245,240,232,.6);margin:18px auto 0;max-width:580px;line-height:1.5}
#main.tax-prep-page .tp-pricing .tp-cta-band{text-align:center;margin-top:18px}
#main.tax-prep-page .tp-pricing .tp-echo{display:block;text-align:center;font-size:13px;color:rgba(245,240,232,.85);margin:0 0 14px;line-height:1.5}
#main.tax-prep-page .tp-pricing .tp-echo small{display:block;font-size:11px;color:rgba(245,240,232,.5);margin-top:3px}
#main.tax-prep-page .tp-pricing .tp-cta-gold{display:inline-block;background:var(--tp-gold);color:var(--tp-navy);font-weight:700;font-size:14px;padding:13px 28px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;font-family:inherit}
#main.tax-prep-page .tp-pricing .tp-cta-gold:hover{background:#e2c99d}`;

const newProcessCSS = `#main.tax-prep-page .tp-process{background:#F6F7FB;padding:44px 40px}
#main.tax-prep-page .tp-process .tp-process-inner{max-width:1020px;margin:0 auto}
#main.tax-prep-page .tp-process .sec-head{text-align:center;margin:0 0 24px}
#main.tax-prep-page .tp-process .sec-head .eyebrow{display:inline-flex;align-items:center;gap:10px;color:var(--tp-navy);font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 6px}
#main.tax-prep-page .tp-process .sec-head .eyebrow::before,#main.tax-prep-page .tp-process .sec-head .eyebrow::after{content:"\\25C6";color:var(--tp-gold);font-size:7px}
#main.tax-prep-page .tp-process .sec-head h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(26px,3vw,38px);line-height:1.12;color:var(--tp-navy);margin:0;font-weight:600}
#main.tax-prep-page .tp-process .sec-head h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-process .tp-steps{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:10px;align-items:center}
#main.tax-prep-page .tp-process .tp-step{text-align:center;padding:16px 10px}
#main.tax-prep-page .tp-process .tp-step .tp-num{width:34px;height:34px;border-radius:50%;background:var(--tp-gold);color:#fff;font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
#main.tax-prep-page .tp-process .tp-step h3{font-family:"Noto Serif Display",Georgia,serif;font-size:16px;color:var(--tp-navy);margin:0 0 5px;font-weight:600}
#main.tax-prep-page .tp-process .tp-step p{font-size:13px;color:var(--tp-muted);line-height:1.45;margin:0}
#main.tax-prep-page .tp-process .tp-step-arrow{color:var(--tp-gold);font-size:18px;font-weight:700}`;

const newFaqCSS = `#main.tax-prep-page .tp-faq{background:#F6F7FB;padding:40px 40px 44px}
#main.tax-prep-page .tp-faq .tp-faq-inner{max-width:760px;margin:0 auto}
#main.tax-prep-page .tp-faq .sec-head{text-align:center;margin:0 0 18px}
#main.tax-prep-page .tp-faq .sec-head .eyebrow{display:inline-block;color:var(--tp-navy);font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 4px}
#main.tax-prep-page .tp-faq .sec-head h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(24px,2.6vw,34px);line-height:1.12;color:var(--tp-navy);margin:0;font-weight:600}
#main.tax-prep-page .tp-faq .sec-head h2 em{font-style:italic;color:var(--tp-gold)}
#main.tax-prep-page .tp-faq .tp-faq-item{border-bottom:1px solid var(--tp-line)}
#main.tax-prep-page .tp-faq summary{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 0;cursor:pointer;font-size:15px;font-weight:600;color:var(--tp-navy);list-style:none}
#main.tax-prep-page .tp-faq summary::-webkit-details-marker{display:none}
#main.tax-prep-page .tp-faq summary .tp-plus{flex:none;width:22px;height:22px;border-radius:50%;background:var(--tp-gold);color:#fff;font-size:14px;font-weight:700;display:grid;place-items:center;line-height:1}
#main.tax-prep-page .tp-faq .tp-faq-body{padding:0 34px 16px;font-size:14px;color:var(--tp-muted);line-height:1.6}`;

const vipCSS = `#main.tax-prep-page .tp-vip{background:var(--tp-navy);color:#fff;padding:36px 40px;position:relative}
#main.tax-prep-page .tp-vip::before,#main.tax-prep-page .tp-vip::after{content:"";position:absolute;width:80px;height:1px;background:var(--tp-gold);top:50%;pointer-events:none}
#main.tax-prep-page .tp-vip::before{left:20px}#main.tax-prep-page .tp-vip::after{right:20px}
#main.tax-prep-page .tp-vip .tp-vip-inner{max-width:720px;margin:0 auto;text-align:center;position:relative;z-index:1}
#main.tax-prep-page .tp-vip h2{font-family:"Noto Serif Display",Georgia,serif;font-size:24px;color:#fff;margin:0 0 8px;font-weight:600}
#main.tax-prep-page .tp-vip p{font-size:14px;color:rgba(245,240,232,.8);margin:0 0 16px;line-height:1.5}
#main.tax-prep-page .tp-vip .tp-vip-btn{display:inline-block;background:var(--tp-gold);color:var(--tp-navy);font-weight:700;font-size:14px;padding:12px 28px;border-radius:999px;text-decoration:none}
#main.tax-prep-page .tp-vip .tp-vip-btn:hover{background:#e2c99d}`;

// Replace CSS block from Section 2 marker to first </style> after vip hover
const cssStart = html.indexOf('/* === SECTION 2: Who We Serve === */');
if (cssStart === -1) { console.error('CSS start marker not found'); process.exit(1); }
const vipHoverNeedle = `#main.tax-prep-page .tp-vip .tp-vip-btn:hover{background:#e2c99d}`;
const vipHoverIdx = html.indexOf(vipHoverNeedle);
if (vipHoverIdx === -1) { console.error('vip hover not found'); process.exit(1); }
const styleCloseIdx = html.indexOf('</style>', vipHoverIdx);
if (styleCloseIdx === -1) { console.error('style close not found'); process.exit(1); }

const newCSSBlock = `/* === SECTION 2: Who We Serve === */
${newAudienceCSS}

/* === SECTION 3: Pricing === */
${newPricingCSS}

/* === SECTION 4: Our Process === */
${newProcessCSS}

/* === SECTION 5: Before you book (FAQ) === */
${newFaqCSS}

/* === SECTION 6: VIP Waitlist banner === */
${vipCSS}
</style>`;
html = html.slice(0, cssStart) + newCSSBlock + html.slice(styleCloseIdx + '</style>'.length);

// --- HTML content updates ---
html = html.replace(`<span class="eyebrow">Who We Serve</span>`, `<span class="eyebrow">WHO WE SERVE</span>`);

html = html.replace(
  `<div class="tp-step"><span class="tp-num">1</span><h3>Gather</h3><p>Bring your documents \u2014 we tell you exactly what we need.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">2</span><h3>Prepare</h3><p>Your return is prepared and reviewed line by line.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">3</span><h3>Review</h3><p>Go through your return together, in plain language.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">4</span><h3>File</h3><p>We file your return once you understand and approve it.</p></div>`,
  `<div class="tp-step"><span class="tp-num">1</span><h3>Book</h3><p>Schedule your consultation and send your documents.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">2</span><h3>Get Organized</h3><p>We review your documents and prepare your return line by line.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">3</span><h3>Review</h3><p>Go through your return together, in plain language.</p></div><span class="tp-step-arrow">\u2192</span>\n<div class="tp-step"><span class="tp-num">4</span><h3>File</h3><p>We file your return and follow up with you after filing.</p></div>`
);

html = html.replace(`<span class="eyebrow">Our Process</span>`, `<span class="eyebrow">OUR PROCESS</span>`);

const oldFaq = `<details class="tp-faq-item"><summary>What do I need to bring? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Your prior year return, W-2s and 1099s, photo ID, and any dependent or business documents. We send a checklist before your consultation.</div></details>\n<details class="tp-faq-item"><summary>Do you file electronically? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Yes. Most returns are e-filed for faster processing and confirmation from the IRS and state.</div></details>\n<details class="tp-faq-item"><summary>Can you file an amended return? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Yes. If a return was already filed and needs correcting, we prepare the amendment and walk you through it.</div></details>\n<details class="tp-faq-item"><summary>When is tax season? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Tax season opens in late January. Waitlist clients are contacted first when booking opens \u2014 join early to hold your spot.</div></details>`;
if (html.indexOf(oldFaq) === -1) { console.error('old faq not found'); process.exit(1); }
const newFaqRows = `<details class="tp-faq-item"><summary>What should I bring to my consultation? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Your prior year return, W-2s and 1099s, photo ID, and any dependent or business documents. We send a checklist before your consultation.</div></details>\n<details class="tp-faq-item"><summary>Is the price I see the price I pay? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Final pricing is confirmed at your consultation, before any work begins. You approve the price first, always.</div></details>\n<details class="tp-faq-item"><summary>Can you fix a return someone else filed? <span class="tp-plus">+</span></summary><div class="tp-faq-body">Yes. If a return was already filed and needs correcting, we prepare the amendment and walk you through it.</div></details>`;
html = html.replace(oldFaq, newFaqRows);

html = html.replace(`<span class="eyebrow">Before You Book</span>`, `<span class="eyebrow">BEFORE YOU BOOK</span>`);

// --- Serialize: use double-quoted TS string (JSON.stringify) ---
const jsonStr = JSON.stringify(html);
const newEntry = `"tax-services": { title: ${JSON.stringify(titleVal)}, html: ${jsonStr}, css: "/styles.css",\n  },`;

// Replace the old entry region in src
const regionStart = keyIdx;
const regionEnd = src.indexOf('},', closeIdx) + 2; // include the closing },
const newSrc = src.slice(0, regionStart) + newEntry + src.slice(regionEnd);

writeFileSync('src/content/dra-pages.ts', newSrc);
console.log('DONE. html len:', html.length, 'file len:', newSrc.length);
console.log('Route count:', (newSrc.match(/^\s*"[a-z-]+":\s*\{/gm) || []).length);