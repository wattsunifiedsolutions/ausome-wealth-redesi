// Remove the "Need help booking? Call 470-516-1141." line under the Tax
// Preparation booking calendar, plus its now-dead CSS rule.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const LINE = '<p class="tp-book-help">Need help booking? Call 470-516-1141.</p>';
const CSS = "#main.tax-prep-page .tp-book-help{margin:16px 0 0;font:500 14px/1.5 Montserrat,Arial,sans-serif;color:#4a5a6e}";

let changed = false;
if (src.includes(LINE)) {
  src = src.replace(LINE, "");
  changed = true;
}
if (src.includes(CSS)) {
  src = src.replace(CSS, "");
  changed = true;
}
if (!changed) {
  console.log("nothing to remove");
  process.exit(0);
}
writeFileSync(FILE, src);
console.log("ok");
