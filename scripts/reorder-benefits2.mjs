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
const htmlKeyIdx = block.indexOf(htmlKey);
const htmlValStart = htmlKeyIdx + htmlKey.length;
if (block[htmlValStart] !== "'") throw new Error("html value not single-quoted");
const htmlEndMarker = "</main>'";
const htmlEndIdx = block.lastIndexOf(htmlEndMarker);
if (htmlEndIdx === -1) throw new Error("html end marker not found");
const htmlEnd = htmlEndIdx + htmlEndMarker.length;
const rawLiteral = block.slice(htmlValStart, htmlEnd); // includes quotes

function decode(literal) {
  let b = literal.slice(1, -1);
  b = b.replace(/\\'/g, "\u0001SQ\u0001");
  b = b.replace(/\\\\/g, "\u0000BS\u0000");
  b = b.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
  b = b.replace(/\u0000BS\u0000/g, "\\");
  b = b.replace(/\u0001SQ\u0001/g, "'");
  return b;
}
function encode(html) {
  let b = html;
  b = b.replace(/\\/g, "\\\\");
  b = b.replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return "'" + b + "'";
}

let html = decode(rawLiteral);

// --- Helper to find the end of a balanced <section>/<div> block starting at idx ---
function endOf(html, idx) {
  const open = html.startsWith("<section", idx) ? "<section" : html.startsWith("<div", idx) ? "<div" : null;
  if (!open) return -1;
  const closeSect = "</section>";
  const closeDiv = "</div>";
  let depth = 1, i = idx + 1;
  for (; i < html.length - 10; i++) {
    if (html.startsWith("<section", i) || html.startsWith("<div", i)) depth++;
    else if (html.startsWith(closeSect, i) || html.startsWith(closeDiv, i)) {
      depth--;
      if (depth === 0) return i + (html.startsWith(closeSect, i) ? 10 : 6);
    }
  }
  return -1;
}

// --- Locate all section blocks by scanning markup (after first </style>) ---
const styleClose = html.lastIndexOf("</style>");
if (styleClose === -1) throw new Error("no </style>");
// The markup begins right after the first </style> in the html (there may be
// multiple style blocks; the last </style> is the end of all CSS). Markup is
// everything from the first non-CSS tag to the end. Easier: find the first
// <div class="cr-page"> and work from there.
const pageStart = html.indexOf('<div class="cr-page">');
if (pageStart === -1) throw new Error("cr-page wrapper not found");
const markup = html.slice(pageStart);

// Collect distinct top-level sections by scanning for <section ...> and <div ... cr-page>
const tops = [];
{
  // cr-page wrapper is the outer container; its direct children are sections.
  // Walk from pageStart, tracking depth=1 inside cr-page.
  let i = pageStart;
  let depth = 0;
  while (i < html.length) {
    if (html.startsWith("<div", i) || html.startsWith("<section", i)) {
      depth++;
      if (depth === 1 && html.startsWith("<section", i)) {
        tops.push({ start: i, kind: "section" });
      }
      i += 1;
      continue;
    }
    if (html.startsWith("</div>", i) || html.startsWith("</section>", i)) {
      depth--;
      i += 1;
      continue;
    }
    i += 1;
  }
}

// For each top-level section, record its start and its end.
const sections = tops.map((t) => {
  const e = endOf(html, t.start);
  return { start: t.start, end: e, tag: html.slice(t.start, t.start + 80) };
});

// Print what we found for diagnosis.
console.log("top-level sections found:", sections.length);
for (const sec of sections) {
  const cls = sec.tag.match(/class="([^"]*)"/)?.[1] ?? "?";
  console.log(`  @${sec.start}-${sec.end} [${cls}]`);
}

// Identify the canonical blocks by their class signature.
const findSec = (needle) => sections.find((sec) => sec.tag.includes(`class="${needle}`) || sec.tag.includes(` ${needle}"`) || sec.tag.includes(` ${needle} `) || sec.tag.includes(`="${needle}"`));

// hero
const hero = sections.find((sec) => sec.tag.includes("cr-client-hero"));
const pathways = sections.find((sec) => sec.tag.includes("cr-options"));
const founders = sections.filter((sec) => sec.tag.includes("cr-founder"));
const diyEasy = sections.find((sec) => sec.tag.includes("diy-easy-section"));
const whyChoose = sections.find((sec) => sec.tag.includes("dra-why-section") || (sec.tag.includes("band-white") && sec.tag.includes("approach")));
const convDiv = { start: html.indexOf('<div class="dra-conv-sec">', pageStart) };
convDiv.end = endOf(html, convDiv.start);
const resource = sections.find((sec) => sec.tag.includes("cr-client-band") && !sec.tag.includes("cr-client-finale"));
const closing = sections.find((sec) => sec.tag.includes("cr-client-finale") || sec.tag.includes('id="closing"'));

console.log("\nidentified:");
console.log("hero:", hero?.start);
console.log("pathways:", pathways?.start);
console.log("founders:", founders.map((f) => f.start));
console.log("diyEasy:", diyEasy?.start);
console.log("whyChoose:", whyChoose?.start);
console.log("conv:", convDiv.start);
console.log("resource:", resource?.start);
console.log("closing:", closing?.start);

if (!hero || !pathways || !diyEasy || !whyChoose || convDiv.start === -1 || !resource || !closing) {
  throw new Error("could not identify all sections");
}

// Extract exact existing benefit copy from the whyChoose section.
const whyHtml = html.slice(whyChoose.start, whyChoose.end);
function extractItems(src) {
  const re = /<div class="approach-item"><span class="approach-check">&#10003;<\/span><div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div><\/div>/g;
  const items = [];
  let m;
  while ((m = re.exec(src)) !== null) items.push({ title: m[1], desc: m[2] });
  return items;
}
const items = extractItems(whyHtml);
console.log("\nbenefit items extracted:", items.length);
if (items.length !== 3) console.log("WARNING: expected 3 benefit items, got", items.length);

// Build the new compact Why-Choose section (3-col text row, gold dividers, no illustration).
const newWhy =
`<section class="band-white dra-why-section"><div class="wrap"><div class="eyebrow">Our Approach</div><h2>Why Choose DIY Credit Repair?</h2><div class="dra-benefits-row">` +
(items.length
  ? items.map((it, i) => {
      const divider = i > 0 ? '<div class="dra-benefit-divider" aria-hidden="true"></div>' : "";
      return `${divider}<div class="dra-benefit-col"><h3>${it.title}</h3><p>${it.desc}</p></div>`;
    }).join("")
  : "") +
`</div></div></section>`;

// Build the replacement CSS for the why-section (replace the old approach-split CSS chunk).
const newCss =
`\n/* Why Choose DIY — 3-column text row, thin gold dividers (no illustration) */\n` +
`.dra-why-section .wrap{max-width:1100px;text-align:center}\n` +
`.dra-why-section .eyebrow{color:#A99369;letter-spacing:.14em;text-transform:uppercase;font-size:12px;margin-bottom:6px}\n` +
`.dra-why-section h2{font-family:'Noto Serif Display',Georgia,serif;color:#001B3D;font-size:clamp(26px,3vw,36px);line-height:1.12;margin:0 0 18px}\n` +
`.dra-benefits-row{display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;align-items:start;gap:0 24px}\n` +
`.dra-benefit-col{text-align:left;padding:4px 8px}\n` +
`.dra-benefit-col h3{font-family:'Noto Serif Display',Georgia,serif;color:#001B3D;font-size:19px;margin:0 0 8px;line-height:1.2}\n` +
`.dra-benefit-col p{color:#3a4759;font-size:14.5px;line-height:1.6;margin:0}\n` +
`.dra-benefit-divider{width:1px;height:100%;min-height:96px;background:rgba(184,155,94,.35);align-self:stretch;justify-self:center}\n` +
`@media (max-width:760px){.dra-benefits-row{grid-template-columns:1fr;gap:14px}.dra-benefit-divider{display:none}.dra-benefit-col{text-align:center;padding:10px 0;border-top:1px solid rgba(184,155,94,.25)}.dra-benefit-col:first-child{border-top:0}}\n`;

// --- Reassemble markup in the approved order:
// hero, pathways, ONE cr-founder, diy-easy (DIY steps), newWhy (benefits), conv, resource, closing
const founder = founders[0]; // keep only the first (drop any duplicate)
const parts = [
  html.slice(hero.start, hero.end),
  html.slice(pathways.start, pathways.end),
  html.slice(founder.start, founder.end),
  html.slice(diyEasy.start, diyEasy.end),
  newWhy,
  html.slice(convDiv.start, convDiv.end),
  html.slice(resource.start, resource.end),
  html.slice(closing.start, closing.end),
];
const newMarkup = '<div class="cr-page">\n' + parts.join("\n\n") + "\n</div>";

// Rebuild the full html: everything before cr-page + newMarkup + closing </main>
const beforePage = html.slice(0, pageStart);
const afterPage = "</main>";
let newHtml = beforePage + newMarkup + afterPage;

// Inject the new CSS before the final </style>.
const finalStyle = newHtml.lastIndexOf("</style>");
if (finalStyle === -1) throw new Error("no </style> in assembled html");
newHtml = newHtml.slice(0, finalStyle) + newCss + newHtml.slice(finalStyle);

// Re-encode.
const newLiteral = encode(newHtml);
const newBlock = block.slice(0, htmlValStart) + newLiteral + block.slice(htmlEnd);
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

// --- Verify ---
const out = readFileSync(file, "utf8");
const bs = out.indexOf(key);
const be2 = out.indexOf("\n  },", bs);
const blk2 = out.slice(bs, be2);
const checks = {
  "hero first": blk2.indexOf("cr-client-hero") < blk2.indexOf("cr-options"),
  "pathways before founder": blk2.indexOf("cr-options") < blk2.indexOf("cr-founder"),
  "founder before diy-easy": blk2.indexOf("cr-founder") < blk2.indexOf("diy-easy-section"),
  "diy-easy before why-section": blk2.indexOf("diy-easy-section") < blk2.indexOf("dra-why-section"),
  "why-section before conv": blk2.indexOf("dra-why-section") < blk2.indexOf("dra-conv-sec"),
  "conv before resource": blk2.indexOf("dra-conv-sec") < blk2.indexOf("Resource Library"),
  "3 benefit cols": (blk2.match(/dra-benefit-col/g) || []).length >= 3,
  "2 gold dividers": (blk2.match(/dra-benefit-divider/g) || []).length >= 2,
  "no approach-check": !blk2.includes("approach-check"),
  "no approach-feature img": !blk2.includes("our-approach-feature.webp"),
  "exactly 1 cr-founder": (blk2.match(/<section class=\\"cr-founder\\"/g) || []).length === 1,
  "exactly 1 diy-easy": (blk2.match(/<section class=\\"diy-easy-section\\"/g) || []).length === 1,
  "hero present": blk2.includes("cr-client-hero"),
  "pathways present": blk2.includes("credit-pathways"),
  "diy link": blk2.includes('href=\\"/credit-repair.html\\"'),
  "dfy link": blk2.includes('href=\\"/full-service-credit-repair.html\\"'),
  "$77/Mo": blk2.includes("$77/Mo"),
  "OR badge": blk2.includes("dra-conv-or-badge"),
  "resource lib": blk2.includes("Resource Library"),
  "closing": blk2.includes('id=\\"closing\\"'),
};
let ok2 = true;
for (const [k2, v2] of Object.entries(checks)) {
  console.log((v2 ? "OK   " : "FAIL ") + k2);
  if (!v2) ok2 = false;
}
console.log(ok2 ? "\nALL CHECKS PASSED" : "\nSOME CHECKS FAILED");