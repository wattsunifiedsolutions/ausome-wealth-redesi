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

// --- 1. Replace the DRA DIY CSS block (from marker to </style></main>) ---
const cssMarker = "/* === DRA DIY steps + Why Choose + offer (approved mock) === */";
const cssStart = html.indexOf(cssMarker);
if (cssStart === -1) throw new Error("DRA CSS marker not found");
const styleMainEnd = html.indexOf("</style></main>");
if (styleMainEnd === -1) throw new Error("style end not found");

// Scale from 1536px reference to ~1135px target: factor ~0.738.
// Use compact values (rounded) for spacing/heights.
const newCss =
"/* === DRA DIY steps + Why Choose + offer (approved mock) === */\n" +
".dra-diy-band{width:100%}\n" +
".dra-diy-top{background:#f7f2e8}\n" +
".dra-diy-bottom{background:#f4ecdf}\n" +
".dra-diy-inner{max-width:1320px;margin:0 auto;padding:32px 24px;box-sizing:border-box}\n" +
".dra-diy-head{display:flex;align-items:center;justify-content:center;gap:18px;margin:0 0 24px}\n" +
".dra-diy-rule{flex:0 0 56px;height:1px;background:rgba(184,155,94,.55)}\n" +
".dra-diy-title{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:clamp(24px,2.4vw,36px);line-height:1.05;color:#001B3D;margin:0;text-align:center}\n" +
".dra-diy-cols{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 22px}\n" +
".dra-diy-col{padding:0 8px}\n" +
".dra-diy-head-row{display:flex;align-items:center;gap:12px;margin:0 0 8px}\n" +
".dra-diy-num{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#E9CF9C,#D6B783 55%,#A99369);color:#001B3D;font-family:Raleway,sans-serif;font-weight:700;font-size:15px;box-shadow:0 3px 8px rgba(184,151,88,.4)}\n" +
".dra-diy-col h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(20px,1.9vw,27px);line-height:1.1;color:#001B3D;margin:0}\n" +
".dra-diy-col p{color:#3a4759;font-size:13.5px;line-height:1.55;margin:0}\n" +
".dra-diy-sep{width:1px;background:rgba(184,155,94,.4);align-self:stretch;justify-self:center;min-height:96px}\n" +
".dra-benefits-row{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 22px;margin:0 0 26px}\n" +
".dra-benefit-col{padding:0 10px}\n" +
".dra-benefit-col h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(18px,1.7vw,24px);line-height:1.15;color:#001B3D;margin:0 0 10px}\n" +
".dra-benefit-col p{color:#3a4759;font-size:13px;line-height:1.55;margin:0}\n" +
".dra-benefit-divider{width:1px;background:rgba(184,155,94,.4);align-self:stretch;justify-self:center;min-height:108px}\n" +
".dra-conv-sec{max-width:1000px;margin:16px auto 28px;padding:0;width:auto}\n" +
".dra-conv-card{width:100%;max-width:1000px;margin:0 auto;background:transparent;border:1px solid #ba9752;border-radius:10px;box-sizing:border-box;box-shadow:none}\n" +
".dra-conv-grid.dra-conv-two{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:18px;min-height:0;padding:18px 22px;box-sizing:border-box}\n" +
".dra-conv-diy,.dra-conv-dfy{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:0;margin:0;background:transparent;border:0;width:auto}\n" +
".dra-conv-diy-title,.dra-conv-dfy-title{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;font-size:clamp(19px,1.7vw,24px);line-height:1.2;color:#001B3D;margin:0;white-space:nowrap}\n" +
".dra-conv-diy-btn,.dra-conv-dfy-btn{display:inline-block;min-height:46px;padding:12px 26px;border-radius:8px;font-family:Raleway,Montserrat,sans-serif;font-weight:800;font-size:13.5px;text-decoration:none;box-sizing:border-box;transition:transform .15s ease,box-shadow .15s ease;width:auto;max-width:none}\n" +
".dra-conv-diy-btn{background:#D6B783;color:#001B3D;border:1px solid #C7A65A}\n" +
".dra-conv-diy-btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(184,143,62,.3)}\n" +
".dra-conv-dfy-btn{background:#001B3D;color:#fff;border:1px solid #D6B783}\n" +
".dra-conv-dfy-btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(0,27,61,.4)}\n" +
".dra-conv-or-wrap{position:relative;display:flex;align-items:center;justify-content:center;min-height:40px;padding:0 4px}\n" +
".dra-conv-or-badge{font-family:Raleway,sans-serif;font-weight:800;font-size:11px;letter-spacing:.1em;color:#A99369;padding:0;background:transparent;border:0}\n" +
".dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{content:\"\";position:absolute;left:50%;width:1px;background:rgba(186,151,82,.55);transform:translateX(-50%)}\n" +
".dra-conv-two .dra-conv-or-wrap::before{top:0;height:calc(50% - 14px)}\n" +
".dra-conv-two .dra-conv-or-wrap::after{bottom:0;height:calc(50% - 14px)}\n" +
"@media(max-width:900px){.dra-diy-cols{grid-template-columns:1fr;gap:18px}.dra-diy-sep{display:none}.dra-diy-col{padding:14px 0;border-top:1px solid rgba(184,155,94,.3)}.dra-diy-col:first-child{border-top:0;padding-top:0}.dra-diy-head{margin-bottom:20px}.dra-benefits-row{grid-template-columns:1fr;gap:18px}.dra-benefit-divider{display:none}.dra-benefit-col{padding:14px 0;border-top:1px solid rgba(184,155,94,.3)}.dra-benefit-col:first-child{border-top:0;padding-top:0}.dra-conv-sec{margin:14px auto 22px}}\n" +
"@media(max-width:620px){.dra-diy-inner{padding:24px 18px}.dra-diy-rule{flex-basis:32px}.dra-conv-sec{margin:12px auto 18px}.dra-conv-card{padding:0}.dra-conv-grid.dra-conv-two{grid-template-columns:1fr;gap:16px;padding:16px 14px}.dra-conv-two .dra-conv-or-wrap::before,.dra-conv-two .dra-conv-or-wrap::after{display:none}.dra-conv-diy-btn,.dra-conv-dfy-btn{width:100%}}\n";

html = html.slice(0, cssStart) + newCss + html.slice(styleMainEnd);

// --- 2. Replace step descriptions (and benefit descriptions) and strip arrows ---
const oldSteps = '<div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">1</span><h3>Learn</h3></div><p>Get easy-to-follow guides, worksheets, and practical tips.</p></div><div class="dra-diy-sep" aria-hidden="true"></div><div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">2</span><h3>Plan</h3></div><p>Create a personalized plan that fits your goals.</p></div><div class="dra-diy-sep" aria-hidden="true"></div><div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">3</span><h3>Take Action</h3></div><p>Put your plan into action with the tools in your kit.</p></div>';
const newSteps = '<div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">1</span><h3>Learn</h3></div><p>Get the tools and knowledge to understand your credit.</p></div><div class="dra-diy-sep" aria-hidden="true"></div><div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">2</span><h3>Plan</h3></div><p>Create a personalized credit repair plan that fits your goals.</p></div><div class="dra-diy-sep" aria-hidden="true"></div><div class="dra-diy-col"><div class="dra-diy-head-row"><span class="dra-diy-num" aria-hidden="true">3</span><h3>Take Action</h3></div><p>Use proven steps to dispute, update, and improve your credit.</p></div>';
if (!html.includes(oldSteps)) throw new Error("old steps block not found");
html = html.replace(oldSteps, newSteps);

const oldBenefits = '<div class="dra-benefit-col"><h3>Keep More of Your Money</h3><p>Credit repair agencies charge high monthly fees. The DIY Kit is $77/month &mdash; you get the templates, guidance, and support to handle it yourself, without paying agency prices.</p></div><div class="dra-benefit-divider" aria-hidden="true"></div><div class="dra-benefit-col"><h3>Learn It, Own It</h3><p>You review your own reports, prepare your own disputes, and understand every step &mdash; so you&rsquo;re in control of your credit, not waiting on someone else to handle it.</p></div><div class="dra-benefit-divider" aria-hidden="true"></div><div class="dra-benefit-col"><h3>A Clear Path, Step by Step</h3><p>Follow a guided process: review your 3-bureau reports, identify potential inaccuracies, and prepare dispute letters &mdash; with templates and support at each step.</p></div>';
const newBenefits = '<div class="dra-benefit-col"><h3>Keep More of Your Money</h3><p>A cost-effective way to repair your credit without high service fees.</p></div><div class="dra-benefit-divider" aria-hidden="true"></div><div class="dra-benefit-col"><h3>Learn It, Own It</h3><p>Gain the knowledge and confidence to manage your credit for the long term.</p></div><div class="dra-benefit-divider" aria-hidden="true"></div><div class="dra-benefit-col"><h3>A Clear Path, Step by Step</h3><p>A simple, guided process that shows you exactly what to do next.</p></div>';
if (!html.includes(oldBenefits)) throw new Error("old benefits block not found");
html = html.replace(oldBenefits, newBenefits);

// --- 3. Strip the &rarr; arrows from the two offer buttons ---
html = html.replace(/>Get Started Now &rarr;</g, ">Get Started Now<");
html = html.replace(/>I Will Pay More To Have It Done For Me &rarr;</g, ">I Will Pay More To Have It Done For Me<");

const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(he);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// --- verify ---
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be2 = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be2);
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
  "no arrow on diy btn": !blk.includes("Get Started Now &rarr;"),
  "no arrow on dfy btn": !blk.includes("I Will Pay More To Have It Done For Me &rarr;"),
  "no gauge": !blk.includes("dra-conv-gauge"),
  "hero present": blk.includes("cr-client-hero"),
  "founder present": blk.includes("cr-founder"),
  "pathways present": blk.includes("credit-pathways"),
  "resource lib present": blk.includes("cr-client-band"),
  "closing present": blk.includes('id="closing"'),
  "single gold outline": blk.includes("#ba9752"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK  " : "FAIL") + " " + k);
  if (!v) ok = false;
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");