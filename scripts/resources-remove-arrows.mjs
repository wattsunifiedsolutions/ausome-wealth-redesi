import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

// Scope the edit to the resources page entry only.
const start = s.indexOf("  resources: {");
if (start < 0) throw new Error("resources entry not found");
const end = s.indexOf("\n  },", start);
if (end < 0) throw new Error("resources entry end not found");

let entry = s.slice(start, end);
const before = entry;

// Remove the two decorative arrow glyphs inside the "View Product" links.
entry = entry.replaceAll('View Product <span aria-hidden="true">→</span>', "View Product");

if (entry === before) throw new Error("no arrow markup found in resources entry");

s = s.slice(0, start) + entry + s.slice(end);
fs.writeFileSync(file, s);

const remaining = (entry.match(/→/g) || []).length;
console.log("ok: arrows removed from resources View Product links; remaining → in entry:", remaining);
