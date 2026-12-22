import fs from "node:fs";
const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

const edits = [
  ["padding:14px 16px 12px;background:linear-gradient(145deg,#fffdf8", "padding:14px 16px 9px;background:linear-gradient(145deg,#fffdf8", 1],
  ["height:42px;margin:0 auto 7px;padding:0!important", "height:42px;margin:0 auto 6px;padding:0!important", 1],
  ["#main .services .service-card h3{margin:0 0 8px;", "#main .services .service-card h3{margin:0 0 7px;", 1],
  ["#main .services .service-card .service-cta{display:inline-block;margin:9px auto 0;", "#main .services .service-card .service-cta{display:inline-block;margin:8px auto 0;", 1],
];

for (const [find, replace, expected] of edits) {
  const count = src.split(find).length - 1;
  if (count !== expected) {
    console.error(`MISMATCH (${count} vs ${expected}): ${find.slice(0, 100)}`);
    process.exit(1);
  }
  src = src.split(find).join(replace);
}

fs.writeFileSync(FILE, src);
console.log("patched");
