import { readFileSync, writeFileSync } from "node:fs";
const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");
let lines = s.split("\n");
if (!lines[111].startsWith("/* flush-pathways */")) { console.log("unexpected state"); process.exit(0); }
const css = lines[111];
lines.splice(111, 2); // remove flush line and the stray close line
const i = 110;
let l = lines[i];
if (l.endsWith("</main>'")) l = l.slice(0, -1);
else if (l.endsWith("</main>',")) l = l.slice(0, -2);
else { console.log("unexpected tail:", JSON.stringify(l.slice(-20))); process.exit(1); }
// now l ends with '</style></main>' (no quote). Append escaped flush css + escaped newline + close.
const esc = css.replace(/\\/g, "\\\\");
lines[i] = l + "\\n" + esc + "\\n</style></main>',";
writeFileSync(file, lines.join("\n"));
const out = readFileSync(file, "utf8").split("\n");
console.log("L111 tail:", JSON.stringify(out[110].slice(-60)));
console.log("L112:", JSON.stringify(out[111].slice(0, 40)));
