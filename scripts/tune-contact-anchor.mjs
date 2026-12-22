import fs from "node:fs";
const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");
const find = "main#main.dra-contact-page #general-contact-form{margin:0;scroll-margin-top:104px}";
const replace = "main#main.dra-contact-page #general-contact-form{margin:0;scroll-margin-top:128px}";
if (src.split(find).length - 1 !== 1) {
  console.error("mismatch");
  process.exit(1);
}
src = src.replace(find, replace);
fs.writeFileSync(FILE, src);
console.log("ok");
