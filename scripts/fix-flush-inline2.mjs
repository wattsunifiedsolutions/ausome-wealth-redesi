import { readFileSync, writeFileSync } from "node:fs";
const file = "src/content/dra-pages.ts";
let lines = readFileSync(file, "utf8").split("\n");
// indices (0-based): 110 = html start, 111 = flush css, 112 = close line
const flushCss = lines[111];
if (!flushCss.startsWith("/* flush-pathways */")) { console.log("unexpected flush line"); process.exit(1); }
lines.splice(111, 2); // remove flush css line and stray close line
let html = lines[110];
if (html.endsWith("</main>'")) html = html.slice(0, -1);
else if (html.endsWith("</main>',")) html = html.slice(0, -2);
else if (!html.endsWith("</main>")) { console.log("unexpected html tail:", JSON.stringify(html.slice(-20))); process.exit(1); }
// html now ends with '</main>' (no quote). Append escaped flush CSS then close.
const esc = flushCss.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
lines[110] = html + "\\n" + esc + "\\n</style></main>',";
writeFileSync(file, lines.join("\n"));
const out = readFileSync(file, "utf8").split("\n");
console.log("L111 head:", JSON.stringify(out[110].slice(0, 60)));
console.log("L111 tail:", JSON.stringify(out[110].slice(-70)));
console.log("L112:", JSON.stringify(out[111]));
