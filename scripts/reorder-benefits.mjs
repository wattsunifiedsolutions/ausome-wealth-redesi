import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

// The html value starts after the first </style> inside the block.
const htmlKey = 'html: ';
const htmlKeyIdx = block.indexOf(htmlKey);
const htmlValStart = htmlKeyIdx + htmlKey.length;
// value is single-quoted string: starts with ' ends with '
if (block[htmlValStart] !== "'") throw new Error("html value not single-quoted");
// find the closing quote: the string ends with '</main>' followed by '
const htmlEndMarker = "</main>'";
const htmlEndIdx = block.lastIndexOf(htmlEndMarker);
if (htmlEndIdx === -1) throw new Error("html end marker not found");
const htmlEnd = htmlEndIdx + htmlEndMarker.length; // position after closing quote
const rawHtmlLiteral = block.slice(htmlValStart, htmlEnd); // includes opening and closing quote

// Decode the JS string literal to actual HTML.
// It's a single-quoted string with \\n and \\' and \\\ etc.
function decodeJsSingleQuoted(literal) {
  // strip surrounding quotes
  let body = literal.slice(1, -1);
  // unescape in safe order
  body = body.replace(/\\\\/g, "\u0000ESC\u0000"); // protect backslash
  body = body.replace(/\\'/g, "'");
  body = body.replace(/\\n/g, "\n");
  body = body.replace(/\\t/g, "\t");
  body = body.replace(/\\r/g, "\r");
  body = body.replace(/\u0000ESC\u0000/g, "\\");
  return body;
}
function encodeJsSingleQuoted(html) {
  let body = html;
  body = body.replace(/\\/g, "\\\\");
  body = body.replace(/'/g, "\\'");
  // keep newlines as \n escapes to keep the TS source on one line
  body = body.replace(/\n/g, "\\n");
  body = body.replace(/\r/g, "\\r");
  body = body.replace(/\t/g, "\\t");
  return "'" + body + "'";
}

const html = decodeJsSingleQuoted(rawHtmlLiteral);

// Locate sections by stable markers.
const founderStart = html.indexOf('<section class="cr-founder"');
const approachStart = html.indexOf('<section class="band-white">');
const diyEasyStart = html.indexOf('<section class="diy-easy-section">');
const convStart = html.indexOf('<div class="dra-conv-sec">');
if (founderStart === -1 || approachStart === -1 || diyEasyStart === -1 || convStart === -1) {
  throw new Error("section markers not found");
}

// End of each section = start of next section (they are separated by \n).
const founderEnd = approachStart;       // founder .. approach
const approachEnd = diyEasyStart;       // approach .. diy-easy
const diyEasyEnd = convStart;           // diy-easy .. conv

const beforeApproach = html.slice(0, founderEnd);       // hero + pathways (founder not yet)
const founderSection = html.slice(founderStart, founderEnd); // founder complete
const approachSection = html.slice(approachStart, approachEnd); // old Why-Choose block
const diyEasySection = html.slice(diyEasyStart, diyEasyEnd);   // How Our DIY Program Works
const afterConv = html.slice(convStart);                // conv + resource + closing

// --- Extract the three benefit items' exact copy from the old approach section ---
const approachHtml = approachSection;
function extractItems(src) {
  const re = /<div class="approach-item"><span class="approach-check">&#10003;<\/span><div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div><\/div>/g;
  const items = [];
  let m;
  while ((m = re.exec(src)) !== null) {
    items.push({ title: m[1], desc: m[2] });
  }
  return items;
}
const items = extractItems(approachHtml);
if (items.length !== 3) throw new Error("expected 3 benefit items, got " + items.length);

// --- Build new Why-Choose section: 3-column text row, thin gold dividers, no illustration ---
const newApproachSection =
`<section class="band-white dra-why-section"><div class="wrap"><div class="eyebrow">Our Approach</div><h2>Why Choose DIY Credit Repair?</h2><div class="dra-benefits-row">` +
items.map((it, i) => {
  const divider = i > 0 ? '<div class="dra-benefit-divider" aria-hidden="true"></div>' : '';
  return `${divider}<div class="dra-benefit-col"><h3>${it.title}</h3><p>${it.desc}</p></div>`;
}).join("") +
`</div></div></section>`;

const newCss =
`\n/* Why Choose DIY — 3-column text row, thin gold dividers */\n` +
`.dra-why-section .wrap{max-width:1100px;text-align:center}\n` +
`.dra-why-section .eyebrow{color:#A99369;letter-spacing:.14em;text-transform:uppercase;font-size:12px;margin-bottom:6px}\n` +
`.dra-why-section h2{font-family:'Noto Serif Display',Georgia,serif;color:#001B3D;font-size:clamp(26px,3vw,36px);line-height:1.12;margin:0 0 18px}\n` +
`.dra-benefits-row{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 24px}\n` +
`.dra-benefit-col{text-align:left;padding:4px 8px}\n` +
`.dra-benefit-col h3{font-family:'Noto Serif Display',Georgia,serif;color:#001B3D;font-size:19px;margin:0 0 8px;line-height:1.2}\n` +
`.dra-benefit-col p{color:#3a4759;font-size:14.5px;line-height:1.6;margin:0}\n` +
`.dra-benefit-divider{width:1px;height:100%;min-height:96px;background:rgba(184,155,94,.35);align-self:stretch;justify-self:center}\n` +
`@media (max-width:760px){.dra-benefits-row{grid-template-columns:1fr;gap:14px}.dra-benefit-divider{display:none}.dra-benefit-col{text-align:center;padding:10px 0;border-top:1px solid rgba(184,155,94,.25)}.dra-benefit-col:first-child{border-top:0}}\n`;

// --- Reassemble: hero + pathways + founder + DIY steps + new Why-Choose + conv + resource + closing ---
let newHtml = beforeApproach + founderSection + diyEasySection + newApproachSection + afterConv;

// Inject the new CSS right before the final </style> in the assembled HTML.
const finalStyleClose = newHtml.lastIndexOf("</style>");
if (finalStyleClose === -1) throw new Error("no </style> in assembled html");
newHtml = newHtml.slice(0, finalStyleClose) + newCss + newHtml.slice(finalStyleClose);

// Re-encode as a single-quoted JS string literal (no literal newlines in TS source).
const newLiteral = encodeJsSingleQuoted(newHtml);

// Replace the html value in the TS block.
const newBlock = block.slice(0, htmlValStart) + newLiteral + block.slice(htmlEnd);

s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// --- Verify ---
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be = out.indexOf("\n  },", bs);
const blk = out.slice(bs, be);
const checks = {
  "diy-easy before why-section":
    blk.indexOf("diy-easy-section") < blk.indexOf("dra-why-section"),
  "why-section before conv":
    blk.indexOf("dra-why-section") < blk.indexOf("dra-conv-sec"),
  "conv before resource":
    blk.indexOf("dra-conv-sec") < blk.indexOf("dra-resource-title"),
  "3 benefit cols": (blk.match(/dra-benefit-col/g) || []).length >= 3,
  "gold dividers": blk.includes("dra-benefit-divider"),
  "no approach-check": !blk.includes("approach-check"),
  "no approach-feature img": !blk.includes("our-approach-feature.webp"),
  "hero present": blk.includes("cr-client-hero"),
  "founder present": blk.includes("cr-founder"),
  "pathways present": blk.includes("credit-pathways"),
  "diy link": blk.includes('href="/credit-repair.html"'),
  "dfy link": blk.includes('href="/full-service-credit-repair.html"'),
  "$77/Mo": blk.includes("$77/Mo"),
  "OR badge": blk.includes("dra-conv-or-badge"),
  "resource lib": blk.includes("Resource Library"),
  "literal newline in block": blk.includes("\n") && !blk.includes("\\n"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? "OK  " : "FAIL") + " " + k);
  if (!v) ok = false;
}
console.log("literal-newlines-in-ts?:", out.slice(bs, be).includes("\n") ? "YES (bad)" : "no");
console.log(ok ? "ALL OK" : "SOME FAILED");