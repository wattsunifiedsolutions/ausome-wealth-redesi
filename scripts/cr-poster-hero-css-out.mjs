import fs from "fs";
const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");
const start = src.indexOf('"credit-repair": {');
const end = src.indexOf('\n  "', start + 20);
let entry = src.slice(start, end);

const marker = "/* Poster hero: the uploaded artwork is the hero. Full image, no crop, no duplicate copy. */";
const at = entry.indexOf(marker);
if (at < 0) throw new Error("inline hero css marker not found");
const anchor = "</style></main>";
const anchorAt = entry.indexOf(anchor, at);
if (anchorAt < 0) throw new Error("style anchor not found");
entry = entry.slice(0, at) + entry.slice(anchorAt);

src = src.slice(0, start) + entry + src.slice(end);
fs.writeFileSync(path, src);
console.log("removed inline hero css; entry len", entry.length);
