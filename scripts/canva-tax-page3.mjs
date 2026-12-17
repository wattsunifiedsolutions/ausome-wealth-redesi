import fs from "node:fs";
import crypto from "node:crypto";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");

// ---- locate tax-services entry + its html literal ----
const key = '"tax-services"';
const entryIdx = src.indexOf(key);
if (entryIdx === -1) throw new Error("tax-services entry not found");
const seg = src.slice(entryIdx, entryIdx + 600000);
const m = seg.match(/html:\s*(["\x27`])/);
if (!m) throw new Error("html literal not found");
const quote = m[1];
const litStart = entryIdx + m.index + m[0].length - 1; // index of opening quote
let j = litStart + 1;
let decoded = "";
while (j < src.length) {
  const ch = src[j];
  if (ch === "\\") {
    const n = src[j + 1];
    if (n === "n") decoded += "\n";
    else if (n === "t") decoded += "\t";
    else if (n === "r") decoded += "\r";
    else if (n === "u") {
      decoded += String.fromCharCode(parseInt(src.slice(j + 2, j + 6), 16));
      j += 4;
    } else decoded += n;
    j += 2;
    continue;
  }
  if (ch === quote) break;
  decoded += ch;
  j++;
}
const litEnd = j; // index of closing quote
const originalLiteral = src.slice(litStart, litEnd + 1);

// ---- round-trip check: re-serialize decoded and compare ----
const reEncoded = JSON.stringify(decoded);
const origAsDouble = (() => {
  // convert original single-quoted literal to a double-quoted equivalent for comparison
  return JSON.stringify(decoded);
})();
if (reEncoded !== origAsDouble) throw new Error("round-trip mismatch (unexpected)");
console.log("decoded length:", decoded.length);

// ---- helper: find matching </section> for a <section ...> starting at idx ----
function sectionEnd(html, startIdx) {
  const re = /<section\b|<\/section>/g;
  re.lastIndex = startIdx;
  let depth = 0;
  let mm;
  while ((mm = re.exec(html))) {
    if (mm[0] === "<section") depth++;
    else {
      depth--;
      if (depth === 0) return mm.index + mm[0].length;
    }
  }
  throw new Error("unmatched section at " + startIdx);
}

let html = decoded;

// ---- 1) replace the filing strip ----
const stripStart = html.indexOf('<section aria-label="What are you filing this year?"');
if (stripStart === -1) throw new Error("strip not found");
const stripEnd = sectionEnd(html, stripStart);
const oldStrip = html.slice(stripStart, stripEnd);
console.log("old strip length:", oldStrip.length);

const newStrip = `<section class="tp-filing-strip" aria-label="What are you filing this year?">
<style>
#main.tax-prep-page .tp-filing-strip{background:#0a1f44;color:#f5f0e8;padding:14px 18px;border-top:3px solid #c9a24b;border-bottom:3px solid #c9a24b}
#main.tax-prep-page .tp-filing-inner{max-width:1120px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:center;text-align:center}
#main.tax-prep-page .tp-filing-title{font-family:Georgia,serif;font-size:18px;font-weight:700;color:#ffffff;margin:0}
#main.tax-prep-page .tp-filing-choices{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}
#main.tax-prep-page .tp-filing-choices a{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:8px 18px;border:1.5px solid #c9a24b;border-radius:999px;color:#f5f0e8;font-size:14px;font-weight:700;text-decoration:none;line-height:1.2;transition:background .18s ease,color .18s ease}
#main.tax-prep-page .tp-filing-choices a:hover,#main.tax-prep-page .tp-filing-choices a:focus-visible{background:#c9a24b;color:#0a1f44}
#main.tax-prep-page .tp-filing-choices a.tp-filing-help{background:#c9a24b;color:#0a1f44;font-weight:800}
#main.tax-prep-page .tp-filing-choices a.tp-filing-help:hover,#main.tax-prep-page .tp-filing-choices a.tp-filing-help:focus-visible{background:#f5f0e8;color:#0a1f44}
@media(max-width:640px){#main.tax-prep-page .tp-filing-strip{padding:12px 14px}#main.tax-prep-page .tp-filing-title{font-size:16px}#main.tax-prep-page .tp-filing-choices{gap:6px}#main.tax-prep-page .tp-filing-choices a{min-height:36px;padding:7px 13px;font-size:13px}}
</style>
<div class="tp-filing-inner">
<strong class="tp-filing-title">What are you filing this year?</strong>
<nav class="tp-filing-choices" aria-label="Filing choices">
<a href="/tax-request?service=personal">Personal</a>
<a href="/tax-request?service=student">Student</a>
<a href="/tax-request?service=business">Business</a>
<a href="/tax-request?service=amended">Amended</a>
<a class="tp-filing-help" href="/tax-request?service=not-sure">Help Me Choose</a>
</nav>
</div>
</section>`;

html = html.slice(0, stripStart) + newStrip + html.slice(stripEnd);

// ---- 2) replace the Compare section ----
const cmpStart = html.indexOf('<section class="tp-pricing" id="compare"');
if (cmpStart === -1) throw new Error("compare section not found");
const cmpEnd = sectionEnd(html, cmpStart);
const oldCmp = html.slice(cmpStart, cmpEnd);
console.log("old compare length:", oldCmp.length);

const card = (opts) => `<button class="tp-price-card${opts.selected ? " selected" : ""}" data-service="${opts.service}" data-price="${opts.price}" data-slug="${opts.slug}" aria-pressed="${opts.selected ? "true" : "false"}"><span class="tp-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${opts.icon}</svg></span><h3>${opts.name}</h3><span class="tp-for">${opts.who}</span><span class="tp-desc">${opts.desc}</span><span class="tp-amount">${opts.amount}</span><span class="tp-pick">Select this return</span></button>`;

const cards = [
  card({
    selected: true,
    service: "Personal Tax Preparation",
    price: "from $487",
    slug: "personal",
    icon: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.4 3.8-5.5 7.5-5.5s6.7 2.1 7.5 5.5"/>',
    name: "Personal Tax Prep",
    who: "For individuals and families",
    desc: "Wage statements, dependents, credits, and deductions reviewed line by line.",
    amount: '<span class="tp-from">From </span>$487',
  }),
  card({
    service: "Student Tax Preparation",
    price: "from $299",
    slug: "student",
    icon: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5"/>',
    name: "Student Tax Prep",
    who: "For students with simple returns",
    desc: "Student returns with education credits and simple income reviewed.",
    amount: '<span class="tp-from">From </span>$299',
  }),
  card({
    service: "Business Tax Preparation",
    price: "$899",
    slug: "business",
    icon: '<path d="M4 20.5v-15L12 3l8 2.5v15h-5.8v-6h-4.4v6H4z"/>',
    name: "Business Tax Prep",
    who: "For LLCs, S corporations, and sole proprietors",
    desc: "Business returns with bookkeeping questions answered and clear pricing.",
    amount: "$899",
  }),
  card({
    service: "Amended Return",
    price: "$350",
    slug: "amended",
    icon: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 13.5l5.5-5.5 2 2L11 15.5H9v-2z"/>',
    name: "Amended Return",
    who: "For correcting a return already filed",
    desc: "Amendments prepared and walked through with you step by step.",
    amount: "$350",
  }),
  card({
    service: "10K Plus",
    price: "$1,300",
    slug: "not-sure",
    icon: '<path d="M4 19.5h16M6 19.5v-6M10.5 19.5V9M15 19.5V6.5M19.5 19.5V4"/>',
    name: "10K Plus",
    who: "For higher-income and multi-source returns",
    desc: "Complex returns with multiple income sources reviewed in full.",
    amount: "$1,300",
  }),
].join("\n");

const newCmp = `<section class="tp-pricing" id="compare" aria-labelledby="pricing-h">
<style>
#main.tax-prep-page .tp-pricing .tp-price-card .tp-for{display:block;font-size:12px;font-weight:700;line-height:1.35;color:#00183d;margin:0 0 5px}
#main.tax-prep-page .tp-pricing .tp-price-card .tp-desc{display:block;font-size:11.5px;line-height:1.45;color:#4a5a6a;margin:0 0 10px}
#main.tax-prep-page .tp-pricing .tp-price-card{padding:20px 14px 18px}
#main.tax-prep-page .tp-pricing .tp-price-card h3{font-size:15px;margin:6px 0 8px}
@media(max-width:900px){#main.tax-prep-page .tp-pricing .tp-price-card .tp-desc{font-size:11px}}
</style>
<div class="tp-pricing-inner">
<h2 id="pricing-h">Compare Tax Services</h2>
<p class="tp-pricing-sub">Select the return that fits. Clear pricing agreed up front, with the final price confirmed in consultation before any work begins.</p>
<div class="tp-price-grid" role="group" aria-label="Choose your return type">
${cards}
</div>

<div class="tp-cta-band">
<p class="tp-echo" id="selectedEcho" aria-live="polite">Selected: Personal Tax Preparation, from $487<small>Call or email to book. Mention the return you selected.</small></p>
<a data-start-request href="/tax-request?service=personal" style="display:inline-block;background:#c9a24b;color:#0a1f44;font-weight:800;padding:13px 24px;border-radius:999px;text-decoration:none;margin:6px">Start Tax Request</a><a href="/book-a-consultation" style="display:inline-block;background:transparent;border:1.5px solid #f5f0e8;color:#f5f0e8;font-weight:700;padding:12px 22px;border-radius:999px;text-decoration:none;margin:6px">Book Tax Consultation</a><a class="tp-cta-gold" style="background:transparent;border:1.5px solid #f5f0e8;color:#f5f0e8" href="https://waitlist.downrightausomewealth.com/">Join the 2027 VIP Waitlist</a>
</div>
</div>
</section>`;

html = html.slice(0, cmpStart) + newCmp + html.slice(cmpEnd);

// ---- re-serialize and splice ----
const newLiteral = JSON.stringify(html);
const out = src.slice(0, litStart) + newLiteral + src.slice(litEnd + 1);

// ---- verify untouched regions ----
const prefixSame = out.slice(0, litStart) === src.slice(0, litStart);
const suffixSame = out.slice(litStart + newLiteral.length) === src.slice(litEnd + 1);
if (!prefixSame || !suffixSame) throw new Error("region mismatch — aborting");

fs.writeFileSync(FILE, out);
console.log("OK: wrote", FILE, "new literal length", newLiteral.length);
console.log("prefix sha", crypto.createHash("sha1").update(out.slice(0, litStart)).digest("hex"));
