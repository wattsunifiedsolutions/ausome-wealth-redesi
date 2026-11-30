import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

const htmlKey = "html: ";
const htmlKeyIdx = block.indexOf(htmlKey);
const htmlValStart = htmlKeyIdx + htmlKey.length;
if (block[htmlValStart] !== "'") throw new Error("html value not single-quoted");
const htmlEndMarker = "</main>'";
const htmlEndIdx = block.lastIndexOf(htmlEndMarker);
if (htmlEndIdx === -1) throw new Error("html end marker not found");
const htmlEnd = htmlEndIdx + htmlEndMarker.length;
const rawLiteral = block.slice(htmlValStart, htmlEnd);

function decode(literal) {
  let b = literal.slice(1, -1);
  b = b.replace(/\\'/g, "\u0001SQ\u0001");
  b = b.replace(/\\\\/g, "\u0000BS\u0000");
  b = b.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
  b = b.replace(/\u0000BS\u0000/g, "\\");
  b = b.replace(/\u0001SQ\u0001/g, "'");
  return b;
}
function encode(html) {
  let b = html;
  b = b.replace(/\\/g, "\\\\");
  b = b.replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return "'" + b + "'";
}

let html = decode(rawLiteral);

// Find every <section class="cr-founder" ...> ... </section> occurrence and
// remove the SECOND (and any further) duplicate, keeping only the first.
const marker = '<section class="cr-founder" aria-labelledby="cr-founder-heading">';
let positions = [];
let i = 0;
while ((i = html.indexOf(marker, i)) !== -1) {
  positions.push(i);
  i += marker.length;
}
console.log("cr-founder occurrences:", positions.length);

if (positions.length > 1) {
  // Remove all but the first. Find the end of each duplicate section and cut.
  // End = next "<section" or "<div class=\"dra-" after the start, or the
  // closing of the section. Simpler: find the second occurrence and remove
  // from positions[1] up to (but not including) the next top-level marker.
  // The duplicate is immediately followed by "\n\n\n\n<section ...".
  // Remove from positions[1] to the start of the following <section.
  let removed = 0;
  for (let p = positions.length - 1; p >= 1; p--) {
    const ps = positions[p];
    // find next <section after ps
    let next = html.indexOf("<section", ps + marker.length);
    if (next === -1) next = html.length;
    // trim leading whitespace/newlines before the cut point already handled
    html = html.slice(0, ps) + html.slice(next);
    removed++;
  }
  console.log("duplicates removed:", removed);
}

// Verify: only one cr-founder remains.
const remaining = (html.match(/<section class="cr-founder"/g) || []).length;
console.log("remaining cr-founder sections:", remaining);

// Re-encode and write.
const newLiteral = encode(html);
const newBlock = block.slice(0, htmlValStart) + newLiteral + block.slice(htmlEnd);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// Final verification of order in the decoded markup.
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be);
const dec = encode;
const checks = {
  "hero before pathways": blk.indexOf("cr-client-hero") < blk.indexOf("cr-options"),
  "pathways before founder": blk.indexOf("cr-options") < blk.indexOf("cr-founder"),
  "founder before diy-easy": blk.indexOf("cr-founder") < blk.indexOf("diy-easy-section"),
  "diy-easy before why-section": blk.indexOf("diy-easy-section") < blk.indexOf("dra-why-section"),
  "why-section before conv": blk.indexOf("dra-why-section") < blk.indexOf("dra-conv-sec"),
  "conv before resource": blk.indexOf("dra-conv-sec") < blk.indexOf("Resource Library"),
  "resource before closing": blk.indexOf("Resource Library") < blk.indexOf('id=\\"closing\\"'),
  "1 cr-founder": (blk.match(/<section class=\\"cr-founder\\"/g) || []).length === 1,
  "1 diy-easy": (blk.match(/<section class=\\"diy-easy-section\\"/g) || []).length === 1,
  "3 benefit cols": (blk.match(/dra-benefit-col/g) || []).length >= 3,
  "gold dividers": (blk.match(/dra-benefit-divider/g) || []).length >= 2,
  "no approach-check": !blk.includes("approach-check"),
  "no approach-feature img": !blk.includes("our-approach-feature.webp"),
  "hero present": blk.includes("cr-client-hero"),
  "pathways present": blk.includes("credit-pathways"),
  "founder present": blk.includes("cr-founder"),
  "diy link": blk.includes('href=\\"/credit-repair.html\\"'),
  "dfy link": blk.includes('href=\\"/full-service-credit-repair.html\\"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "OR badge": blk.includes("dra-conv-or-badge"),
  "resource lib": blk.includes("Resource Library"),
  "closing": blk.includes('id=\\"closing\\"'),
};
let ok = true;
for (const [k2, v2] of Object.entries(checks)) {
  console.log((v2 ? "OK   " : "FAIL ") + k2);
  if (!v2) ok = false;
}
console.log(ok ? "\nALL CHECKS PASSED" : "\nSOME CHECKS FAILED");