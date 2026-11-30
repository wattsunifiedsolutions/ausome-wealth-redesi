import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let lines = readFileSync(file, "utf8").split("\n");

// Find the tax-waitlist entry: line 13 (0-indexed 12) = `  "tax-waitlist": {`
// html value starts at line 15 (0-indexed 14) = `    html: '<content...`
// and spans multiple lines until the line ending with `',` (the closing quote of html)
// Then `    css: "/styles.css",` and `  },`

// Find the html start line (0-indexed)
let htmlStartIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].match(/^\s*html:\s*'/)) {
    // Check this is in the tax-waitlist block (after "tax-waitlist" key)
    for (let j = i; j >= 0; j--) {
      if (lines[j].includes('"tax-waitlist"')) { htmlStartIdx = i; break; }
    }
    if (htmlStartIdx !== -1) break;
  }
}
if (htmlStartIdx === -1) throw new Error("tax-waitlist html line not found");
console.log("html start line (1-indexed):", htmlStartIdx + 1);

// Find the html end line: the line ending with `',` that closes the html value
let htmlEndIdx = -1;
for (let i = htmlStartIdx; i < lines.length; i++) {
  if (lines[i].endsWith("',")) { htmlEndIdx = i; break; }
}
if (htmlEndIdx === -1) throw new Error("html end line not found");
console.log("html end line (1-indexed):", htmlEndIdx + 1);

// The html value content:
// Line htmlStartIdx: `    html: '<content...` (starts with `    html: '`)
// Line htmlEndIdx: `...<content>',` (ends with `',`)
// Join all content between `html: '` and `',` with literal `\n`

const htmlPrefix = "    html: '"; // from start line
const startLine = lines[htmlStartIdx]; // `    html: '<content...`
const endLine = lines[htmlEndIdx]; // `...<content>',`

// Extract content from start line after `html: '`
const startContent = startLine.slice(htmlPrefix.length); // `<content...`
// Extract content from end line before `',`
const endContent = endLine.slice(0, endLine.length - 2); // `...<content>` (without `',`)

// Middle lines (htmlStartIdx+1 to htmlEndIdx-1)
const middleLines = lines.slice(htmlStartIdx + 1, htmlEndIdx);

// Join all content with literal `\n` (backslash-n, the TS escape sequence)
const allParts = [startContent, ...middleLines, endContent];
const joined = allParts.join("\\n"); // literal \n in the string

// Build the new single line
const newLine = htmlPrefix + joined + "',";

// Replace lines htmlStartIdx through htmlEndIdx with the single newLine
lines.splice(htmlStartIdx, htmlEndIdx - htmlStartIdx + 1, newLine);

writeFileSync(file, lines.join("\n"), "utf8");

// Verify
const out = readFileSync(file, "utf8").split("\n");
const checks = {
  "tax-waitlist key present": out.some(l => l.includes('"tax-waitlist": {')),
  "html is single line": out.some(l => l.includes("html: '<a class=\"skip-link\"")),
  "no real newline in html value": !out.some(l => l.includes("vip-footer{background")),
  "submit action present": readFileSync(file, "utf8").includes("submit.jotform.com/submit/262826830689067"),
  "css styles.css": readFileSync(file, "utf8").includes('css: "/styles.css"'),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");