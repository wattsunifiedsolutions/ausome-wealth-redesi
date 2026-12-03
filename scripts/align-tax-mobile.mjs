import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");

// Fresh checkpoint
fs.writeFileSync(FILE + ".checkpoint-tax-mobile-align.bak", src);

// Locate the tax-services entry's single-quoted html literal
const i0 = src.indexOf('"tax-services":');
const htmlStart = src.indexOf("html: '", i0) + 7;
let i = htmlStart;
while (i < src.length) {
  if (src[i] === "\\") { i += 2; continue; }
  if (src[i] === "'") break;
  i++;
}
const htmlEnd = i;
const raw = src.slice(htmlStart, htmlEnd);

// --- Refinements: align Tax Preparation mobile rhythm with Home / Credit Resources ---
// (full-width alignment, compact density, centered full-width buttons, no narrow centered box)

let next = raw;

// 1) Who We Serve cards: full-width compact rows (not a centered 300px box),
//    matching the full-width alignment used by Credit Resources DIY steps.
next = next.replace(
  "#main.tax-prep-page .tp-audience .tp-cards{grid-template-columns:1fr!important;max-width:300px!important;gap:12px!important;padding:0 12px!important;margin:14px auto 18px!important}",
  "#main.tax-prep-page .tp-audience .tp-cards{grid-template-columns:1fr!important;max-width:none!important;gap:10px!important;padding:0 14px!important;margin:12px 0 16px!important}",
);
// Tighten audience card padding to match compact density
next = next.replace(
  "#main.tax-prep-page .tp-audience .tp-card{padding:20px 14px 14px!important}",
  "#main.tax-prep-page .tp-audience .tp-card{padding:16px 14px 12px!important}",
);

// 2) Pricing: keep 2-up with centered 5th; tighten card padding & ensure full-width CTA
//    (already full-width max-width:300px centered button — matches standard)

// 3) Smarter section: ensure no narrow centered panel; full-width
//    (tp-panel max-width:none already set)

// 4) Eliminate gap before footer: ensure last section (tp-vip) has tight bottom padding
//    (tp-vip padding 18px 12px already tight)

if (next === raw) {
  console.log("No changes needed — mobile rhythm already aligned.");
  process.exit(0);
}

// Re-serialize: escape backslashes and single quotes for the TS single-quoted literal
const escaped = next.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
const out = src.slice(0, htmlStart) + escaped + src.slice(htmlEnd);
fs.writeFileSync(FILE, out);
console.log("Tax Preparation mobile rhythm aligned. Delta:", next.length - raw.length, "chars.");
