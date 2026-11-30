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

// Insert the strip-text override CSS just before </style></main>
const marker = "</style></main>";
const mi = html.lastIndexOf(marker);
if (mi === -1) throw new Error("</style></main> not found");

const override =
  "#credit-pathways .cr-strip-text{display:block;width:100%;text-align:center;min-width:0}" +
  "#credit-pathways .cr-strip-text > strong{display:block;font-size:16px;line-height:1.2;font-weight:700;text-wrap:balance}" +
  "#credit-pathways .cr-strip-text > small{display:block;margin-top:5px;font-size:12px;line-height:1.3;font-weight:400;color:#edf1f6;text-wrap:balance}";

if (!html.includes("#credit-pathways .cr-strip-text{display:block;width:100%")) {
  html = html.slice(0, mi) + override + html.slice(mi);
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
  "strip-text override": blk.includes("#credit-pathways .cr-strip-text{display:block;width:100%"),
  "strong block": blk.includes("#credit-pathways .cr-strip-text > strong{display:block"),
  "small block": blk.includes("#credit-pathways .cr-strip-text > small{display:block"),
  "4 strip items": (blk.match(/cr-strip-item/g) || []).length === 4,
  "4 strip-text": (blk.match(/cr-strip-text/g) || []).length === 4,
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "hero": blk.includes("cr-client-hero"),
  "$77/Mo": blk.includes("$77/Mo"),
  "founder": blk.includes("cr-founder"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");