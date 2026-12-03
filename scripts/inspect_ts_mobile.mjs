import fs from "fs";
const s = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const m = s.match(/"tax-services":\s*\{[\s\S]*?html:\s*(['"])/);
if (!m) { console.log("no match"); process.exit(0); }
const q = m[1];
const start = m.index + m[0].length;
let i = start, esc = false;
while (i < s.length) {
  const c = s[i];
  if (esc) { esc = false; i++; continue; }
  if (c === "\\") { esc = true; i++; continue; }
  if (c === q) break;
  i++;
}
let raw = s.slice(start, i);
let dec = raw
  .replace(/\\x27/g, "'")
  .replace(/\\x22/g, '"')
  .replace(/\\n/g, "\n")
  .replace(/\\t/g, "\t")
  .replace(/\\"/g, '"')
  .replace(/\\'/g, "'")
  .replace(/\\\\/g, "\\");
const mq = dec.match(/@media[^{]*\{[\s\S]*?\}\s*\}/g) || [];
console.log("media queries:", mq.length);
mq.forEach((b, idx) => {
  if (/max-width/.test(b)) {
    console.log("--- MQ", idx, "---");
    console.log(b.slice(0, 2000));
  }
});
