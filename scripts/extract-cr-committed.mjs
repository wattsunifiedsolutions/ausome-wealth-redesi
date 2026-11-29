import { readFileSync, writeFileSync } from "fs";

const src = readFileSync("/tmp/dra-src.ts", "utf8");
const i = src.indexOf('"credit-resources":');
if (i === -1) { console.error("credit-resources not found in committed source"); process.exit(1); }
const m = src.slice(i + 3).indexOf('\n  "');
if (m === -1) { console.error("could not find block end"); process.exit(1); }
const end = i + 3 + m;
const block = src.slice(i, end);
writeFileSync("/tmp/cr-block.txt", block);
console.log("block len:", block.length);
console.log("HEAD:", JSON.stringify(block.slice(0, 160)));
console.log("TAIL:", JSON.stringify(block.slice(-160)));
