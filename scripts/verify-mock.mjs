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
// Count in the actual decoded HTML (markup only, not CSS)
const bodyStart = html.indexOf("</style>", html.indexOf("cr-founder-image"));
const body = html.slice(bodyStart);
console.log("MARKUP-ONLY counts:");
console.log("  dra-diy-num:", (body.match(/<span class="dra-diy-num"/g)||[]).length);
console.log("  dra-benefit-col divs:", (body.match(/<div class="dra-benefit-col">/g)||[]).length);
console.log("  dra-conv-gauge in body:", body.includes("dra-conv-gauge"));
console.log("  dra-conv-bg in body:", body.includes("dra-conv-bg"));
console.log("  dra-conv-sec markup:", (body.match(/<div class="dra-conv-sec">/g)||[]).length);
console.log("  diy link:", body.includes('href="/credit-repair.html"'));
console.log("  dfy link:", body.includes('href="/full-service-credit-repair.html"'));
// CSS still references gauge? That's OK if the markup doesn't render it.
console.log("  gauge SVG in markup:", body.includes("<svg") && body.includes("needle"));
// verify order
const top = html.indexOf("dra-diy-top");
const bot = html.indexOf("dra-diy-bottom");
const res = html.indexOf("cr-client-band");
console.log("\nORDER:");
console.log("  top < bottom:", top < bot, top, bot);
console.log("  bottom < resource:", bot < res, res);
console.log("  founder < top:", html.indexOf("cr-founder-image") < top);
console.log("  pathways < founder:", html.indexOf("credit-pathways") < html.indexOf("cr-founder"));