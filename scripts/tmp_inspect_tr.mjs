import fs from "node:fs";
const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const start = src.indexOf('"tax-request"');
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
fs.writeFileSync("/tmp/tr.html", html);
console.log("len", html.length);
const f = html.indexOf("<form");
console.log(html.slice(f, f + 8000));
