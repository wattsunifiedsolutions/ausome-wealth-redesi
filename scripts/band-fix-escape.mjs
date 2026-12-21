import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

// The CSS lives inside a single-quoted JS string, so a CSS escape must be
// double-escaped in the source. Fix the check-mark glyph escape.
const bad = 'content:"' + String.fromCharCode(92) + '2713"';
const good = 'content:"' + String.fromCharCode(92) + String.fromCharCode(92) + '2713"';

const count = s.split(bad).length - 1;
if (!count) {
  console.log("no octal escape found");
  process.exit(0);
}
s = s.split(bad).join(good);
fs.writeFileSync(file, s);
console.log("fixed escapes:", count);
