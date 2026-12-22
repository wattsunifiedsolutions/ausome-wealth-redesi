import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

const el = '<p class="rd2-path-lead">Pick your path</p>';
if (!s.includes(el)) throw new Error("lead element not found");
s = s.replace(el, "");

const css = [
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead{font:700 11px/1.4 Arial,sans-serif!important;letter-spacing:2.4px!important;text-transform:uppercase!important;color:#d9c49a!important;margin:0 0 14px!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead:before{content:none}",
];
for (const rule of css) {
  if (!s.includes(rule)) throw new Error("css rule not found: " + rule.slice(0, 60));
  s = s.replace(rule, "");
}

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: removed Pick your path lead-in and its CSS");
