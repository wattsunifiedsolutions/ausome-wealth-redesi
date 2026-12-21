import fs from "fs";
const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const oldText = "Monthly support from DRA \u2014 we help prepare your dispute letters, you print, sign, and mail them.";
const newText = "Monthly support from DRA: we help prepare your dispute letters; you print, sign, and mail them.";
const count = src.split(oldText).length - 1;
if (count !== 1) { console.log("ERR: expected 1 occurrence, found", count); process.exit(1); }
fs.writeFileSync(FILE, src.replace(oldText, newText));
const v = fs.readFileSync(FILE, "utf8");
console.log("new text present:", v.includes(newText));
console.log("old text gone:", !v.includes(oldText));
