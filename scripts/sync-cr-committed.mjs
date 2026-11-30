import { readFileSync, writeFileSync } from "fs";

const block = readFileSync("/tmp/cr-block.txt", "utf8");
const path = "src/content/dra-pages.ts";
let cur = readFileSync(path, "utf8");

// Safety: ensure the export declaration is present at top
if (!cur.startsWith("export const pages")) {
  // find it
  if (!/export const pages\s*[:=]/.test(cur)) {
    console.error("SAFETY ABORT: no `export const pages` declaration found");
    process.exit(1);
  }
}

// Locate the credit-resources entry in the current draft by its key.
const ci = cur.indexOf('"credit-resources":');
if (ci === -1) { console.error("current file has no credit-resources key"); process.exit(1); }

// Find the end of the current credit-resources block: the next top-level key
// (a line beginning with two spaces then a double quote).
const afterCi = cur.slice(ci + 3);
const cm = afterCi.indexOf('\n  "');
if (cm === -1) { console.error("could not find current block end"); process.exit(1); }
const cEnd = ci + 3 + cm;

// Sanity: skip if already identical
if (block === cur.slice(ci, cEnd)) { console.log("ALREADY SYNCED — no change needed"); process.exit(0); }

// Save current block for reference
writeFileSync("scripts/cr-block-current.txt", cur.slice(ci, cEnd));

// Replace ONLY the credit-resources block.
cur = cur.slice(0, ci) + block + cur.slice(cEnd);
writeFileSync(path, cur);
console.log("SYNCED: credit-resources block replaced with committed version.");
console.log("block bytes:", block.length);

// Verify entry count unchanged
const keyCount = (cur.match(/^\s*"[a-z0-9-]*":\s*\{/gm) || []).length;
console.log("total page entries now:", keyCount);
