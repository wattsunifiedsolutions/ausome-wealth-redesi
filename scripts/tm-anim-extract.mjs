import fs from "fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const lines = src.split("\n");
const start = lines.findIndex((l) => l.trim().startsWith('"tax-mentorship"'));
console.log("entry line", start + 1);

let htmlLine = -1;
for (let i = start; i < lines.length; i++) {
  if (lines[i].includes("html: '")) {
    htmlLine = i;
    break;
  }
}
console.log("html line", htmlLine + 1, "len", lines[htmlLine].length);

const raw = lines[htmlLine].trim();
const prefix = "html: '";
const startIdx = raw.indexOf(prefix) + prefix.length;
let endIdx = raw.lastIndexOf("',");
if (endIdx < 0) endIdx = raw.lastIndexOf("'");
const lit = raw.slice(startIdx, endIdx);
console.log("literal len", lit.length);

const decoded = lit
  .replace(/\\n/g, "\n")
  .replace(/\\'/g, "'")
  .replace(/\\\\/g, "\\")
  .replace(/\\"/g, '"');
fs.writeFileSync("/tmp/tm_decoded.html", decoded);
console.log("decoded len", decoded.length);

const idx = decoded.indexOf("BUSINESS OPPORTUNITY");
console.log("idx BUSINESS OPPORTUNITY", idx);
console.log("-----");
console.log(decoded.slice(Math.max(0, idx - 2500), idx + 9000));
