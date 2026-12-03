import fs from 'fs';
const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');
const lines = src.split('\n');

// credit-resources html spans lines 159-499 (1-indexed), i.e. indices 158-498
// Line 159 (idx 158): "    html: '<style>\n:root{..."
// Line 499 (idx 498): "...cr-client-band...</section>"
// Line 500 (idx 499): '    css: "/styles.css",'

// Extract the raw html content:
// From line 159: everything after "html: '"
// Through line 499: the full line (it should end with a closing quote but may not)

const startLine = 158; // idx
const endLine = 498;   // idx (line 499)

// Get the prefix of line 159: "    html: '"
const l159 = lines[startLine];
const prefix = "    html: '";
const htmlStart = l159.indexOf(prefix);
if (htmlStart < 0) { console.error('cannot find html: prefix on line 159'); process.exit(1); }

// Content after "html: '" on line 159
const part1 = l159.slice(htmlStart + prefix.length);

// Lines 160-499 (idx 159-498)
const middle = lines.slice(startLine + 1, endLine + 1).join('\n');

// Line 499 (idx 498) - check if it ends with a closing quote
const l499 = lines[endLine];
let part2 = l499;
// If it ends with "'" (single quote), that's the closing quote - exclude it
if (part2.endsWith("'")) {
  part2 = part2.slice(0, -1);
}

// Full raw html content (with real newlines)
const rawHtml = part1 + '\n' + middle + (part2 ? '\n' + part2 : '');

console.log('raw html length:', rawHtml.length);
console.log('first 80:', JSON.stringify(rawHtml.slice(0, 80)));
console.log('last 80:', JSON.stringify(rawHtml.slice(-80)));

// Now escape for a single-quoted TS string:
// 1. Escape backslashes first
// 2. Escape single quotes
// 3. Convert real newlines to \n
let escaped = rawHtml
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\r/g, '\\r');

// Build the new line
const newLine = "    html: '" + escaped + "',";

// Replace lines 159-499 (idx 158-498) with the single newLine
const newLines = [...lines.slice(0, startLine), newLine, ...lines.slice(endLine + 1)];
const newSrc = newLines.join('\n');
fs.writeFileSync(f, newSrc);

console.log('new file lines:', newLines.length);
console.log('done');
