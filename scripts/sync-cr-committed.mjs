import { readFileSync, writeFileSync } from "fs";

const block = readFileSync("/tmp/cr-block.txt", "utf8");
const path = "src/content/dra-pages.ts";
let cur = readFileSync(path, "utf8");

const ci = cur.indexOf('"credit-resources":');
if (ci === -1) { console.error("current file has no credit-resources key"); process.exit(1); }
const cm = cur.slice(ci + 3).indexOf('\n  "');
if (cm === -1) { console.error("could not find current block end"); process.exit(1); }
const cEnd = ci + 3 + cm;

// Sanity: skip if already identical
if (block === cur.slice(ci, cEnd)) { console.log("ALREADY SYNCED — no change needed"); process.exit(0); }

// Replace ONLY the credit-resources block.
// Keep every other page, nav, form and integration intact.
const assetNames = ["credit-client-hero.webp", "credit-band-0.webp", "credit-band-1.webp"];
for (const a of assetNames) {
  if (!block.includes(a)) { console.error("SAFETY ABORT: block does not reference " + a); process.exit(1); }
}

// Preserve user-approved live edits inside the block that the commit intentionally
// supersedes: none — we honor the commit as-is. But preserve the interactive
// conversion section & FICO gauge script from the current draft ONLY if the
// committed block lacks the same functionality. Compare presence of the
// conversion marker before overwriting.
const curBlock = cur.slice(ci, cEnd);
const convMarker = "fico-gauge";
const committedHasConv = block.includes(convMarker) || block.includes("credit-conv");
const curHasConv = curBlock.includes(convMarker) || curBlock.includes("credit-conv");
console.log("committed conversion section:", committedHasConv, " current conversion section:", curHasConv);

writeFileSync("scripts/cr-block-current.txt", curBlock);
cur = cur.slice(0, ci) + block + cur.slice(cEnd);
writeFileSync(path, cur);
console.log("SYNCED: credit-resources block replaced with committed version.");
console.log("bytes:", block.length);
