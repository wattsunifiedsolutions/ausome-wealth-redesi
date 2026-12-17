import fs from "fs";
const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const key = '"book-a-consultation"';
const i = src.indexOf(key);
console.log("key index", i);
const objStart = src.indexOf("{", i);
const htmlKey = src.indexOf("html:", objStart);
console.log("htmlKey", htmlKey, JSON.stringify(src.slice(htmlKey, htmlKey + 40)));
let p = htmlKey + 5;
while (/\s/.test(src[p])) p++;
const q = src[p];
console.log("quote", q);
let j = p + 1;
while (j < src.length) {
  if (src[j] === "\\") {
    j += 2;
    continue;
  }
  if (src[j] === q) break;
  j++;
}
console.log("literal start", p, "end", j, "len", j - p - 1);
const raw = src.slice(p + 1, j);
console.log("raw has real newline?", raw.includes("\n"));
let decoded;
if (q === "'") {
  decoded = raw.replace(/\\'/g, "'").replace(/\\\\/g, "\\");
} else {
  decoded = JSON.parse('"' + raw + '"');
}
fs.writeFileSync("/tmp/bac_current.html", decoded);
console.log("decoded len", decoded.length);
const re = /<(section|main|div|style|footer|h1|h2|h3)[^>]*>/g;
let m;
const out = [];
while ((m = re.exec(decoded))) out.push(m.index + " " + m[0].slice(0, 120));
console.log(out.join("\n"));
fs.writeFileSync("/tmp/bac_bounds.json", JSON.stringify({ p, j, q }));
