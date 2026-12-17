import fs from "node:fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const key = '"tax-services"';
const i = src.indexOf(key);
console.log("entry index", i);
const seg = src.slice(i, i + 400000);
const m = seg.match(/html:\s*(['"])/);
console.log("html quote:", m && m[1], "rel", m && m.index);

// decode the literal
const startQuote = i + m.index + m[0].length - 1;
const quote = seg[m.index + m[0].length - 1];
let j = startQuote + 1;
let out = "";
while (j < src.length) {
  const ch = src[j];
  if (ch === "\\") {
    const n = src[j + 1];
    if (n === "n") out += "\n";
    else if (n === "t") out += "\t";
    else if (n === "r") out += "\r";
    else if (n === '"') out += '"';
    else if (n === "'") out += "'";
    else if (n === "\\") out += "\\";
    else if (n === "u") {
      out += String.fromCharCode(parseInt(src.slice(j + 2, j + 6), 16));
      j += 4;
    } else out += n;
    j += 2;
    continue;
  }
  if (ch === quote) break;
  out += ch;
  j++;
}
console.log("decoded length", out.length);
fs.writeFileSync("scripts/ts_now.html", out);
