import { readFileSync, writeFileSync } from "node:fs";
const file = "src/content/dra-pages.ts";
let lines = readFileSync(file, "utf8").split("\n");
// current state (0-based): 110 = html line ending mid-CSS, 111 = flush css, 112 = '</style></main>\','
if (!lines[112].startsWith("</style></main>")) { console.log("state mismatch, L113:", JSON.stringify(lines[112])); process.exit(1); }
const flushCss = lines[111];
if (!flushCss.startsWith("/* flush-pathways */")) { console.log("no flush line"); process.exit(1); }
lines.splice(111, 2);
let html = lines[110]; // ends with ...14px}}
const esc = flushCss.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
lines[110] = html + "\\n" + esc + "\\n</style></main>',";
writeFileSync(file, lines.join("\n"));
const out = readFileSync(file, "utf8").split("\n");
console.log("L111 tail:", JSON.stringify(out[110].slice(-80)));
console.log("L112:", JSON.stringify(out[111]));
