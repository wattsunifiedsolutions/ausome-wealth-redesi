import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");

// --- locate the tax-services entry html literal (single-quoted) ---
const entryStart = src.indexOf('"tax-services": {');
if (entryStart < 0) throw new Error("tax-services entry not found");
const hIdx = src.indexOf("html: '", entryStart);
if (hIdx < 0) throw new Error("html literal not found");
const litStart = hIdx + "html: ".length; // index of opening quote
let i = litStart + 1;
let raw = "";
while (i < src.length) {
  const c = src[i];
  if (c === "\\") {
    raw += src[i] + src[i + 1];
    i += 2;
    continue;
  }
  if (c === "'") break;
  raw += c;
  i++;
}
const litEnd = i; // index of closing quote
const decoded = raw.replace(/\\'/g, "'").replace(/\\\\/g, "\\").replace(/\\n/g, "\n");

// --- build the new Compare block ---
const card = (slug, icon, name, who, desc, price) =>
  `<a class="tp-price-card" href="/tax-request?service=${slug}"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span><h3>${name}</h3><span class="tp-for">${who}</span><span class="tp-desc">${desc}</span><span class="tp-amount">${price}</span></a>`;

const cards = [
  card(
    "personal",
    '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.4 3.8-5.5 7.5-5.5s6.7 2.1 7.5 5.5"/>',
    "Personal Tax Prep",
    "For individuals and families",
    "Wage statements, dependents, credits, and deductions reviewed line by line.",
    '<span class="tp-from">From </span>$487',
  ),
  card(
    "student",
    '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5"/>',
    "Student Tax Prep",
    "For students with simple returns",
    "Student returns with education credits and simple income reviewed.",
    '<span class="tp-from">From </span>$299',
  ),
  card(
    "business",
    '<path d="M4 20.5v-15L12 3l8 2.5v15h-5.8v-6h-4.4v6H4z"/>',
    "Business Tax Prep",
    "For LLCs, S corporations, and sole proprietors",
    "Business returns with bookkeeping questions answered and clear pricing.",
    "$899",
  ),
  card(
    "amended",
    '<path d="M6 3h8l4 4v14H6z"/><path d="M9 13.5l5.5-5.5 2 2L11 15.5H9v-2z"/>',
    "Amended Return",
    "For correcting a return already filed",
    "Amendments prepared and walked through with you step by step.",
    "$350",
  ),
].join("\n");

const bar = `<a class="tp-price-card tp-price-bar" href="/tax-request?service=10k-plus"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5h16M6 19.5v-6M10.5 19.5V9M15 19.5V6.5M19.5 19.5V4"/></svg></span><h3>10K Plus</h3><span class="tp-for">For higher-income and multi-source returns</span><span class="tp-desc">Complex returns with multiple income sources reviewed in full.</span><span class="tp-amount">$1,300</span></a>`;

const newBlock = `<section class="tp-pricing" id="compare" aria-labelledby="pricing-h">
<style>
#main.tax-prep-page .tp-pricing .tp-price-card .tp-for{display:block;font-size:12px;font-weight:700;line-height:1.35;color:#00183d;margin:0 0 5px}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-desc{display:block;font-size:11.5px;line-height:1.45;color:#4a5a6a;margin:0 0 10px}
#main.tax-prep-page .tp-pricing .tp-price-card{padding:20px 14px 18px}
#main.tax-prep-page .tp-pricing .tp-price-card h3{font-size:15px;margin:6px 0 8px}
#main.tax-prep-page .tp-pricing .tp-price-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-card{text-decoration:none;cursor:pointer}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;justify-items:start;gap:2px 22px;text-align:left;padding:16px 22px;margin:12px 0 0;min-height:0;border-radius:8px;text-decoration:none;cursor:pointer}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar h3{margin:0 0 4px}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar .tp-for{margin:0 0 3px}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar .tp-desc{margin:0}
#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar .tp-amount{grid-column:2;grid-row:1 / span 3;align-self:center;margin:0}
@media(max-width:900px){#main.tax-prep-page .tp-pricing .tp-price-card .tp-desc{font-size:11px}}
@media(max-width:600px){#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar{grid-template-columns:minmax(0,1fr);padding:14px 16px!important;gap:2px}#main.tax-prep-page.tax-prep-page .tp-pricing .tp-price-bar .tp-amount{grid-column:1;grid-row:auto;margin:6px 0 0}}
</style>
<div class="tp-pricing-inner">
<h2 id="pricing-h">Compare Tax Services</h2>
<p class="tp-pricing-sub">Select the return that fits. Clear pricing agreed up front, with the final price confirmed in consultation before any work begins.</p>
<div class="tp-price-grid" role="group" aria-label="Choose your return type">
${cards}
</div>
${bar}
</div>
</section>`;

// --- replace the existing compare section in decoded html ---
const ci = decoded.indexOf("Compare Tax Services");
if (ci < 0) throw new Error("Compare heading not found in decoded html");
const secStart = decoded.lastIndexOf("<section", ci);
const secEnd = decoded.indexOf("</section>", ci) + "</section>".length;
const oldBlock = decoded.slice(secStart, secEnd);
if (!oldBlock.includes('data-slug="10k-plus"')) throw new Error("10K card not in block");
if (!oldBlock.includes("selectedEcho")) throw new Error("echo not in block");
if (!oldBlock.includes("Start Tax Request")) throw new Error("button row not in block");

const newHtml = decoded.slice(0, secStart) + newBlock + decoded.slice(secEnd);

// --- re-serialize exactly once ---
const encoded = newHtml
  .replace(/\\/g, "\\\\")
  .replace(/'/g, "\\'")
  .replace(/\r/g, "\\r")
  .replace(/\n/g, "\\n");

const out = src.slice(0, litStart + 1) + encoded + src.slice(litEnd);
fs.writeFileSync(FILE, out);

// --- verify prefix/suffix outside the literal are byte-identical ---
const beforePrefix = src.slice(0, litStart + 1);
const afterSuffix = src.slice(litEnd);
if (out.slice(0, litStart + 1) !== beforePrefix) throw new Error("prefix changed");
if (out.slice(litStart + 1 + encoded.length) !== afterSuffix) throw new Error("suffix changed");

console.log("ok: old block", oldBlock.length, "new block", newBlock.length);
console.log("decoded html len", decoded.length, "->", newHtml.length);
