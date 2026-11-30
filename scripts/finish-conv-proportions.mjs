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

// Anchor: insert just before the final </style></main>
const marker = "</style></main>";
const mi = html.lastIndexOf(marker);
if (mi === -1) throw new Error("</style></main> not found");

const tag = "/* finish-conv-proportions */";
if (html.includes(tag)) {
  console.log("already applied");
  process.exit(0);
}

const css =
  tag +
  ".dra-diy-band .dra-diy-inner{max-width:none !important}" +
  ".dra-diy-bottom .dra-conv-sec .dra-conv-card{width:100% !important;max-width:none !important;box-sizing:border-box !important}" +
  ".dra-diy-bottom .dra-conv-sec .dra-conv-grid.dra-conv-two{width:100% !important;max-width:none !important;box-sizing:border-box !important;grid-template-columns:46% 4% 50% !important;min-height:15.625vw !important;padding:2.35vw !important;gap:0 !important}" +
  ".dra-diy-bottom .dra-conv-diy,.dra-diy-bottom .dra-conv-dfy{width:100% !important;max-width:none !important;box-sizing:border-box !important}" +
  ".dra-diy-bottom .dra-conv-diy-title,.dra-diy-bottom .dra-conv-dfy-title{font-size:clamp(24px,3vw,46px) !important;line-height:1.1 !important;white-space:normal !important}" +
  "@media(min-width:621px){.dra-diy-bottom .dra-conv-diy-btn{width:23vw !important;min-width:170px}.dra-diy-bottom .dra-conv-dfy-btn{width:38vw !important;min-width:240px}.dra-diy-bottom .dra-conv-diy-btn,.dra-diy-bottom .dra-conv-dfy-btn{height:4.65vw !important;min-height:44px !important;border-radius:8px !important}}" +
  "@media(max-width:620px){.dra-diy-bottom .dra-conv-sec .dra-conv-grid.dra-conv-two{grid-template-columns:1fr !important;min-height:0 !important;padding:16px 14px !important}}";

html = html.slice(0, mi) + css + html.slice(mi);

const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// verify
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be2 = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be2);

const checks = {
  "override tag": blk.includes(tag),
  "inner max-width none": blk.includes(".dra-diy-band .dra-diy-inner{max-width:none !important}"),
  "card width100": blk.includes(".dra-diy-bottom .dra-conv-sec .dra-conv-card{width:100% !important;max-width:none !important"),
  "grid 46/4/50": blk.includes("grid-template-columns:46% 4% 50% !important"),
  "grid min-height 15.625vw": blk.includes("min-height:15.625vw !important"),
  "grid padding 2.35vw": blk.includes("padding:2.35vw !important"),
  "heading clamp": blk.includes("font-size:clamp(24px,3vw,46px) !important"),
  "heading white-space normal": blk.includes("white-space:normal !important"),
  "gold btn 23vw": blk.includes(".dra-conv-diy-btn{width:23vw !important"),
  "navy btn 38vw": blk.includes(".dra-conv-dfy-btn{width:38vw !important"),
  "btn height 4.65vw": blk.includes("height:4.65vw !important"),
  "btn min-height 44": blk.includes("min-height:44px !important"),
  "btn radius 8": blk.includes("border-radius:8px !important"),
  "mobile grid 1fr override": blk.includes("@media(max-width:620px){.dra-diy-bottom .dra-conv-sec .dra-conv-grid.dra-conv-two{grid-template-columns:1fr !important"),
  "strip-text fix intact": blk.includes("#credit-pathways .cr-strip-text > small{display:block"),
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "hero": blk.includes("cr-client-hero"),
  "founder": blk.includes("cr-founder"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");