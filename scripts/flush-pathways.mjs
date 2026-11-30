import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

// The html value is single-quoted. The LAST occurrence of '</main>' closes it.
// Find html: ' then the closing '</main>' later in block.
const htmlKey = "html: '";
const hki = block.indexOf(htmlKey);
if (hki === -1) throw new Error("html start not found");
const hvs = hki + htmlKey.length; // index right after the opening quote

// The block ends with the property value followed by a comma. Find closing '</main>'
// by searching from end.
const closeSub = "</main>'";
const hem = block.lastIndexOf(closeSub);
if (hem === -1) throw new Error("html end marker not found");
// raw content between quotes (exclusive of both quotes)
const rawContent = block.slice(hvs, hem + closeSub.length); // includes closing quote
// decode: strip closing quote, process escapes
function decode(l) {
  let b = l.slice(0, -1); // drop closing '
  b = b.replace(/\\\\/g, "\u0000").replace(/\\'/g, "\u0001");
  b = b.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
  b = b.replace(/\u0000/g, "\\").replace(/\u0001/g, "'");
  return b;
}
function encode(h) {
  let b = h;
  b = b.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return "'" + b + "'";
}

let html = decode(rawContent);

// Find the credit-pathways section markup (after </style>)
const styleEnd = html.indexOf("</style>");
const body = html.slice(styleEnd + 8);
const cpStart = body.indexOf('id="credit-pathways"');
if (cpStart === -1) throw new Error("credit-pathways not found");
const secStart = body.lastIndexOf("<section", cpStart);
const secEnd = body.indexOf("</section>", cpStart);
const oldMarkup = body.slice(secStart, secEnd + "</section>".length);
console.log("=== OLD MARKUP (len " + oldMarkup.length + ") ===");
console.log(oldMarkup.slice(0, 600));
console.log("...");

// Find the navy-strip-pathways CSS tag
const TAG = "/* navy-strip-pathways */";
const tagIdx = html.indexOf(TAG);
if (tagIdx === -1) throw new Error("navy-strip-pathways tag not found");
const tagStyleEnd = html.indexOf("</style>", tagIdx);
const oldCss = html.slice(tagIdx, tagStyleEnd);
console.log("=== OLD CSS (len " + oldCss.length + ") ===");
console.log(oldCss.slice(0, 400));
console.log("...");

// We do NOT change the markup (preserve icons + hrefs). Only change CSS:
// hide the centered title/intro, make the section + shell edge-to-edge with 0 padding.
const newCss = `/* navy-strip-pathways */
#main.credit-services #credit-pathways{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;background:var(--client-navy)!important;border:0!important;overflow:hidden}
#main.credit-services #credit-pathways .cr-shell{max-width:none!important;padding:0!important;margin:0!important;width:100%!important}
#main.credit-services #credit-pathways .cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important}
#main.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:0;padding:0;width:100%;border:0;border-radius:0;box-shadow:none;background:var(--client-navy)}
#main.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;min-height:70px;padding:12px 22px;background:transparent;border:0;border-radius:0;box-shadow:none;color:#fff}
#main.credit-services #credit-pathways .cr-strip-item + .cr-strip-item{border-left:1px solid rgba(214,183,131,.45)}
#main.credit-services #credit-pathways .cr-strip-item:hover,#main.credit-services #credit-pathways .cr-strip-item:focus-visible{background:rgba(255,255,255,.06)}
#main.credit-services #credit-pathways .cr-icon{width:28px;height:28px;flex:0 0 28px}
#main.credit-services #credit-pathways .cr-icon svg{width:100%;height:100%}
#main.credit-services #credit-pathways .cr-strip-text{display:flex;flex-direction:column;align-items:flex-start}
#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:15px;line-height:1.2;font-weight:700;color:#fff;text-align:left;white-space:normal}
#main.credit-services #credit-pathways .cr-strip-text > small{display:none}
#main.credit-services #credit-pathways .cr-icon-bg{display:none}
@media(max-width:760px){
#main.credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,1fr)}
#main.credit-services #credit-pathways .cr-strip-item{min-height:64px;padding:12px 16px;gap:10px;border:0!important}
#main.credit-services #credit-pathways .cr-strip-item:nth-child(odd){border-right:1px solid rgba(214,183,131,.45)!important}
#main.credit-services #credit-pathways .cr-strip-item:nth-child(n+3){border-top:1px solid rgba(214,183,131,.45)!important}
#main.credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}
#main.credit-services #credit-pathways .cr-strip-text > strong{font-size:14px}
}`;

html = html.slice(0, tagIdx) + newCss + html.slice(tagStyleEnd);

// Re-encode and write back
const newLiteral = encode(html);
const newBlock = block.slice(0, hvs) + newLiteral + block.slice(hem + closeSub.length);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// verify
const out = readFileSync(file, "utf8");
const oStart = out.indexOf(key);
const oEnd = out.indexOf("\n  },", oStart);
const oblk = out.slice(oStart, oEnd);
const checks = {
  "edge-to-edge section": oblk.includes("#credit-pathways{margin:0!important;padding:0!important;width:100%!important"),
  "title/intro hidden": oblk.includes(".cr-client-title,#main.credit-services #credit-pathways .cr-client-intro{display:none!important"),
  "shell edge-to-edge": oblk.includes(".cr-shell{max-width:none!important;padding:0!important"),
  "original 4 hrefs preserved": oblk.includes("cro-8784") && oblk.includes("/credit-repair.html") && oblk.includes("/book-an-appointment.html"),
  "4 strip items": (oblk.match(/cr-strip-item/g) || []).length >= 4,
  "70px desktop": oblk.includes("min-height:70px"),
  "mobile 2x2": oblk.includes("grid-template-columns:repeat(2,1fr)"),
  "founder intact": oblk.includes("cr-founder"),
  "offer intact": oblk.includes("dra-conv-sec"),
  "hero intact": oblk.includes("cr-hero"),
  "tag present": oblk.includes("navy-strip-pathways"),
};
let ok = true;
for (const [k2, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k2); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");