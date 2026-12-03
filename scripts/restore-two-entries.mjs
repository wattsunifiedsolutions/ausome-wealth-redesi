import fs from "fs";

const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");

// ---- helper: find the full span of a top-level entry by key ----
// returns { start, end } where start is the index of the opening quote of the key
// and end is the index just AFTER the closing "}," of that entry.
function findEntry(src, key) {
  const keyPat = '"' + key + '":';
  const ks = src.indexOf(keyPat);
  if (ks < 0) return null;
  // find the opening brace of the object value
  const ob = src.indexOf("{", ks);
  // walk braces to find matching close, respecting strings
  let i = ob + 1;
  let depth = 1;
  let inStr = false;
  let quote = "";
  while (i < src.length && depth > 0) {
    const ch = src[i];
    if (inStr) {
      if (ch === "\\") { i += 2; continue; }
      if (ch === quote) inStr = false;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quote = ch; }
      else if (ch === "{") depth++;
      else if (ch === "}") depth--;
    }
    i++;
  }
  // i now points just after the closing }
  // skip past optional comma + whitespace
  let end = i;
  while (end < src.length && /[\s,]/.test(src[end])) end++;
  return { start: ks, end };
}

// ---- 1. Replace credit-repair entry ----
const crFrag = fs.readFileSync("scripts/frag-credit-repair.txt", "utf8").trimEnd();
const crSpan = findEntry(src, "credit-repair");
if (!crSpan) throw new Error("credit-repair entry not found");
src = src.slice(0, crSpan.start) + crFrag + src.slice(crSpan.end);
console.log("replaced credit-repair entry");

// ---- 2. Insert tax-waitlist entry (absent) ----
if (src.indexOf('"tax-waitlist"') >= 0) {
  throw new Error("tax-waitlist already present — not inserting");
}
const twFrag = fs.readFileSync("scripts/frag-tax-waitlist.txt", "utf8").trimEnd();
// Insert before the final closing brace of the pages object.
// Find the last "}," that precedes the closing "};" at file end.
// Robust: find the tax-mentorship-enroll entry end and insert after it.
const tmeSpan = findEntry(src, "tax-mentorship-enroll");
if (!tmeSpan) throw new Error("tax-mentorship-enroll entry not found (anchor for insert)");
src = src.slice(0, tmeSpan.end) + "\n" + twFrag + src.slice(tmeSpan.end);
console.log("inserted tax-waitlist entry after tax-mentorship-enroll");

fs.writeFileSync(path, src);
console.log("WROTE", path, src.length, "bytes");
