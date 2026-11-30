import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

// html value is single-quoted. Find: html: ' ... </main>'
const htmlKey = "html: '";
const hki = block.indexOf(htmlKey);
if (hki === -1) throw new Error("html start not found");
const hvs = hki + htmlKey.length;
// closing quote is the LAST single quote in the block (before the comma that ends the prop)
// The block ends with "...,</main>'" then maybe a comma. Find last '</main>'
const closeMark = "</main>'";
const hem = block.lastIndexOf(closeMark);
if (hem === -1) throw new Error("html end marker not found");
const raw = block.slice(hvs, hem + closeMark.length); // includes opening..closing quote content + closing quote

// raw starts with content (no quote) and ends with </main>'
// Actually hvs points right after "html: '", so raw = content + "</main>'"
// To decode, strip trailing quote:
function decode(l) {
  let b = l.slice(0, -1); // drop trailing '
  b = b.replace(/\\\\/g, "\u0000").replace(/\\'/g, "\u0001");
  b = b.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
  b = b.replace(/\u0000/g, "\\").replace(/\u0001/g, "'");
  return b;
}
function encode(h) {
  let b = h;
  b = b.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return "'" + b + "'";
}

let html = decode(raw);

// locate the credit-pathways section markup (after </style>)
const styleEnd = html.indexOf("</style>");
const body = html.slice(styleEnd + 8);
const cpStart = body.indexOf('id="credit-pathways"');
if (cpStart === -1) throw new Error("credit-pathways not found");
const secStart = body.lastIndexOf("<section", cpStart);
const secEnd = body.indexOf("</section>", cpStart);
const oldMarkup = body.slice(secStart, secEnd + "</section>".length);
console.log("=== OLD MARKUP ===");
console.log(oldMarkup);
console.log("=== END ===");

// Build the new compact section markup: edge-to-edge navy band, no centered heading/intro container, no trailing gap
const newMarkup = `<section id="credit-pathways" style="margin:0;padding:0;width:100%;background:var(--client-navy);border:0">
<div class="cr-strip" role="list">
<a class="cr-strip-item" role="listitem" href="/credit-repair.html"><span class="cr-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#D6B783" stroke-width="1.6"><path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z"/></svg></span><span class="cr-strip-text"><strong>DIY Credit Repair Kit</strong></span></a>
<a class="cr-strip-item" role="listitem" href="/full-service-credit-repair.html"><span class="cr-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#D6B783" stroke-width="1.6"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 4l4 4-4 4"/></svg></span><span class="cr-strip-text"><strong>Full-Service Restoration</strong></span></a>
<a class="cr-strip-item" role="listitem" href="/credit-resources.html"><span class="cr-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#D6B783" stroke-width="1.6"><path d="M4 5h16v11H4z"/><path d="M9 19h6"/><path d="M12 16v3"/></svg></span><span class="cr-strip-text"><strong>Free Credit Analysis</strong></span></a>
<a class="cr-strip-item" role="listitem" href="/book-an-appointment.html"><span class="cr-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#D6B783" stroke-width="1.6"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 3v4"/><path d="M16 3v4"/></svg></span><span class="cr-strip-text"><strong>Book a Consultation</strong></span></a>
</div>
</section>`;

// Replace old markup with new markup in html
html = html.replace(oldMarkup, newMarkup);
if (!html.includes('id="credit-pathways"')) throw new Error("replacement failed");

// Now update the CSS tag to make it a true edge-to-edge band: no centered title/intro, no padding, flush
const TAG = "/* navy-strip-pathways */";
const tagIdx = html.indexOf(TAG);
if (tagIdx === -1) throw new Error("navy-strip-pathways tag not found");
const tagStyleEnd = html.indexOf("</style>", tagIdx);
const oldCss = html.slice(tagIdx, tagStyleEnd);
console.log("=== OLD CSS TAG ===");
console.log(oldCss);
console.log("=== END CSS ===");

const newCss = `/* navy-strip-pathways */
#main.credit-services #credit-pathways{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;background:var(--client-navy)!important;border:0!important}
#main.credit-services #credit-pathways .cr-shell{max-width:none!important;padding:0!important;margin:0!important;width:100%!important}
#main.credit-services #credit-pathways .cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important}
#main.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:0;padding:0;width:100%;border:0;border-radius:0;box-shadow:none;background:var(--client-navy)}
#main.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;min-height:70px;padding:12px 22px;background:transparent;border:0;border-radius:0;box-shadow:none;color:#fff}
#main.credit-services #credit-pathways .cr-strip-item + .cr-strip-item{border-left:1px solid rgba(214,183,131,.45)}
#main.credit-services #credit-pathways .cr-strip-item:hover,#main.credit-services #credit-pathways .cr-strip-item:focus-visible{background:rgba(255,255,255,.06)}
#main.credit-services #credit-pathways .cr-icon{width:28px;height:28px;flex:0 0 28px}
#main.credit-services #credit-pathways .cr-icon svg{width:100%;height:100%}
#main.credit-services #credit-pathways .cr-strip-text{display:flex;flex-direction:column;align-items:flex-start}
#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:15px;line-height:1.2;font-weight:700;color:#fff;text-align:left;white-space:normal}
#main.credit-services #credit-pathways .cr-strip-text > small{display:none}
#main.credit-services #credit-pathways .cr-icon-bg{display:none}
@media(max-width:760px){
#main.credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,1fr)}
#main.credit-services #credit-pathways .cr-strip-item{min-height:64px;padding:12px 16px;gap:10px;border:0!important}
#main.credit-services #credit-pathways .cr-strip-item:nth-child(odd){border-right:1px solid rgba(214,183,131,.45)!important}
#main.credit-services #credit-pathways .cr-strip-item:nth-child(n+3){border-top:1px solid rgba(214,183,131,.45)!important}
#main.credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}
#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:14px}
}`;

html = html.slice(0, tagIdx) + newCss + html.slice(tagStyleEnd);

// Re-encode and write back
const newLiteral = encode(html);
const newBlock = block.slice(0, hvs - htmlKey.length) + "html: " + newLiteral + block.slice(hem + closeMark.length);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// verify
const out = readFileSync(file, "utf8");
const oStart = out.indexOf(key);
const oEnd = out.indexOf("\n  },", oStart);
const oblk = out.slice(oStart, oEnd);
const checks = {
  "edge-to-edge section": oblk.includes("#credit-pathways{margin:0!important;padding:0!important;width:100%!important"),
  "no centered title/intro": oblk.includes(".cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important"),
  "4 strip items": (oblk.match(/cr-strip-item/g) || []).length >= 4,
  "gold icons": oblk.includes('stroke="#D6B783"'),
  "white titles": oblk.includes("color:#fff"),
  "70px desktop": oblk.includes("min-height:70px"),
  "mobile 2x2": oblk.includes("grid-template-columns:repeat(2,1fr)"),
  "founder intact": oblk.includes("cr-founder"),
  "offer intact": oblk.includes("dra-conv-sec"),
  "hero intact": oblk.includes("cr-hero"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");