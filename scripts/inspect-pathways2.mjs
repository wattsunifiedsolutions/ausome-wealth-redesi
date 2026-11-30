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
// closing marker: '</main>',
const closeMark = "'</main>',";
const hem = block.lastIndexOf(closeMark);
if (hem === -1) throw new Error("html end marker not found");
const raw = block.slice(hvs, hem + 1); // include closing quote

function decode(l) {
  let b = l.slice(1, -1); // strip outer quotes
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

const styleEnd = html.indexOf("</style>");
const body = html.slice(styleEnd + 8);
const cpStart = body.indexOf('<section id="credit-pathways"');
if (cpStart === -1) throw new Error("credit-pathways section not found");
const cpEnd = body.indexOf("</section>", cpStart);
const sectionMarkup = body.slice(cpStart, cpEnd + "</section>".length);
console.log("=== current credit-pathways markup ===");
console.log(sectionMarkup);
console.log("=== end ===");

const TAG = "/* navy-strip-pathways */";
console.log("tag in html:", html.indexOf(TAG));