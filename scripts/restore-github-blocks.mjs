import { readFileSync, writeFileSync } from "node:fs";

const cur = readFileSync("src/content/dra-pages.ts", "utf8").split("\n");
const gh = readFileSync("/tmp/ghsrc/gh-dra-pages.ts", "utf8").split("\n");

// Record hashes of blocks that must stay byte-for-byte identical
function blockHash(lines, key) {
  const i = lines.findIndex((l) => l.trim().startsWith(key));
  if (i === -1) return "MISSING:" + key;
  // find closing line that is exactly "  },"
  let j = i;
  while (j < lines.length && lines[j].trim() !== "},") j++;
  return key + "@" + i + "-" + j + ":" + Bun.hash(lines.slice(i, j + 1).join("\n"));
}
const before = {
  waitlist: blockHash(cur, '"tax-waitlist": {'),
  creditRes: blockHash(cur, '"credit-resources": {'),
};
console.log("BEFORE hashes:", before);

// --- Build new file content by replacing three blocks verbatim ---
// Helper: locate block (start line with key, end line "  },") in a lines array
function findBlock(lines, key) {
  const start = lines.findIndex((l) => l.trim().startsWith(key));
  if (start === -1) throw new Error("block not found: " + key);
  let end = start;
  while (end < lines.length && lines[end].trim() !== "},") end++;
  if (end >= lines.length) throw new Error("block end not found: " + key);
  return [start, end]; // inclusive indices
}

// 1) index — replace current block with GitHub block (verbatim)
const [curIdxS, curIdxE] = findBlock(cur, "index: {");
const [ghIdxS, ghIdxE] = findBlock(gh, "index: {");
const ghIndexBlock = gh.slice(ghIdxS, ghIdxE + 1);
console.log("github index block lines:", ghIndexBlock.length, "first:", JSON.stringify(ghIndexBlock[0]), "last:", JSON.stringify(ghIndexBlock[ghIndexBlock.length - 1]));

// 2) tax-services
const [curTsS, curTsE] = findBlock(cur, '"tax-services": {');
const [ghTsS, ghTsE] = findBlock(gh, '"tax-services": {');
const ghTsBlock = gh.slice(ghTsS, ghTsE + 1);
console.log("github tax-services block lines:", ghTsBlock.length);

// 3) credit-repair
const [curCrS, curCrE] = findBlock(cur, '"credit-repair": {');
const [ghCrS, ghCrE] = findBlock(gh, '"credit-repair": {');
const ghCrBlock = gh.slice(ghCrS, ghCrE + 1);
console.log("github credit-repair block lines:", ghCrBlock.length);

// Apply replacements from the bottom up so indices stay valid.
// Order in file: index (line 28) < tax-services (8)?? — findBlock gives actual order.
// Compute all three replacements, then sort by start descending.
const reps = [
  { s: curIdxS, e: curIdxE, block: ghIndexBlock, name: "index" },
  { s: curTsS, e: curTsE, block: ghTsBlock, name: "tax-services" },
  { s: curCrS, e: curCrE, block: ghCrBlock, name: "credit-repair" },
].sort((a, b) => b.s - a.s);

let out = cur.slice();
for (const r of reps) {
  out.splice(r.s, r.e - r.s + 1, ...r.block);
  console.log("replaced", r.name, "at lines", r.s + 1, "-", r.e + 1, "with", r.block.length, "lines");
}

writeFileSync("src/content/dra-pages.ts", out.join("\n"), "utf8");

// --- Verify ---
const after = readFileSync("src/content/dra-pages.ts", "utf8").split("\n");
const afterHashes = {
  waitlist: blockHash(after, '"tax-waitlist": {'),
  creditRes: blockHash(after, '"credit-resources": {'),
};
console.log("AFTER hashes:", afterHashes);
console.log("waitlist unchanged:", afterHashes.waitlist === before.waitlist);
console.log("credit-resources unchanged:", afterHashes.creditRes === before.creditRes);

// Content spot-checks
const joined = after.join("\n");
const checks = {
  "index value-strip markup": joined.includes('<section class="value-strip"'),
  "index value-strip CSS": joined.includes(".value-strip{padding-top:16px!important"),
  "value icons emoji": joined.includes("📈") && joined.includes("📖") && joined.includes("📅"),
  "value-label-short": joined.includes('value-label-short">Stability'),
  "tax-services One return. One clear price": joined.includes("One return. One clear price"),
  "tax-services Before you book": joined.includes("Before you book"),
  "tax-services waitlist link": /tax-services[\s\S]{0,60000}?\/tax-waitlist\.html/.test(joined),
  "credit-repair DIY title": joined.includes("DIY Credit Repair | DRA Tax"),
  "credit-repair callback form": /credit-repair[\s\S]{0,30000}?first_name/.test(joined) || /credit-repair[\s\S]{0,30000}?callback/.test(joined),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) {
  console.log(v ? "OK   " : "FAIL ", k);
  if (!v) ok = false;
}
console.log(ok ? "CHECKS OK" : "CHECKS FAILED");
