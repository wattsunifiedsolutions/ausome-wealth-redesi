import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

const htmlKey = "html: '";
const hki = block.indexOf(htmlKey);
if (hki === -1) throw new Error("html start not found");
const hvs = hki + htmlKey.length;
const hem = block.lastIndexOf("'</main>");
if (hem === -1) throw new Error("html end marker not found");
const he = hem + hem.length; // wrong; fix
const he2 = block.lastIndexOf("'</main>") + "</main>'".length;
const raw = block.slice(hvs, he2);

function decode(l) {
  let b = l.slice(0, -1); // drop closing quote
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

let html = decode(raw);

// Find the credit-pathways SECTION markup (after </style>)
const styleEnd = html.indexOf("</style>");
const body = html.slice(styleEnd + 8);
const cpStart = body.indexOf('<section id="credit-pathways"');
if (cpStart === -1) throw new Error("credit-pathways section not found in body");
const cpEnd = body.indexOf("</section>", cpStart);
const sectionMarkup = body.slice(cpStart, cpEnd + "</section>".length);
console.log("=== current credit-pathways markup ===");
console.log(sectionMarkup);
console.log("=== end ===");

// find the tag in CSS
const TAG = "/* navy-strip-pathways */";
const tagIdx = html.indexOf(TAG);
console.log("tag in html:", tagIdx);