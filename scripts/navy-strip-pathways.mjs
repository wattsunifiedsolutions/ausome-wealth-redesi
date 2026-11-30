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

const tag = "/* navy-strip-pathways */";
const tagIdx = html.indexOf(tag);

const css =
  tag +
  "#main.credit-services #credit-pathways{padding:16px 0!important}" +
  "#main.credit-services #credit-pathways .cr-shell{max-width:none;padding:0}" +
  "#main.credit-services #credit-pathways .cr-client-title," +
  "#main.credit-services #credit-pathways .cr-client-intro{max-width:1320px;margin-left:auto;margin-right:auto;padding:0 24px}" +
  /* full-width continuous navy strip, flush to viewport edges */
  "#main.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:16px 0 0;padding:0;width:100%;border:0;border-radius:0;box-shadow:none;background:var(--client-navy)}" +
  /* slim cells: icon left, title inline, no separate box */
  "#main.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;min-height:70px;padding:12px 22px;background:transparent;border:0;border-radius:0;box-shadow:none;color:#fff}" +
  "#main.credit-services #credit-pathways .cr-strip-item + .cr-strip-item{border-left:1px solid rgba(214,183,131,.45)}" +
  "#main.credit-services #credit-pathways .cr-strip-item:hover," +
  "#main.credit-services #credit-pathways .cr-strip-item:focus-visible{background:rgba(255,255,255,.06)}" +
  "#main.credit-services #credit-pathways .cr-icon{width:28px;height:28px;flex:0 0 28px}" +
  "#main.credit-services #credit-pathways .cr-strip-text{display:flex;flex-direction:column;align-items:flex-start}" +
  "#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:15px;line-height:1.2;font-weight:700;color:#fff;text-align:left;white-space:normal}" +
  "#main.credit-services #credit-pathways .cr-strip-text > small{display:none}" +
  "#main.credit-services #credit-pathways .cr-icon-bg{display:none}" +
  /* mobile 2x2 with single continuous background + slim separators */
  "@media(max-width:760px){" +
  "#main.credit-services #credit-pathways .cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{padding:0 18px}" +
  "#main.credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,1fr)}" +
  "#main.credit-services #credit-pathways .cr-strip-item{min-height:64px;padding:12px 16px;gap:10px;border:0!important}" +
  "#main.credit-services #credit-pathways .cr-strip-item:nth-child(odd){border-right:1px solid rgba(214,183,131,.45)!important}" +
  "#main.credit-services #credit-pathways .cr-strip-item:nth-child(n+3){border-top:1px solid rgba(214,183,131,.45)!important}" +
  "#main.credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}" +
  "#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:14px}" +
  "}";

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
  "navy strip tag": blk.includes(tag),
  "full-width strip": blk.includes("grid-template-columns:repeat(4,1fr)"),
  "continuous navy bg": blk.includes("background:var(--client-navy)"),
  "no separate box border-radius 0": blk.includes("border-radius:0;box-shadow:none;background:var(--client-navy)"),
  "slim 70px desktop": blk.includes("min-height:70px"),
  "icon inline row": blk.includes("flex-direction:row"),
  "icon 28px": blk.includes("width:28px;height:28px;flex:0 0 28px"),
  "descriptions hidden": blk.includes(".cr-strip-text > small{display:none}"),
  "gold divider between cells": blk.includes("border-left:1px solid rgba(214,183,131,.45)"),
  "mobile 2x2": blk.includes("grid-template-columns:repeat(2,1fr)"),
  "mobile 64px": blk.includes("min-height:64px"),
  "4 strip items": (blk.match(/cr-strip-item/g) || []).length >= 4,
  "borderless offer intact": blk.includes("box-shadow:none!important;border:0!important"),
  "founder portrait intact": blk.includes("credit-deneshia-original.webp"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");