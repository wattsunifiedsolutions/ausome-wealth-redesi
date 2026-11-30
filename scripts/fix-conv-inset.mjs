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

// Locate the conv-sec CSS start within the "approved mock" block.
const convCssStart = html.indexOf(".dra-conv-sec{max-width:100%");
if (convCssStart === -1) throw new Error("conv css start not found");
const styleMainEnd = html.indexOf("</style></main>");
if (styleMainEnd === -1) throw new Error("style main end not found");

// Build the single clean conv block (no newlines — one-line CSS).
const cleanConv =
".dra-conv-sec{max-width:100%;margin:0;padding:0;background:transparent;overflow:visible}" +
".dra-conv-card{width:100%;max-width:100%;background:transparent;border:1px solid #ba9752;border-radius:10px;padding:0;box-sizing:border-box;box-shadow:none}" +
".dra-conv-grid.dra-conv-two{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:18px;min-height:0;padding:18px 16px;box-sizing:border-box}" +
".dra-conv-diy,.dra-conv-dfy{display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;padding:0;margin:0;background:transparent;border:0;width:auto}" +
".dra-conv-diy-title,.dra-conv-dfy-title{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(20px,1.9vw,27px);line-height:1.2;color:#001B3D;margin:0;white-space:nowrap}" +
".dra-conv-diy-btn,.dra-conv-dfy-btn{display:inline-block;min-height:48px;padding:13px 26px;border-radius:8px;font-family:Raleway,Montserrat,sans-serif;font-weight:800;font-size:14.5px;text-decoration:none;box-sizing:border-box;transition:transform .15s ease,box-shadow .15s ease;width:auto;max-width:none}" +
".dra-conv-diy-btn{background:#D6B783;color:#001B3D;border:1px solid #C7A65A}" +
".dra-conv-diy-btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(184,143,62,.3)}" +
".dra-conv-dfy-btn{background:#001B3D;color:#fff;border:1px solid #D6B783}" +
".dra-conv-dfy-btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(0,27,61,.4)}" +
".dra-conv-or-wrap{position:relative;display:flex;align-items:center;justify-content:center;min-height:40px;padding:0 4px}" +
".dra-conv-or-badge{font-family:Raleway,sans-serif;font-weight:800;font-size:12px;letter-spacing:.1em;color:#A99369;padding:0;background:transparent;border:0}" +
".dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{content:\"\";position:absolute;left:50%;width:1px;background:rgba(186,151,82,.55);transform:translateX(-50%)}" +
".dra-conv-two .dra-conv-or-wrap::before{top:0;height:calc(50% - 14px)}" +
".dra-conv-two .dra-conv-or-wrap::after{bottom:0;height:calc(50% - 14px)}" +
"@media(max-width:760px){.dra-conv-grid.dra-conv-two{grid-template-columns:1fr;gap:16px;padding:16px 14px}.dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{display:none}.dra-conv-diy-btn,.dra-conv-dfy-btn{width:100%}}";

html = html.slice(0, convCssStart) + cleanConv + html.slice(styleMainEnd);

const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// verify
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be);
const checks = {
  "hero present": blk.includes("cr-client-hero"),
  "founder present": blk.includes("cr-founder"),
  "pathways present": blk.includes("credit-pathways"),
  "diy-top band": blk.includes("dra-diy-top"),
  "diy-bottom band": blk.includes("dra-diy-bottom"),
  "3 steps": (blk.match(/dra-diy-num/g) || []).length === 3,
  "benefits row": blk.includes("dra-benefits-row"),
  "conv-sec": blk.includes("dra-conv-sec"),
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "OR badge": blk.includes("dra-conv-or-badge"),
  "gold border #ba9752": blk.includes("#ba9752"),
  "resource lib": blk.includes("cr-client-band"),
  "closing": blk.includes('id="closing"'),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK   " : "FAIL ") + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");