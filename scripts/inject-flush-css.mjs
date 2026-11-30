import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let cur = readFileSync(file, "utf8");
const key = '"credit-resources": {';
const cStart = cur.indexOf(key);
const cEnd = cur.indexOf("\n  },", cStart);
const block = cur.slice(cStart, cEnd);

// Find the last </style></main> within the block
const marker = "</style></main>";
const mi = block.lastIndexOf(marker);
if (mi === -1) throw new Error("marker not found in block");

// If a previous navy-strip-pathways tag exists, replace that region; else insert before marker
const TAG = "/* navy-strip-pathways */";
const tagIdx = block.indexOf(TAG);
let css =
  TAG +
  "#main.credit-services #credit-pathways{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;background:var(--client-navy)!important;border:0!important;overflow:hidden}" +
  "#main.credit-services #credit-pathways .cr-shell{max-width:none!important;padding:0!important;margin:0!important;width:100%!important}" +
  "#main.credit-services #credit-pathways .cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important}" +
  "#main.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:0;padding:0;width:100%;border:0;border-radius:0;box-shadow:none;background:var(--client-navy)}" +
  "#main.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;min-height:70px;padding:12px 22px;background:transparent;border:0;border-radius:0;box-shadow:none;color:#fff}" +
  "#main.credit-services #credit-pathways .cr-strip-item + .cr-strip-item{border-left:1px solid rgba(214,183,131,.45)}" +
  "#main.credit-services #credit-pathways .cr-strip-item:hover,#main.credit-services #credit-pathways .cr-strip-item:focus-visible{background:rgba(255,255,255,.06)}" +
  "#main.credit-services #credit-pathways .cr-icon{width:28px;height:28px;flex:0 0 28px}" +
  "#main.credit-services #credit-pathways .cr-icon svg{width:100%;height:100%}" +
  "#main.credit-services #credit-pathways .cr-strip-text{display:flex;flex-direction:column;align-items:flex-start}" +
  "#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:15px;line-height:1.2;font-weight:700;color:#fff;text-align:left;white-space:normal}" +
  "#main.credit-services #credit-pathways .cr-strip-text > small{display:none}" +
  "#main.credit-services #credit-pathways .cr-icon-bg{display:none}" +
  "@media(max-width:760px){" +
  "#main.credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,1fr)}" +
  "#main.credit-services #credit-pathways .cr-strip-item{min-height:64px;padding:12px 16px;gap:10px;border:0!important}" +
  "#main.credit-services #credit-pathways .cr-strip-item:nth-child(odd){border-right:1px solid rgba(214,183,131,.45)!important}" +
  "#main.credit-services #credit-pathways .cr-strip-item:nth-child(n+3){border-top:1px solid rgba(214,183,131,.45)!important}" +
  "#main.credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}" +
  "#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:14px}" +
  "}";

let newBlock;
if (tagIdx !== -1) {
  // find the end of the existing tag block: it runs to the marker (</style></main>)
  // existing tag content is between tagIdx and mi
  newBlock = block.slice(0, tagIdx) + css + block.slice(mi);
} else {
  newBlock = block.slice(0, mi) + css + block.slice(mi);
}

cur = cur.slice(0, cStart) + newBlock + cur.slice(cEnd);
writeFileSync(file, cur, "utf8");

// verify
const out = readFileSync(file, "utf8");
const oStart = out.indexOf(key);
const oEnd = out.indexOf("\n  },", oStart);
const oblk = out.slice(oStart, oEnd);
const checks = {
  "edge-to-edge section": oblk.includes("#credit-pathways{margin:0!important;padding:0!important;width:100%!important"),
  "title/intro hidden": oblk.includes(".cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important"),
  "shell edge-to-edge": oblk.includes(".cr-shell{max-width:none!important;padding:0!important"),
  "original hrefs": oblk.includes("cro-8784") && oblk.includes("/credit-repair.html") && oblk.includes("/book-an-appointment.html"),
  "4 strip items": (oblk.match(/cr-strip-item/g) || []).length >= 4,
  "gold gradient icons": oblk.includes("linearGradient") && oblk.includes("#D6B783"),
  "70px desktop": oblk.includes("min-height:70px"),
  "mobile 2x2": oblk.includes("grid-template-columns:repeat(2,1fr)"),
  "founder intact": oblk.includes("cr-founder"),
  "offer intact": oblk.includes("dra-conv-sec"),
  "hero intact": oblk.includes("cr-hero"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");