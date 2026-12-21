import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

/* ---------------------------------------------------------------- 1. markup */
const oldMarkup =
  '<section class="programs" id="resources" aria-labelledby="resources-heading"><h2 id="resources-heading">Ready to Do the Work? <em>Get the Tools.</em></h2><article><h3>Guided Credit Repair</h3><p>Understand your credit. Address credit report inaccuracies. Prepare for your next step.</p><a href="/diy-credit-repair" aria-label="View Guided Credit Repair">View Product</a></article><article><h3>Home Buyer Ready Program</h3><p id="hbSummary">Get 30 days of credit monitoring, a private 1:1 credit consultation, and a personalized 60-day action plan.</p><a href="https://draw.downrightausomewealth.com/payment-link/6ad85f14db15f6a453c8b730" aria-label="View Home Buyer Ready Program">View Product</a></article></section>';

const newMarkup =
  '<section class="programs" id="resources" aria-labelledby="resources-heading">' +
  '<div class="dt-programs-head"><h2 id="resources-heading">Ready to Do the Work? <em>Get the Tools.</em></h2><span class="dt-rule" aria-hidden="true"></span></div>' +
  '<article class="dt-product">' +
  '<img class="dt-flyer" src="https://files.leadconnectorhq.com/file/6b299810bb74fe81e1aed22a/screenshot-2026-12-21-123405.png" alt="Guided Credit Repair" width="471" height="615" loading="lazy" decoding="async" />' +
  '<div class="dt-product-copy"><h3>Guided Credit Repair</h3><p>Understand your credit. Address credit report inaccuracies. Prepare for your next step.</p>' +
  '<a class="dt-button dt-product-button" href="/diy-credit-repair" aria-label="View Guided Credit Repair">View Product</a></div>' +
  "</article>" +
  '<article class="dt-product">' +
  '<img class="dt-flyer" src="https://files.leadconnectorhq.com/file/6b299b49bb74fe81e1af4314/homebuyerreadyprogram.png" alt="Home Buyer Ready Program" width="1086" height="1448" loading="lazy" decoding="async" />' +
  '<div class="dt-product-copy"><h3>Home Buyer Ready Program</h3><p id="hbSummary">Get 30 days of credit monitoring, a private 1:1 credit consultation, and a personalized 60-day action plan.</p>' +
  '<a class="dt-button dt-product-button" href="https://draw.downrightausomewealth.com/payment-link/6ad85f14db15f6a453c8b730" aria-label="View Home Buyer Ready Program">View Product</a></div>' +
  "</article></section>";

if (!s.includes(oldMarkup)) throw new Error("programs markup not found");
s = s.replace(oldMarkup, newMarkup);

/* ------------------------------------------- 2. undo the image-removal overrides */
const rm1 = "#main .dra-tools-band #resources.programs article{padding-top:6px!important}";
const rm2 =
  "@media(max-width:680px){#main .dra-tools-band #resources.programs article{grid-template-columns:1fr!important;gap:0!important;padding:0!important}}";
if (!s.includes(rm1)) throw new Error("padding-top override not found");
if (!s.includes(rm2)) throw new Error("collapsed mobile override not found");
s = s.replace(rm1, "");
s = s.replace(rm2, "");

/* ------------------------------------------------- 3. appended layout CSS */
const css =
  "/* Restore the live three-area tools band: heading block + two product units, flyer image left / copy right. */" +
  "#main .dra-tools-band #resources.programs{display:grid!important;grid-template-columns:1.1fr 1fr 1fr!important;align-items:center!important;gap:clamp(18px,3.2vw,48px)!important;width:100%!important;max-width:1320px!important;margin:0 auto!important;padding:clamp(20px,3vw,40px) clamp(24px,5vw,72px)!important;text-align:left!important;box-sizing:border-box!important}" +
  "#main .dra-tools-band #resources.programs .dt-programs-head{grid-column:auto!important;min-width:0!important}" +
  "#main .dra-tools-band #resources.programs h2{grid-column:auto!important;width:auto!important;max-width:none!important;text-align:left!important;margin:0!important;color:#101e32!important;font:700 clamp(24px,3vw,43px)/1.04 \"Noto Serif Display\",Georgia,serif!important;letter-spacing:-.035em!important;text-wrap:balance!important}" +
  "#main .dra-tools-band #resources.programs h2 em{display:block!important;color:#997442!important;font-weight:600!important;font-style:italic!important}" +
  "#main .dra-tools-band #resources.programs .dt-rule{display:block!important;width:56px!important;height:2px!important;background:#a07c47!important;margin:15px 0 0!important}" +
  "#main .dra-tools-band #resources.programs article{position:relative!important;display:grid!important;grid-template-columns:minmax(0,34%) minmax(0,1fr)!important;align-items:center!important;gap:clamp(12px,1.5vw,22px)!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;min-width:0!important;text-align:left!important}" +
  "#main .dra-tools-band #resources.programs img{display:block!important;width:100%!important;height:auto!important;max-width:100%!important;object-fit:contain!important;object-position:center!important;border:0!important;padding:0!important;border-radius:4px!important;box-shadow:0 6px 16px rgba(11,25,44,.16)!important}" +
  "#main .dra-tools-band #resources.programs .dt-product-copy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;min-width:0!important}" +
  "#main .dra-tools-band #resources.programs h3{font:700 clamp(17px,1.7vw,24px)/1.1 \"Noto Serif Display\",Georgia,serif!important;color:#101e32!important;margin:0 0 10px!important;text-align:left!important}" +
  "#main .dra-tools-band #resources.programs p{font:500 14px/1.5 Montserrat,Arial,sans-serif!important;color:#193049!important;margin:0 0 14px!important;max-width:none!important;text-align:left!important;text-wrap:pretty!important}" +
  "#main .dra-tools-band #resources.programs article a.dt-product-button{display:inline-flex!important;justify-content:center!important;align-items:center!important;background:#d6ba87!important;color:#142239!important;border:1px solid #c8a874!important;border-radius:999px!important;padding:9px 20px!important;min-height:36px!important;width:auto!important;min-width:0!important;margin:0!important;font:700 13px/1.2 Raleway,Arial,sans-serif!important;letter-spacing:.02em!important;text-decoration:none!important;text-transform:none!important;position:relative!important;z-index:4!important;box-shadow:0 2px 6px rgba(11,25,44,.14)!important}" +
  "#main .dra-tools-band #resources.programs article a.dt-product-button:hover{filter:brightness(.95)!important;color:#142239!important;text-decoration:none!important}" +
  "#main .dra-tools-band #resources.programs article a.dt-product-button:focus-visible{outline:3px solid #987343!important;outline-offset:3px!important}" +
  "@media(max-width:900px){#main .dra-tools-band #resources.programs{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px!important;padding-left:25px!important;padding-right:25px!important}" +
  "#main .dra-tools-band #resources.programs .dt-programs-head{grid-column:1/-1!important}}" +
  "@media(max-width:680px){#main .dra-tools-band #resources.programs{grid-template-columns:1fr!important;gap:22px!important;max-width:470px!important;padding:22px 18px!important}" +
  "#main .dra-tools-band #resources.programs .dt-programs-head{grid-column:auto!important}" +
  "#main .dra-tools-band #resources.programs article{grid-template-columns:minmax(0,34%) minmax(0,1fr)!important;gap:12px!important;padding:0!important;align-items:center!important}" +
  "#main .dra-tools-band #resources.programs img{grid-row:auto!important;width:100%!important;height:auto!important}" +
  "#main .dra-tools-band #resources.programs h3{font-size:18px!important;margin:0 0 6px!important}" +
  "#main .dra-tools-band #resources.programs p{font-size:13px!important;margin:0 0 10px!important}" +
  "#main .dra-tools-band #resources.programs article a.dt-product-button{min-height:44px!important;padding:10px 18px!important;font-size:13px!important}}";

const bandIdx = s.indexOf('<div class="dra-tools-band">');
if (bandIdx === -1) throw new Error("tools band markup not found");
const closeStyle = s.lastIndexOf("</style>", bandIdx);
if (closeStyle === -1) throw new Error("style close not found");
s = s.slice(0, closeStyle) + css + s.slice(closeStyle);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: flyer images restored, live 3-area layout CSS appended");
