import { readFileSync, writeFileSync } from "node:fs";

const BS = String.fromCharCode(92);      // backslash
const SQ = String.fromCharCode(39);      // single quote
const doubleBS = BS + BS + SQ;           // two backslashes + quote (file bytes)
const singleBS = BS + SQ;                 // one backslash + quote

let s = readFileSync("src/content/dra-pages.ts", "utf8");
const before = s.split(doubleBS).length - 1;
console.log("double-backslash-quote count before:", before);
s = s.split(doubleBS).join(singleBS);
writeFileSync("src/content/dra-pages.ts", s, "utf8");
console.log("after:", s.split(doubleBS).length - 1);