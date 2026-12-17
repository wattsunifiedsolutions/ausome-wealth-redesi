import fs from "node:fs";
const html = fs.readFileSync("/tmp/tr.html", "utf8");
const fsIdx = html.indexOf("<fieldset");
const fe = html.slice(fsIdx, html.indexOf("</fieldset>") + 11);
const vals = [...fe.matchAll(/name="income"\s+value="([^"]+)"/g)].map((m) => m[1]);
console.log("income values:", vals);
console.log("has form id:", /<form[^>]*id=/.test(html));
console.log("submit btn:", html.match(/<button[^>]*>[^<]*<\/button>/)?.[0]);
