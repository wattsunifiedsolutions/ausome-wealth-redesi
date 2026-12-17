import fs from "node:fs";

const html = fs.readFileSync("/tmp/ts_current.html", "utf8");
const ci = html.indexOf("Compare Tax Services");
console.log("idx", ci);
console.log(html.slice(Math.max(0, ci - 3500), ci + 12000));
