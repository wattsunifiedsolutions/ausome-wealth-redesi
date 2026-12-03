import fs from 'fs';

const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');
const lines = src.split('\n');

// ── 1. Extract the full intended HTML content (lines 159-499, 1-indexed) ──
// Line 159 (idx 158): html: '<content...   → take after "html: '"
// Lines 160-498 (idx 159-497): raw multi-line content (real newlines)
// Line 499 (idx 498): ...content ending with \',  → take up to the closing '

const line159 = lines[158];
const hpIdx = line159.indexOf("html: '");
const firstPart = line159.slice(hpIdx + "html: '".length);

const middleLines = lines.slice(159, 498); // idx 159..497

const line499 = lines[498];
// line499 ends with: ...</footer>\',
// The closing quote is the \' at the very end (before the comma)
// Remove trailing `',` and the escaped quote
let lastPart = line499;
// It ends with \', — remove the last 2 chars (',) then the \ 
if (lastPart.endsWith("\\',")) {
  lastPart = lastPart.slice(0, -2); // remove ",'"  → leaves "...\\" 
  // Now it ends with \\ which is an escaped backslash? No — \\' is escaped quote.
  // Actually the raw text ends with: ...</footer>\',
  // In the file, \' is a literal backslash + quote = escaped single quote.
  // After removing ",'" we have: ...</footer>\
  // The \ is the escape for the closing quote. Remove it.
  if (lastPart.endsWith("\\")) {
    lastPart = lastPart.slice(0, -1); // remove trailing backslash
  }
}

// Reconstruct the intended HTML (with real newlines where the multi-line break happened)
// firstPart already has \n escapes (it was the original single-line prefix)
// middleLines have REAL newlines between them
// lastPart has \n escapes (original single-line suffix)

// The full intended HTML = firstPart + "\n" + middleLines.join("\n") + "\n" + lastPart
// BUT: firstPart ends mid-content (it was cut at a real newline boundary).
// firstPart ends with: ...<style>  .dra-founder {
// Then real newline, then middleLines[0] = "    --ink: #081a33;"

const fullHtml = firstPart + "\n" + middleLines.join("\n") + "\n" + lastPart;

console.log('fullHtml length:', fullHtml.length);
console.log('first 100:', JSON.stringify(fullHtml.slice(0, 100)));
console.log('has dra-founder:', fullHtml.includes('dra-founder'));
console.log('has cr-client-band:', fullHtml.includes('cr-client-band'));
console.log('has </footer>:', fullHtml.includes('</footer>'));

// Save for inspection
fs.writeFileSync('scripts/cr-full-html.txt', fullHtml);
console.log('saved to scripts/cr-full-html.txt');
