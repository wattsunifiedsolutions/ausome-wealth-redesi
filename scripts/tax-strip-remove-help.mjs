// Remove the "Help Me Choose" button from the tax filing strip and rebalance
// the strip grid so no empty cell is left behind. Styling, spacing and the
// waitlist links of the remaining three buttons stay as they are.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const before = src.length;

// 1) Drop the help-line button markup.
const HELP = '<p class="tp-filing-help-line"><a href="https://waitlist.downrightausomewealth.com/">Help Me Choose</a></p>';
if (!src.includes(HELP)) throw new Error("help-line markup not found");
src = src.replace(HELP, "");

// 2) Desktop grid: title + choices only (the 16% help column is gone).
const GRID = "grid-template-columns:auto minmax(0,1fr) 16%;";
if (!src.includes(GRID)) throw new Error("desktop grid rule not found");
src = src.replace(GRID, "grid-template-columns:auto minmax(0,1fr);");

// 3) Dead gold rule for the removed help-line button.
const GOLD =
  "#main.tax-prep-page section.tp-filing-strip .tp-filing-help-line a {\\n  background:#d6b783!important;\\n  color:#0b192e!important;\\n}";
if (!src.includes(GOLD)) throw new Error("help-line gold rule not found");
src = src.replace(GOLD, "");

// 4) Tablet: three buttons in a 2-column grid would leave a hole in row two,
//    so let the third button span the full width and stay balanced.
const TABLET =
  "  #main.tax-prep-page section.tp-filing-strip .tp-filing-choices {display:contents!important;}\\n}";
if (!src.includes(TABLET)) throw new Error("tablet rule not found");
src = src.replace(
  TABLET,
  "  #main.tax-prep-page section.tp-filing-strip .tp-filing-choices {display:contents!important;}\\n  #main.tax-prep-page section.tp-filing-strip .tp-filing-card:nth-child(3) {grid-column:1/-1;}\\n}",
);

writeFileSync(FILE, src);
console.log("ok", before, "->", src.length);
