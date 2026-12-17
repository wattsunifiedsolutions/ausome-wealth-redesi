import fs from "node:fs";
const f = "src/content/dra-pages.ts";
let s = fs.readFileSync(f, "utf8");
const a = `#main.cc-page .cc-logo-plate{display:inline-flex;align-items:center;justify-content:center;margin:0 auto 18px;`;
const b = `#main.cc-page .cc-logo-plate{display:flex;width:fit-content;align-items:center;justify-content:center;margin:0 auto 18px;`;
const n = s.split(a).length - 1;
if (n !== 1) {
  console.error("BAD COUNT", n);
  process.exit(1);
}
s = s.replace(a, b);
fs.writeFileSync(f, s);
console.log("ok");
