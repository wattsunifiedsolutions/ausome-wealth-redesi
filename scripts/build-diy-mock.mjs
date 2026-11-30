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

// --- Extract existing benefit items (title + desc) from the why section ---
const whyStart = html.indexOf('<section class="band-white dra-why-section">');
const convStart = html.indexOf('<div class="dra-conv-sec">', whyStart);
const whyHtml = html.slice(whyStart, convStart);
function extractBenefits(src) {
  const re = /<div class="dra-benefit-col"><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g;
  const items = [];
  let m;
  while ((m = re.exec(src)) !== null) items.push({ t: m[1], d: m[2] });
  return items;
}
const benefits = extractBenefits(whyHtml);
console.log("benefits found:", benefits.length);
if (benefits.length !== 3) throw new Error("expected 3 benefits, got " + benefits.length);

// --- Region to replace: from <section class="diy-easy-section"> up to (not incl) <section class="cr-client-band" ---
const ds = html.indexOf('<section class="diy-easy-section">');
const resStart = html.indexOf('<section class="cr-client-band"');
if (ds === -1 || resStart === -1) throw new Error("diy/resource markers not found");

const newTopHtml =
'<section class="dra-diy-band dra-diy-top">' +
'<div class="dra-diy-inner">' +
'<div class="dra-diy-head"><span class="dra-diy-rule" aria-hidden="true"></span>' +
'<h2 class="dra-diy-title">How Our DIY Program Works</h2>' +
'<span class="dra-diy-rule" aria-hidden="true"></span></div>' +
'<div class="dra-diy-cols">' +
'<div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">1</span><h3>Learn</h3></div><p>Get easy-to-follow guides, worksheets, and practical tips.</p></div>' +
'<div class="dra-diy-sep" aria-hidden="true"></div>' +
'<div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">2</span><h3>Plan</h3></div><p>Create a personalized plan that fits your goals.</p></div>' +
'<div class="dra-diy-sep" aria-hidden="true"></div>' +
'<div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">3</span><h3>Take Action</h3></div><p>Put your plan into action with the tools in your kit.</p></div>' +
'</div></div></section>';

const benefitCols = benefits.map((b, i) => {
  const div = i > 0 ? '<div class="dra-benefit-divider" aria-hidden="true"></div>' : "";
  return div + '<div class="dra-benefit-col"><h3>' + b.t + '</h3><p>' + b.d + '</p></div>';
}).join("");

const newBottomHtml =
'<section class="dra-diy-band dra-diy-bottom">' +
'<div class="dra-diy-inner">' +
'<div class="dra-diy-head"><span class="dra-diy-rule" aria-hidden="true"></span>' +
'<h2 class="dra-diy-title">Why Choose DIY Credit Repair?</h2>' +
'<span class="dra-diy-rule" aria-hidden="true"></span></div>' +
'<div class="dra-benefits-row">' + benefitCols + '</div>' +
'<div class="dra-conv-sec"><div class="dra-conv-card"><div class="dra-conv-grid dra-conv-two">' +
'<div class="dra-conv-diy"><h3 class="dra-conv-diy-title">Start DIY Kit for $77/Mo</h3>' +
'<a class="dra-conv-diy-btn" href="/credit-repair.html">Get Started Now &rarr;</a></div>' +
'<div class="dra-conv-or-wrap" aria-hidden="true"><div class="dra-conv-or-badge">OR</div></div>' +
'<div class="dra-conv-dfy"><h3 class="dra-conv-dfy-title">Prefer We Handle It All For You?</h3>' +
'<a class="dra-conv-dfy-btn" href="/full-service-credit-repair.html">I Will Pay More To Have It Done For Me &rarr;</a></div>' +
'</div></div></div></div></section>';

html = html.slice(0, ds) + newTopHtml + newBottomHtml + "\n" + html.slice(resStart);

// --- Strip dead override CSS at the tail (slim diy-easy + Why Choose) and replace with clean CSS ---
const tailMarker = "/* slim diy-easy + compact conv panel overrides */";
const tailStart = html.indexOf(tailMarker);
const styleMainEnd = html.indexOf("</style></main>");
if (tailStart === -1 || styleMainEnd === -1) throw new Error("tail css markers not found");

const newCss =
"/* === DRA DIY steps + Why Choose + offer (approved mock) === */\n" +
".dra-diy-band{width:100%}\n" +
".dra-diy-top{background:#f7f2e8}\n" +
".dra-diy-bottom{background:#f4ecdf}\n" +
".dra-diy-inner{max-width:1320px;margin:0 auto;padding:56px 24px;box-sizing:border-box}\n" +
".dra-diy-head{display:flex;align-items:center;justify-content:center;gap:22px;margin:0 0 38px}\n" +
".dra-diy-rule{flex:0 0 64px;height:1px;background:rgba(184,155,94,.55)}\n" +
".dra-diy-title{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:clamp(28px,3.2vw,48px);line-height:1.05;color:#001B3D;margin:0;text-align:center}\n" +
".dra-diy-cols{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 28px}\n" +
".dra-diy-col{padding:0 10px}\n" +
".dra-diy-head-row{display:flex;align-items:center;gap:14px;margin:0 0 12px}\n" +
".dra-diy-num{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#E9CF9C,#D6B783 55%,#A99369);color:#001B3D;font-family:Raleway,sans-serif;font-weight:700;font-size:18px;box-shadow:0 3px 8px rgba(184,151,88,.4)}\n" +
".dra-diy-col h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(26px,2.6vw,36px);line-height:1.1;color:#001B3D;margin:0}\n" +
".dra-diy-col p{color:#3a4759;font-size:15px;line-height:1.6;margin:0}\n" +
".dra-diy-sep{width:1px;background:rgba(184,155,94,.4);align-self:stretch;justify-self:center;min-height:124px}\n" +
".dra-benefits-row{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 28px;margin:0 0 32px}\n" +
".dra-benefit-col{padding:0 12px}\n" +
".dra-benefit-col h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(24px,2.4vw,32px);line-height:1.15;color:#001B3D;margin:0 0 12px}\n" +
".dra-benefit-col p{color:#3a4759;font-size:14.5px;line-height:1.6;margin:0}\n" +
".dra-benefit-divider{width:1px;background:rgba(184,155,94,.4);align-self:stretch;justify-self:center;min-height:140px}\n" +
".dra-conv-sec{max-width:100%;margin:0;padding:0;background:transparent;overflow:visible}\n" +
".dra-conv-card{width:100%;max-width:100%;background:#FBF7EF;border:1px solid rgba(184,155,94,.5);border-radius:10px;padding:28px 32px;box-sizing:border-box;box-shadow:none}\n" +
".dra-conv-grid.dra-conv-two{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px}\n" +
".dra-conv-diy,.dra-conv-dfy{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}\n" +
".dra-conv-diy-title,.dra-conv-dfy-title{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(22px,2vw,30px);line-height:1.2;color:#001B3D;margin:0}\n" +
".dra-conv-diy-btn,.dra-conv-dfy-btn{display:inline-block;min-height:52px;padding:14px 28px;border-radius:8px;font-family:Raleway,Montserrat,sans-serif;font-weight:800;font-size:15px;text-decoration:none;box-sizing:border-box;transition:transform .15s ease,box-shadow .15s ease}\n" +
".dra-conv-diy-btn{background:#D6B783;color:#001B3D;border:1px solid #C7A65A}\n" +
".dra-conv-diy-btn:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(184,143,62,.3)}\n" +
".dra-conv-dfy-btn{background:#001B3D;color:#fff;border:1px solid #2E4A78}\n" +
".dra-conv-dfy-btn:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,27,61,.4)}\n" +
".dra-conv-or-wrap{position:relative;display:flex;align-items:center;justify-content:center;min-height:60px}\n" +
".dra-conv-or-badge{font-family:Raleway,sans-serif;font-weight:800;font-size:13px;letter-spacing:.1em;color:#A99369;padding:6px 0;background:transparent;border:0}\n" +
".dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{content:\"\";position:absolute;left:50%;width:1px;background:rgba(184,155,94,.5)}\n" +
".dra-conv-two .dra-conv-or-wrap::before{top:0;height:calc(50% - 20px)}\n" +
".dra-conv-two .dra-conv-or-wrap::after{bottom:0;height:calc(50% - 20px)}\n" +
"@media(max-width:900px){.dra-diy-cols{grid-template-columns:1fr;gap:22px}.dra-diy-sep{display:none}.dra-diy-col{padding:18px 0;border-top:1px solid rgba(184,155,94,.3)}.dra-diy-col:first-child{border-top:0;padding-top:0}.dra-diy-head{margin-bottom:30px}.dra-benefits-row{grid-template-columns:1fr;gap:20px}.dra-benefit-divider{display:none}.dra-benefit-col{padding:18px 0;border-top:1px solid rgba(184,155,94,.3)}.dra-benefit-col:first-child{border-top:0;padding-top:0}}\n" +
"@media(max-width:620px){.dra-diy-inner{padding:40px 18px}.dra-diy-rule{flex-basis:36px}.dra-conv-card{padding:22px 18px}.dra-conv-grid.dra-conv-two{grid-template-columns:1fr;gap:20px}.dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{display:none}.dra-conv-diy-btn,.dra-conv-dfy-btn{width:100%}}\n";

html = html.slice(0, tailStart) + newCss + html.slice(styleMainEnd);

const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// --- verify ---
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be);
const checks = {
  "top band present": blk.includes("dra-diy-top"),
  "bottom band present": blk.includes("dra-diy-bottom"),
  "how heading": blk.includes("How Our DIY Program Works"),
  "why heading": blk.includes("Why Choose DIY Credit Repair?"),
  "3 steps": (blk.match(/dra-diy-num/g) || []).length === 3,
  "learn/plan/action": blk.includes(">Learn<") && blk.includes(">Plan<") && blk.includes(">Take Action<"),
  "3 benefits": (blk.match(/dra-benefit-col/g) || []).length === 3,
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "OR badge": blk.includes("dra-conv-or-badge"),
  "no gauge": !blk.includes("dra-conv-gauge"),
  "no bg image": !blk.includes("10bfc2a8-31d0-4155"),
  "hero present": blk.includes("cr-client-hero"),
  "founder present": blk.includes("cr-founder"),
  "pathways present": blk.includes("credit-pathways"),
  "resource lib present": blk.includes("cr-client-band"),
  "closing present": blk.includes('id="closing"'),
  "no literal newline in block": !blk.includes("\n") || blk.includes("\\n"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK  " : "FAIL") + " " + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");