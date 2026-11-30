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

// Insert the override CSS just before </style></main>
const styleEnd = html.indexOf("</style></main>");
if (styleEnd === -1) throw new Error("</style></main> not found");

const override =
".dra-diy-band{padding:0 !important}" +
".dra-diy-band .dra-diy-inner{padding-inline:clamp(18px,1.7vw,26px) !important}" +
".dra-diy-bottom .dra-conv-sec{width:100% !important;max-width:none !important;margin-inline:0 !important;border:1px solid #ba9752 !important;border-radius:10px !important;background:transparent !important}" +
".dra-diy-bottom .dra-conv-sec .dra-conv-card{padding:0 !important;border:0 !important;box-shadow:none !important;background:transparent !important}";

// Avoid duplicate insertion
if (!html.includes(".dra-diy-band{padding:0 !important}")) {
  html = html.slice(0, styleEnd) + override + html.slice(styleEnd);
}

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
  "band padding0 !important": blk.includes(".dra-diy-band{padding:0 !important}"),
  "conv-sec border solid": blk.includes("border:1px solid #ba9752 !important"),
  "card padding0": blk.includes(".dra-conv-card{padding:0 !important"),
  "card shadow none": blk.includes("box-shadow:none !important"),
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "3 steps": (blk.match(/dra-diy-num/g) || []).length === 3,
  "3 benefits": (blk.match(/dra-benefit-col/g) || []).length === 3,
  "no gauge": !blk.includes("dra-conv-gauge"),
  "hero": blk.includes("cr-client-hero"),
  "founder": blk.includes("cr-founder"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");