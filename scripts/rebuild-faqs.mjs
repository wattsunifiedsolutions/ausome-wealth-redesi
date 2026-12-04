import fs from 'fs';

const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

const html = [
'<a class="skip-link" href="#main">Skip to content</a>',
'<header class="dra-header"><div class="dra-header-inner"><a class="brand" href="/"><img src="/assets/dra-nav-logo.webp" alt="DRA Tax &amp; Financial Solutions logo" decoding="async"></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/credit-resources.html">Credit Services</a><a href="/tax-services.html">Tax Preparation</a><a href="/tax-mentorship.html">Tax Mentorship</a><a href="/about.html">About</a></nav></div></header>',
'<style>',
'main#main{background:#fff;color:#001b3d;font-family:Montserrat,Arial,sans-serif}',
'main#main .faqs-intro{background:#fff;text-align:center;padding:clamp(30px,5vw,52px) 18px clamp(18px,3vw,30px)}',
'main#main .faqs-intro h1{margin:0;font-family:"Noto Serif Display",Georgia,serif;color:#001b3d;font-size:clamp(30px,4.5vw,50px);line-height:1.12;text-wrap:balance}',
'main#main .faqs-intro h1::after{content:"";display:block;width:76px;height:2px;background:#aa9369;margin:16px auto 0}',
'main#main .faqs-intro p{margin:14px auto 0;max-width:54ch;font-size:clamp(15px,1.5vw,18px);line-height:1.5;color:#48566a;font-weight:500}',
'main#main .faqs-group{max-width:820px;margin:0 auto;padding:clamp(20px,4vw,40px) 18px clamp(10px,2vw,18px)}',
'main#main .faqs-group h2{font-family:"Noto Serif Display",Georgia,serif;color:#001b3d;font-size:clamp(22px,3vw,30px);text-align:center;margin:0 0 18px}',
'main#main .faqs-card{background:#fff;border:1px solid #e5ded1;border-top:3px solid #c9a14a;border-radius:.75rem;margin:0 0 14px;box-shadow:0 4px 14px rgba(0,24,61,.05);overflow:hidden}',
'main#main .faqs-card summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 22px;font-family:Montserrat,Arial,sans-serif;font-weight:700;color:#001b3d;font-size:clamp(15px,1.6vw,17px);line-height:1.35}',
'main#main .faqs-card summary::-webkit-details-marker{display:none}',
'main#main .faqs-card summary:focus-visible{outline:2px solid #c9a14a;outline-offset:-2px}',
'main#main .faqs-card .faqs-plus{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid #c9a14a;display:grid;place-items:center;color:#c9a14a;font-size:18px;line-height:1;transition:transform .2s ease}',
'main#main .faqs-card[open] .faqs-plus{transform:rotate(45deg)}',
'main#main .faqs-card .faqs-answer{padding:0 22px 20px;color:#3a4759;font-size:15px;line-height:1.65}',
'main#main .faqs-card .faqs-answer p{margin:0}',
'main#main .faqs-foot-pad{height:8px}',
'.dra-site-footer .dra-site-footer-logo,.dra-site-footer .dra-site-footer-social,.dra-site-footer .dra-site-footer-right{display:none!important}',
'@media(max-width:640px){main#main .faqs-card summary{padding:15px 16px;font-size:15px}main#main .faqs-card .faqs-answer{padding:0 16px 16px;font-size:14px}}',
'</style>',
'<main id="main">',
'<section class="faqs-intro" aria-labelledby="faqs-title"><h1 id="faqs-title">Frequently Asked Questions</h1><p>Clear answers about tax preparation and credit repair</p></section>',
'<section class="faqs-group" aria-labelledby="faqs-tax"><h2 id="faqs-tax">Tax Preparation</h2>',
'<details class="faqs-card"><summary>What should I bring to my consultation?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>Your prior year return, W-2s and 1099s, photo ID, and any dependent or business documents. We send a checklist before your consultation.</p></div></details>',
'<details class="faqs-card"><summary>Is the price I see the price I pay?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>Final pricing is confirmed at your consultation, before any work begins. You approve the price first, always.</p></div></details>',
'<details class="faqs-card"><summary>Can you fix a return someone else filed?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>Yes. If a return was already filed and needs correcting, we prepare the amendment and walk you through it.</p></div></details>',
'</section>',
'<section class="faqs-group" aria-labelledby="faqs-credit"><h2 id="faqs-credit">Credit Repair</h2>',
'<details class="faqs-card"><summary>What does the DIY kit include?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>The package lists a three bureau audit and analysis, a client portal, monthly updates, step by step guidance, letter templates, and credit education. Review the Credit Repair page for the current package details.</p></div></details>',
'<details class="faqs-card"><summary>Can I review my report myself?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>Yes. The kit is self guided and provides learning materials and templates to help you understand the review process. You decide how to use those materials.</p></div></details>',
'<details class="faqs-card"><summary>How long does it take to see a change?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>Timing and credit-report outcomes vary by individual situation. No deletion, score increase, or specific result is guaranteed.</p></div></details>',
'<details class="faqs-card"><summary>Does the kit guarantee removal?<span class="faqs-plus" aria-hidden="true">+</span></summary><div class="faqs-answer"><p>No. The kit provides education and self guided materials. Credit-reporting agencies and information providers determine how they respond to a dispute.</p></div></details>',
'</section>',
'<div class="faqs-foot-pad"></div>',
'</main>',
].join('\n');

const escaped = JSON.stringify(html);

const re = /(  faqs: \{\n    title: "[^"]*",\n    html: )(.*?)(,\n    css: "\/styles\.css",\n  \},)/s;
if (!re.test(src)) {
  console.error('FAIL: faqs entry pattern not matched');
  process.exit(1);
}
const out = src.replace(re, (m, pre, _old, post) => pre + escaped + post);
fs.writeFileSync('src/content/dra-pages.ts', out);
console.log('OK faqs html replaced, new html length', html.length);
