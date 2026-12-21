import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const marker = "/* ===== Premium connected band (draft)";
const mi = s.indexOf(marker);
if (mi < 0) throw new Error("inserted block not found");
const start = s.lastIndexOf("\n", mi);
const end = s.indexOf("</style>", mi);
if (start < 0 || end < 0) throw new Error("bounds not found");

let css = s.slice(start, end);
// collapse literal newlines (illegal inside the single-quoted html string)
css = css.replace(/\r?\n/g, " ").replace(/\s{2,}/g, " ").trim();
// use the literal check glyph instead of an octal escape
css = css.replace('content:"\\2713"', 'content:"\u2713"');

s = s.slice(0, start) + css + s.slice(end);

fs.writeFileSync(file, s);
console.log("repaired: css collapsed to", css.length, "chars, no literal newlines:", !css.includes("\n"));
