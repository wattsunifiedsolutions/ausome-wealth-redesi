import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
const cur = readFileSync(path, "utf8");
const bak = readFileSync(path + ".bak", "utf8");

// 1) Extract full index block from bak (from "index:" up to the next top-level key "contact:")
const i0b = bak.indexOf("index:");
const i1b = bak.indexOf("\n  contact:", i0b);
if (i0b === -1 || i1b === -1) { console.error("bak index bounds not found"); process.exit(1); }
const indexBlock = bak.slice(i0b, i1b);
console.log("bak index block len:", indexBlock.length);

// 2) In the CURRENT file, replace the (broken) index block with the bak version.
const i0c = cur.indexOf("index:");
const i1c = cur.indexOf("\n  contact:", i0c);
if (i0c === -1 || i1c === -1) { console.error("current index bounds not found"); process.exit(1); }
let out = cur.slice(0, i0c) + indexBlock + cur.slice(i1c);
console.log("restored index block from bak");

// 3) Remove the value-strip override CSS comment + rules from the index inline <style>.
//    The override is an escaped \\n-joined sequence inside the template literal.
const overrideCommentStart = "/* Homepage value strip: shorten ~25%";
const ocs = out.indexOf(overrideCommentStart);
if (ocs !== -1) {
  // find the closing \\n that ends this override block (before the next /* comment or the mentorship comment)
  const nextComment = out.indexOf("/* Mentorship service visual", ocs);
  if (nextComment !== -1) {
    out = out.slice(0, ocs) + out.slice(nextComment);
    console.log("removed override CSS block (up to mentorship comment)");
  } else {
    // fallback: remove up to the service-visual comment
    const sv = out.indexOf("/* Services polish", ocs);
    if (sv !== -1) { out = out.slice(0, ocs) + out.slice(sv); console.log("removed override CSS block (up to services comment)"); }
  }
}

// 4) Replace the value-strip SECTION markup with the approved emoji version.
const secStart = '<section class="value-strip" aria-label="How DRA supports your financial goals">';
const secEnd = '</section>';
const ss = out.indexOf(secStart);
if (ss === -1) { console.error("value-strip section not found after restore"); process.exit(1); }
const se = out.indexOf(secEnd, ss);
if (se === -1) { console.error("value-strip section end not found"); process.exit(1); }
const oldSec = out.slice(ss, se + secEnd.length);

const newSec =
'<section class="value-strip" aria-label="How DRA supports your financial goals">' +
'<div class="shell value-strip-grid">' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCC8</span><h2><span class="value-label-full">Build Financial Stability</span><span class="value-label-short">Stability</span></h2></div>' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCD6</span><h2><span class="value-label-full">Grow Your Knowledge</span><span class="value-label-short">Knowledge</span></h2></div>' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCC5</span><h2><span class="value-label-full">Plan for What\u2019s Next</span><span class="value-label-short">Planning</span></h2></div>' +
'</div></section>';

out = out.replace(oldSec, newSec);
console.log("replaced value-strip section with emoji version");

writeFileSync(path, out);
console.log("written");
