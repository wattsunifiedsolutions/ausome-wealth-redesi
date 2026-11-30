import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

// Extract the exact tax-waitlist entry from the GitHub source (commit 9c43022)
const gh = readFileSync("/tmp/gh-dra-pages.ts", "utf8");

// Find the github tax-waitlist block: from `"tax-waitlist": {` to the closing `  },`
const ghKey = '"tax-waitlist": {';
const ghStart = gh.indexOf(ghKey);
if (ghStart === -1) throw new Error("github tax-waitlist not found");
// find the line start
const ghLineStart = gh.lastIndexOf("\n", ghStart) + 1;
// find closing `  },` after ghStart
const ghClose = gh.indexOf("\n  },", ghStart);
if (ghClose === -1) throw new Error("github tax-waitlist close not found");
const ghBlock = gh.slice(ghLineStart, ghClose + 4); // include `  },`
console.log("github block lines:", ghBlock.split("\n").length);
console.log("github block first 80:", JSON.stringify(ghBlock.slice(0, 80)));

// The github html value uses `\"` escaping inside a single-quoted string.
// Our current file uses plain `"` inside single-quoted strings (no backslash).
// Convert: replace `\"` with `"`, `\\` with `\` — but ONLY within the html value.
// Actually, the whole entry is TS source. The html line uses `'<...with \"...>'`.
// We want to convert the html value to use plain `"` (matching the rest of our file).
// Strategy: take the github block as raw text, then unescape `\"` → `"` and `\\` → `\`
// within the html single-quoted string only.

// Split the github block into lines
const ghLines = ghBlock.split("\n");
// Line 0: `  "tax-waitlist": {`
// Line 1: `    title: "...",`
// Line 2: `    html: '<...escaped...>',`
// Line 3: `    css: "/styles.css",`
// Line 4: `  },`

// Unescape the html line: `\"` → `"`, `\\` → `\` (but keep `'` as-is since it's the delimiter)
function unescapeTsString(line) {
  // line is `    html: '<content>',` or `    html: '<content>'`
  // find the opening single quote after `html: `
  const m = line.match(/^(\s*html:\s*)'(.*)'(,?)$/);
  if (!m) throw new Error("unexpected html line format: " + JSON.stringify(line.slice(0, 60)));
  const prefix = m[1] + "'";
  let content = m[2];
  const suffix = "'" + (m[3] || "");
  // unescape in order: \\\" → ", \\ → \, but careful not to double-process
  // Replace \\ first would break \\\" → \". Do it in one pass:
  let out = "";
  for (let i = 0; i < content.length; i++) {
    if (content[i] === "\\" && i + 1 < content.length) {
      const next = content[i + 1];
      if (next === '"') { out += '"'; i++; }
      else if (next === "\\") { out += "\\"; i++; }
      else if (next === "'") { out += "'"; i++; }
      else if (next === "n") { out += "\n"; i++; }
      else if (next === "t") { out += "\t"; i++; }
      else if (next === "r") { out += "\r"; i++; }
      else { out += "\\" + next; i++; }
    } else {
      out += content[i];
    }
  }
  return prefix + out + suffix;
}

// Find the html line in ghLines
let htmlLineIdx = -1;
for (let i = 0; i < ghLines.length; i++) {
  if (ghLines[i].match(/^\s*html:\s*'/)) { htmlLineIdx = i; break; }
}
if (htmlLineIdx === -1) throw new Error("html line not found in github block");
ghLines[htmlLineIdx] = unescapeTsString(ghLines[htmlLineIdx]);

// Reassemble the block
const newBlock = ghLines.join("\n");
console.log("newBlock first 80:", JSON.stringify(newBlock.slice(0, 80)));
console.log("newBlock last 40:", JSON.stringify(newBlock.slice(-40)));

// Verify the html line now has plain quotes
const htmlLine = ghLines[htmlLineIdx];
console.log("has \\\" escapes:", htmlLine.includes('\\"'));
console.log("has plain class=\":", htmlLine.includes('class="skip-link"'));

// Now insert this block into our current file.
// We'll add it right after the opening of the pages object (after line 2: `export const pages... = {`)
// Actually, better: insert before the "thank-you" entry or at a sensible spot.
// Current file structure: about (line 3), tax-services (8), thank-you (13), ...
// Let's insert tax-waitlist right after tax-services (before thank-you).

// Find insertion point: the line with `"thank-you": {` in current file
const thankKey = '"thank-you": {';
const thankIdx = s.indexOf(thankKey);
if (thankIdx === -1) throw new Error("thank-you key not found in current file");
const thankLineStart = s.lastIndexOf("\n", thankIdx) + 1;

// Build the insertion: newBlock + "\n"
const insertion = newBlock + "\n";
s = s.slice(0, thankLineStart) + insertion + s.slice(thankLineStart);

writeFileSync(file, s, "utf8");

// Verify
const out = readFileSync(file, "utf8");
const checks = {
  "tax-waitlist key present": out.includes('"tax-waitlist": {'),
  "title correct": out.includes('title: "2027 VIP Tax Waitlist | Down Right Ausome Wealth"'),
  "jotform submit action": out.includes("submit.jotform.com/submit/262826830689067"),
  "no backslash-quote in html": !out.slice(out.indexOf('"tax-waitlist": {'), out.indexOf('"thank-you": {')).includes('\\"'),
  "plain class quotes": out.includes('class="skip-link"'),
  "css styles.css": out.includes('css: "/styles.css"'),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");