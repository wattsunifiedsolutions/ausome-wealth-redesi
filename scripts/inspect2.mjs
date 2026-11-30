import { readFileSync, writeFileSync } from "node:fs";
const s = readFileSync("src/content/dra-pages.ts","utf8");
const key = '"credit-resources": {';
const start = s.indexOf(key);
const end = s.indexOf("\n  },", start);
const block = s.slice(start, end);
const htmlKey = "html: ";
const hki = block.indexOf(htmlKey);
const hvs = hki + htmlKey.length;
if (block[hvs] !== "'") throw new Error("not single quoted");
const hem = "</main>'";
const hei = block.lastIndexOf(hem);
const he = hei + hem.length;
const raw = block.slice(hvs, he);
function decode(l){let b=l.slice(1,-1);b=b.replace(/\\'/g,"\u0001").replace(/\\\\/g,"\u0000");b=b.replace(/\\n/g,"\n").replace(/\\t/g,"\t").replace(/\\r/g,"\r");b=b.replace(/\u0000/g,"\\").replace(/\u0001/g,"'");return b;}
const html = decode(raw);
writeFileSync("scripts/cr_decoded.html", html, "utf8");
console.log("wrote scripts/cr_decoded.html, length:", html.length);
// Print from diy-easy to end
const ds = html.indexOf('<section class="diy-easy-section">');
console.log("\n=== FROM DIY EASY TO END (line numbers) ===");
const sub = html.slice(ds);
console.log("total sub length:", sub.length);