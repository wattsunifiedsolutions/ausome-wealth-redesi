import fs from "node:fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const start = src.indexOf('"tax-services": {');
const hIdx = src.indexOf("html: '", start);
let i = hIdx + 7;
let out = "";
while (i < src.length) {
  const c = src[i];
  if (c === "\\") {
    out += src[i] + src[i + 1];
    i += 2;
    continue;
  }
  if (c === "'") break;
  out += c;
  i++;
}
const html = out.replace(/\\'/g, "'").replace(/\\\\/g, "\\");
fs.writeFileSync("/tmp/ts_current.html", html);
console.log("html len", html.length);

const ci = html.indexOf("Compare tax services");
console.log("compare idx", ci);
if (ci >= 0) {
  console.log("---- BEFORE ----");
  console.log(html.slice(Math.max(0, ci - 2500), ci));
  console.log("---- FROM COMPARE ----");
  console.log(html.slice(ci, ci + 12000));
}
