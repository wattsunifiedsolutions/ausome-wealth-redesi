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
const markers = [
  "dra-diy-top","dra-diy-bottom","dra-conv-sec","dra-conv-gauge",
  "diy-easy-section","dra-why-section","cr-client-hero","cr-founder",
  "credit-pathways","cr-client-band","id=\"closing\"",
  "How Our DIY Program Works","Why Choose DIY Credit Repair",
  "Get Started Now","I Will Pay More","$77/Mo"
];
for(const m of markers){
  console.log((html.includes(m)?"YES ":"no  ")+m);
}
console.log("--- conv-sec count:", (html.match(/dra-conv-sec/g)||[]).length);
console.log("--- diy-easy count:", (html.match(/diy-easy-section/g)||[]).length);
console.log("--- why-section count:", (html.match(/dra-why-section/g)||[]).length);
console.log("--- benefit-col count:", (html.match(/dra-benefit-col/g)||[]).length);
console.log("--- diy-num count:", (html.match(/dra-diy-num/g)||[]).length);
const cs = html.indexOf('<div class="dra-conv-sec">');
console.log("\n=== conv-sec region (first 700 chars) ===");
console.log(html.slice(cs, cs+700));