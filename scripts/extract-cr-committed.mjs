import { readFileSync, writeFileSync } from "fs";

const src = readFileSync("/tmp/dra-src.ts", "utf8");
const i = src.indexOf('"credit-resources":');
if (i === -1) { console.error("credit-resources not found in committed source"); process.exit(1); }
// Find the next top-level key after credit-resources (a line starting with `  "`)
const after = src.slice(i + 3);
const m = after.indexOf('\n  "');
if (m === -1) { console.error("could not find block end"); process.exit(1); }
const end = i + 3 + m;
const block = src.slice(i, end);
writeFileSync("/tmp/cr-block.txt", block);
console.log("block len:", block.length);
console.log("HEAD:", JSON.stringify(block.slice(0, 120)));
console.log("TAIL:", JSON.stringify(block.slice(-120)));

// Verify required content markers are present in the committed block
const checks = [
  "Credit guidance without judgment.",
  "/assets/portrait.webp",
  "Why Choose DIY Credit Repair?",
  "dra-credit-options",
  "$77",
  "Prefer We Handle It All For You?",
  "/credit-repair.html",
  "/full-service-credit-repair.html",
  "Take Control of Your Credit On Your Terms.",
  "Let\\'s Talk",
  "720",
  "Credit Repair Services.",
  "470-516-1141",
  "admin@downrightausomewealth.com",
];
console.log("\n=== content checks ===");
for (const c of checks) {
  console.log((block.includes(c) ? "OK  " : "MISS") + "  " + c);
}
// Ensure the OLD portrait is NOT used
console.log((!block.includes("credit-deneshia-original.webp") ? "OK  " : "BAD ") + "no credit-deneshia-original.webp");
