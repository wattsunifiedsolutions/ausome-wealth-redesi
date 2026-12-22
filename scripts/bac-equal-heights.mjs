import fs from "node:fs";
const FILE = "src/content/dra-pages.ts";
let s = fs.readFileSync(FILE, "utf8");
const old =
  "main#main.dc-editorial .dc-flow .dc-grid{max-width:1180px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:start}";
const neu =
  "main#main.dc-editorial .dc-flow .dc-grid{max-width:1180px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:stretch}";
if (!s.includes(old)) throw new Error("grid rule not found");
s = s.replace(old, neu);
fs.writeFileSync(FILE, s);
console.log("ok");
