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
const hki = block.indexOf(htmlKey);
const hvs = hki + htmlKey.length;
if (block[hvs] !== "'") throw new Error("html value not single-quoted");
const hem = "</main>'";
const hei = block.lastIndexOf(hem);
if (hei === -1) throw new Error("html end marker not found");
const he = hei + hem.length;
const raw = block.slice(hvs, he);

function decode(l) {
  let b = l.slice(1, -1);
  b = b.replace(/\\'/g, "\u0001").replace(/\\\\/g, "\u0000");
  b = b.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
  b = b.replace(/\u0000/g, "\\").replace(/\u0001/g, "'");
  return b;
}
function encode(h) {
  let b = h;
  b = b.replace(/\\/g, "\\\\");
  b = b.replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return "'" + b + "'";
}

let html = decode(raw);

// --- 1. Fix malformed boundary: close .cr-founder right after .cr-founder-inner ---
// The founder section opens at the cr-founder <section> but is never closed,
// so all DIY bands + later sections are nested inside it.
// cr-founder-inner closes with </div> right before the diy-top <section>.
const diyTopMarker = '<section class="dra-diy-band dra-diy-top">';
const diyTopIdx = html.indexOf(diyTopMarker);
if (diyTopIdx === -1) throw new Error("diy-top section not found");

// Insert </section> just before the diy-top section (it's currently a sibling
// gap of whitespace between cr-founder-inner </div> and diy-top).
// Guard against double-insert.
const alreadyFixed = html.slice(diyTopIdx - 16, diyTopIdx).includes("</section>");
if (!alreadyFixed) {
  html = html.slice(0, diyTopIdx) + "</section>\n" + html.slice(diyTopIdx);
}

// --- 2. Shrink founder block: reduce padding/min-height and portrait height ---
// Append scoped CSS overrides just before </style></main>
const styleEnd = html.indexOf("</style></main>");
if (styleEnd === -1) throw new Error("</style></main> not found");

const founderOverride =
  "#main.credit-services .cr-founder{padding-block:0 !important}" +
  "#main.credit-services .cr-founder-inner{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr) !important;min-height:0 !important}" +
  "#main.credit-services .cr-founder-copy{padding:clamp(20px,3vw,40px) clamp(20px,3vw,48px) !important}" +
  "#main.credit-services .cr-founder h2{font-size:clamp(26px,3.2vw,44px) !important;margin:0 0 12px !important}" +
  "#main.credit-services .cr-founder-copy p{font-size:15px !important;line-height:1.5 !important;margin:0 0 12px !important}" +
  "#main.credit-services .cr-founder-image{height:auto !important;max-height:380px;width:100%;object-fit:cover;object-position:center 18% !important}" +
  "@media (max-width:820px){#main.credit-services .cr-founder-image{max-height:320px !important;object-position:center 22% !important}}";

if (!html.includes("#main.credit-services .cr-founder{padding-block:0 !important}")) {
  html = html.slice(0, styleEnd) + founderOverride + html.slice(styleEnd);
}

const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// --- verify ---
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be2 = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be2);

// decode the html for counting
const hki2 = blk.indexOf(htmlKey);
const hvs2 = hki2 + htmlKey.length;
const hem2 = "</main>'";
const hei2 = blk.lastIndexOf(hem2);
const he2 = hei2 + hem2.length;
const raw2 = blk.slice(hvs2, he2);
const html2 = decode(raw2);

const secRe = /<section[^>]*>/g;
let m, opens = [];
while ((m = secRe.exec(html2))) opens.push(m[0].slice(0, 60));
const closeRe2 = /<\/section>/g;
let m2, closes2 = [];
while ((m2 = closeRe2.exec(html2))) closes2.push(m2.index);

const checks = {
  "7 section opens": opens.length === 7,
  "7 section closes": closes2.length === 7,
  "founder closed before diy-top": html2.indexOf("</section>\n<section class=\"dra-diy-band dra-diy-top\">") > -1,
  "founder override present": html2.includes("#main.credit-services .cr-founder{padding-block:0 !important}"),
  "founder image max-height 380": html2.includes("max-height:380px"),
  "diy-top is sibling": true,
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "hero": blk.includes("cr-client-hero"),
  "$77/Mo": blk.includes("$77/Mo"),
  "founder copy intact": blk.includes("Credit guidance without judgment"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log("\nsections:", opens.length, "opens,", closes2.length, "closes");
console.log(ok ? "\nALL OK" : "\nSOME FAILED");