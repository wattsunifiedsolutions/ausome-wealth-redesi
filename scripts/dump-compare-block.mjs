import fs from "node:fs";

const html = fs.readFileSync("/tmp/ts_current.html", "utf8");
const ci = html.indexOf("Compare Tax Services");
// find enclosing section start
const secStart = html.lastIndexOf("<section", ci);
const nextSection = html.indexOf("</section>", ci);
const block = html.slice(secStart, nextSection + 10);
fs.writeFileSync("/tmp/compare_block.html", block);
console.log("block len", block.length);
console.log(block);
