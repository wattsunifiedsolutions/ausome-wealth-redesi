import { readFileSync } from "node:fs";
const s = readFileSync("src/content/dra-pages.ts","utf8");
const key = '"credit-resources": {';
const start = s.indexOf(key);
const end = s.indexOf("\n  },", start);
const block = s.slice(start, end);
const htmlKey = "html: ";
const hki = block.indexOf(htmlKey);
const hvs = hki + htmlKey.length;
const hem = "</main>'";
const hei = block.lastIndexOf(hem);
const he = hei + hem.length;
const raw = block.slice(hvs, he);
function decode(l){let b=l.slice(1,-1);b=b.replace(/\\'/g,"\u0001").replace(/\\\\/g,"\u0000");b=b.replace(/\\n/g,"\n").replace(/\\t/g,"\t").replace(/\\r/g,"\r");b=b.replace(/\u0000/g,"\\").replace(/\u0001/g,"'");return b;}
const html = decode(raw);
// Print the region around the benefits/conversion CSS blocks
const idx = html.indexOf("/* === DRA DIY steps");
console.log("=== DRA block start at", idx);
console.log(html.slice(idx, idx+2200));