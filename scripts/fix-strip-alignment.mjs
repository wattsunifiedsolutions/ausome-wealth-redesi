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

const tag = "/* fix-strip-alignment */";
const tagIdx = html.indexOf(tag);

const css =
  tag +
  "#credit-pathways .cr-strip-item{justify-content:flex-start;align-items:center}" +
  "#credit-pathways .cr-icon{display:flex;align-items:center;justify-content:center;width:26px;height:26px;flex:0 0 26px;margin-bottom:4px}" +
  "#credit-pathways .cr-icon svg{width:26px;height:26px;display:block}" +
  "#credit-pathways .cr-strip-text{display:block;width:100%;text-align:center;min-width:0;min-height:calc(2em * 1.2 + 5px)}" +
  "#credit-pathways .cr-strip-text > strong{display:block;font-size:16px;line-height:1.2;font-weight:700;text-wrap:balance;color:#fff;min-height:calc(2 * 16px * 1.2)}" +
  "#credit-pathways .cr-strip-text > small{display:block;margin-top:5px;font-size:13px;line-height:1.35;font-weight:400;color:#edf1f6;text-wrap:balance;min-height:calc(2 * 13px * 1.35)}" +
  "@media(max-width:820px){#credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}#credit-pathways .cr-icon svg{width:24px;height:24px}#credit-pathways .cr-strip-text > strong{font-size:16px;min-height:calc(2 * 16px * 1.2)}#credit-pathways .cr-strip-text > small{font-size:12px;line-height:1.3;min-height:calc(2 * 12px * 1.3)}}";

if (tagIdx !== -1) {
  const tagEnd = html.indexOf("</style>", tagIdx);
  if (tagEnd === -1) throw new Error("tag end not found");
  html = html.slice(0, tagIdx) + css + html.slice(tagEnd);
} else {
  html = html.slice(0, mi) + css + html.slice(mi);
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
  "alignment tag": blk.includes(tag),
  "justify flex-start": blk.includes("justify-content:flex-start"),
  "icon fixed 26": blk.includes("width:26px;height:26px;flex:0 0 26px;margin-bottom:4px"),
  "title min-height": blk.includes("min-height:calc(2 * 16px * 1.2)"),
  "desc min-height": blk.includes("min-height:calc(2 * 13px * 1.35)"),
  "desc 13px": blk.includes("font-size:13px"),
  "no-border offer intact": blk.includes("border:0!important"),
  "strip-text fix intact": blk.includes("#credit-pathways .cr-strip-text > small"),
  "4 cards": (blk.match(/cr-strip-item/g) || []).length >= 4,
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");