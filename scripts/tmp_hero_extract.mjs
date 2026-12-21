import fs from "fs";
const src = fs.readFileSync("src/content/dra-pages.ts","utf8");
const start = src.indexOf('"credit-repair": {');
const entry = src.slice(start, start+161597);
console.log(entry.slice(13262, 14603));
