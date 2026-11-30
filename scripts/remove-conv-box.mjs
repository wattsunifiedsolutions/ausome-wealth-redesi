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

const marker = "</style></main>";
const mi = html.lastIndexOf(marker);
if (mi === -1) throw new Error("</style></main> not found");

const tag = "/* remove-conv-box */";
const override =
  tag +
  ".dra-diy-bottom .dra-conv-sec,.dra-diy-bottom .dra-conv-sec .dra-conv-card,.dra-diy-bottom .dra-conv-sec .dra-conv-grid{border:0!important;outline:0!important;border-radius:0!important;box-shadow:none!important;background:none!important}";

// Replace any existing instance of this tag block, else insert fresh
const tagIdx = html.indexOf(tag);
if (tagIdx !== -1) {
  const tagEnd = html.indexOf("</style>", tagIdx);
  if (tagEnd === -1) throw new Error("tag end not found");
  html = html.slice(0, tagIdx) + override + html.slice(tagEnd);
} else {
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
  "override tag": blk.includes(tag),
  "no border": blk.includes("border:0!important"),
  "no outline": blk.includes("outline:0!important"),
  "no radius": blk.includes("border-radius:0!important"),
  "no shadow": blk.includes("box-shadow:none!important"),
  "no background": blk.includes("background:none!important"),
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "OR badge": blk.includes("dra-conv-or") || blk.includes("OR"),
  "strip-text fix": blk.includes("#credit-pathways .cr-strip-text"),
  "hero": blk.includes("cr-client-hero"),
  "founder": blk.includes("cr-founder"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");