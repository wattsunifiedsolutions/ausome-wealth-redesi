import fs from 'fs';

// --- Step 1: Read the checkpoint-restored file ---
const file = 'src/content/dra-pages.ts';
let src = fs.readFileSync(file, 'utf8');
const lines = src.split('\n');

// --- Step 2: Extract the credit-resources html string literal ---
// Line 159 (idx 158): html: '<content>',
const line159 = lines[158];
const m = line159.match(/^(\s*html:\s*')(.*)('\s*,\s*)$/);
if (!m) {
  console.log('ERROR: line 159 does not match expected pattern');
  console.log('first 80 chars:', line159.slice(0, 80));
  process.exit(1);
}
const prefix = m[1];      // "    html: '"
const escaped = m[2];     // the escaped string content
const suffix = m[3];      // "',"

// --- Step 3: Decode TS string escapes ---
// The escaped content uses \n, \', \", \\, \t, \r, \/, \uXXXX
let decoded = escaped
  .replace(/\\u([0-9a-fA-F]{4})/g, (mm, hex) => String.fromCharCode(parseInt(hex, 16)))
  .replace(/\\n/g, '\n')
  .replace(/\\r/g, '\r')
  .replace(/\\t/g, '\t')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\`/g, '`')
  .replace(/\\\//g, '/')
  .replace(/\\\\/g, '\\');

console.log('decoded length:', decoded.length);
console.log('has cr-what:', decoded.includes('<section class="cr-what"'));
console.log('has cr-client-band:', decoded.includes('<section class="cr-client-band"'));

// --- Step 4: Find the replacement region ---
// Replace from <section class="cr-what" up to (but not including) <section class="cr-client-band"
const startMarker = '<section class="cr-what"';
const endMarker = '<section class="cr-client-band"';
const startIdx = decoded.indexOf(startMarker);
const endIdx = decoded.indexOf(endMarker);

if (startIdx < 0 || endIdx < 0 || endIdx <= startIdx) {
  console.log('ERROR: could not find replacement region');
  console.log('startIdx:', startIdx, 'endIdx:', endIdx);
  process.exit(1);
}

console.log('replacement region:', startIdx, 'to', endIdx, '(', endIdx - startIdx, 'chars )');

// --- Step 5: The three supplied sections (decoded, real characters) ---
// Build from /tmp/three_sections.txt if it exists, otherwise inline
let fragment;
try {
  fragment = fs.readFileSync('/tmp/three_sections.txt', 'utf8');
  console.log('loaded fragment from /tmp/three_sections.txt:', fragment.length);
} catch {
  console.log('ERROR: /tmp/three_sections.txt not found, run save_fragment_v2.mjs first');
  process.exit(1);
}

// Verify fragment has the three sections
if (!fragment.includes('dra-founder') || !fragment.includes('dra-diy-steps') || !fragment.includes('dra-credit-options')) {
  console.log('ERROR: fragment is missing required sections');
  process.exit(1);
}

// --- Step 6: Splice ---
const newDecoded = decoded.slice(0, startIdx) + fragment + decoded.slice(endIdx);

console.log('new decoded length:', newDecoded.length);
console.log('still has cr-hero:', newDecoded.includes('cr-hero'));
console.log('still has cr-client-band:', newDecoded.includes('cr-client-band'));
console.log('still has cr-closing:', newDecoded.includes('cr-closing'));
console.log('still has </main>:', newDecoded.includes('</main>'));
console.log('still has </footer>:', newDecoded.includes('</footer>'));

// --- Step 7: Re-encode with JSON.stringify (produces valid TS string literal) ---
// JSON.stringify wraps in double quotes and escapes properly for TS
const reEncoded = JSON.stringify(newDecoded);

// But we need it as a single-quoted TS string. The current pattern uses single quotes.
// JSON.stringify produces double-quoted string. We need to convert to single-quoted.
// Strategy: JSON.stringify gives us a properly escaped string. We then convert
// the outer double quotes to single quotes and fix the escaping accordingly.
// Actually, the safest approach: use JSON.stringify but keep double quotes,
// since TS accepts double-quoted strings just fine.
const newLine = '    html: ' + reEncoded + ',';

// --- Step 8: Write back ---
lines[158] = newLine;
const newSrc = lines.join('\n');

// Verify the newSrc is valid by checking it doesn't have obvious issues
console.log('new line 159 length:', newLine.length);
console.log('starts with:', newLine.slice(0, 30));
console.log('ends with:', newLine.slice(-30));

fs.writeFileSync(file, newSrc);
console.log('\nWritten successfully. Verifying...');

// Re-read and verify
const verify = fs.readFileSync(file, 'utf8');
const vlines = verify.split('\n');
console.log('total lines:', vlines.length);
console.log('line 159 starts:', vlines[158].slice(0, 40));
console.log('line 159 ends:', vlines[158].slice(-40));
console.log('has export const pages:', verify.includes('export const pages'));
console.log('has dra-founder:', verify.includes('dra-founder'));
console.log('has dra-diy-steps:', verify.includes('dra-diy-steps'));
console.log('has dra-credit-options:', verify.includes('dra-credit-options'));

// Count entries
const entryCount = (verify.match(/^\s+"[a-z-]+":\s*{$/gm) || []).length;
console.log('entry count:', entryCount);