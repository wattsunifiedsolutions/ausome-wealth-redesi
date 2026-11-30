import { writeFileSync } from "node:fs";

const COMMIT = "8e03ba96";
const RAW = `https://raw.githubusercontent.com/wattsunifiedsolutions/ausome-wealth-redesi/${COMMIT}/src/content/dra-pages.ts`;

const res = await fetch(RAW);
if (!res.ok) { console.error("FETCH FAILED", res.status); process.exit(1); }
const gh = await res.text();
console.log("github file bytes:", gh.length);

// Extract a top-level entry block for a given key from a pages record source.
function extractEntry(src, key) {
  const marker = `"${key}":`;
  const start = src.indexOf(marker);
  if (start === -1) return null;
  // find the opening brace of the entry object
  let i = src.indexOf("{", start + marker.length);
  let depth = 0, inStr = null, esc = false;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") { inStr = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) { return src.slice(start, i + 1); }
    }
  }
  return null;
}

const ghEntry = extractEntry(gh, "credit-resources");
if (!ghEntry) { console.error("NO GH ENTRY"); process.exit(1); }
console.log("gh entry bytes:", ghEntry.length);

const draftPath = "src/content/dra-pages.ts";
const draft = await import("node:fs").then(fs => fs.promises.readFile(draftPath, "utf8"));
const curEntry = extractEntry(draft, "credit-resources");
if (!curEntry) { console.error("NO DRAFT ENTRY"); process.exit(1); }
console.log("draft entry bytes:", curEntry.length);

// Compare: what differs?
const ghTitle = (ghEntry.match(/title:\s*"([^"]*)"/) || [])[1];
const curTitle = (curEntry.match(/title:\s*"([^"]*)"/) || [])[1];
console.log("gh title:", ghTitle);
console.log("draft title:", curTitle);
console.log("identical:", ghEntry === curEntry);
if (ghEntry !== curEntry) {
  // find first difference
  let d = 0;
  while (d < Math.min(ghEntry.length, curEntry.length) && ghEntry[d] === curEntry[d]) d++;
  console.log("first diff at char", d);
  console.log("GH  ...", JSON.stringify(ghEntry.slice(Math.max(0, d - 60), d + 120)));
  console.log("DRAFT...", JSON.stringify(curEntry.slice(Math.max(0, d - 60), d + 120)));
}

// Check key content markers in both
for (const m of ["Your Credit. Your Goals.", "Credit Repair Services", "Score: 720", "470-516-1141", "dra-unified-nav", "Services <svg", "aria-current"]) {
  console.log(m, "| gh:", ghEntry.includes(m), "| draft:", curEntry.includes(m));
}

// Replace draft entry with gh entry
const updated = draft.slice(0, draft.indexOf(curEntry)) + ghEntry + draft.slice(draft.indexOf(curEntry) + curEntry.length);
writeFileSync(draftPath, updated);
console.log("REPLACED. new file bytes:", updated.length);
