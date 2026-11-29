import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let src = readFileSync(file, "utf8");

// The file has duplicate top-level page keys that TS1117 rejects.
// Keep the FIRST occurrence of each duplicated key; remove later ones.
// Duplicates: "terms-of-service", "credit-resources", "tax-mentorship".
// Strategy: parse block boundaries by scanning the top-level structure.

const lines = src.split("\n");

// Build list of top-level entries: {key, startLine, endLine}
// A key line matches /^  "key": {/ or /^  key: {/ at exactly 2-space indent.
const entries = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^  ("[^"]+"|[a-zA-Z_$][a-zA-Z0-9_$]*):\s*\{/);
  if (m) {
    entries.push({ key: m[1], start: i });
  }
}
// end of each entry is the line before the next entry's start; the last ends at "};"
// find closing "  }," for each entry — scan for a line matching /^  },$/ after start.
for (let e = 0; e < entries.length; e++) {
  const start = entries[e].start;
  let end = start + 1;
  // find the matching closing "  }," — top-level entries are 2-space indent close
  for (let j = start + 1; j < lines.length; j++) {
    if (/^  },$/.test(lines[j])) { end = j; break; }
    if (/^};\s*$/.test(lines[j])) { end = j - 1; break; }
  }
  entries[e].end = end;
}

// Identify duplicates to remove (keep first).
const seen = new Set();
const removeRanges = [];
for (const e of entries) {
  if (seen.has(e.key)) {
    removeRanges.push([e.start, e.end]);
  } else {
    seen.add(e.key);
  }
}

if (removeRanges.length === 0) {
  console.log("no duplicates found");
  process.exit(0);
}

// Remove duplicate ranges (and the closing "  }," line after them).
// Sort descending so indices stay valid.
removeRanges.sort((a, b) => b[0] - a[0]);
console.log("removing duplicate ranges:", JSON.stringify(removeRanges));
for (const [s, e] of removeRanges) {
  // include the closing brace line
  let end = e;
  if (end + 1 < lines.length && /^  },$/.test(lines[end])) end = end;
  // remove lines [s .. end] inclusive (the entry + its closing brace)
  lines.splice(s, end - s + 1);
}

writeFileSync(file, lines.join("\n"));
console.log("done — duplicates removed");